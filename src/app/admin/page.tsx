"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { AdminLogin } from "@/components/admin/AdminLogin";
import {
  CorteEditor,
  CORTE_DRAFT_KEY,
  DEFAULT_CORTE_DRAFT,
  validateCorteDraft,
  type CorteDraft,
} from "@/components/admin/CorteEditor";
import {
  EscenarioEditor,
  ESCENARIO_DRAFT_KEY,
  DEFAULT_ESCENARIO_DRAFT,
  escenarioToDraft,
  validateEscenarioDraft,
  type EscenarioDraft,
} from "@/components/admin/EscenarioEditor";
import { PublishActions } from "@/components/admin/PublishActions";
import { getFirebase, isFirebaseConfigured } from "@/lib/firebase/client";
import {
  parseCorteDoc,
  parseEscenarioDoc,
  type Escenario,
} from "@/lib/schemas";

function readJsonDraft<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return { ...fallback, ...(JSON.parse(raw) as T) };
  } catch {
    return fallback;
  }
}

function authErrorMessage(err: unknown): string {
  const code =
    err && typeof err === "object" && "code" in err
      ? String((err as { code: unknown }).code)
      : "";
  switch (code) {
    case "auth/invalid-email":
      return "Email inválido.";
    case "auth/user-disabled":
      return "Esta cuenta está deshabilitada.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Email o contraseña incorrectos.";
    case "auth/too-many-requests":
      return "Demasiados intentos. Espera un momento e inténtalo de nuevo.";
    case "auth/network-request-failed":
      return "Error de red. Revisa tu conexión.";
    default:
      return err instanceof Error ? err.message : "No se pudo iniciar sesión.";
  }
}

export default function AdminPage() {
  const configured = isFirebaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [publishBusy, setPublishBusy] = useState(false);
  const [isAuthor, setIsAuthor] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [corteDraft, setCorteDraft] = useState<CorteDraft>(() =>
    readJsonDraft(CORTE_DRAFT_KEY, DEFAULT_CORTE_DRAFT),
  );
  const [escDraft, setEscDraft] = useState<EscenarioDraft>(() =>
    readJsonDraft(ESCENARIO_DRAFT_KEY, DEFAULT_ESCENARIO_DRAFT),
  );
  const [corteFile, setCorteFile] = useState<File | null>(null);
  const [escFile, setEscFile] = useState<File | null>(null);
  const [escList, setEscList] = useState<Escenario[]>([]);

  const corteErrors = useMemo(() => validateCorteDraft(corteDraft), [corteDraft]);
  const escErrors = useMemo(() => validateEscenarioDraft(escDraft), [escDraft]);

  useEffect(() => {
    fetch("/data/corte_piloto/corte.meta.json")
      .then((r) => r.json())
      .then((raw: unknown) => {
        const c = parseCorteDoc(raw);
        if (!c) return;
        setCorteDraft((d) => ({
          ...d,
          titulo: d.titulo || c.titulo,
          hallazgo: d.hallazgo || c.hallazgo,
          fuentes: c.fuentes ?? [],
          bbox: c.bbox ?? d.bbox,
        }));
      })
      .catch(() => undefined);
    fetch("/data/escenarios/esc_carril_pref_an_piloto/escenario.meta.json")
      .then((r) => r.json())
      .then((raw: unknown) => {
        const e = parseEscenarioDoc(raw);
        if (!e) return;
        setEscDraft((d) => escenarioToDraft(e, d));
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const fb = getFirebase();
    if (!fb) return;
    return onAuthStateChanged(fb.auth, async (u) => {
      setUser(u);
      if (!u) {
        setIsAuthor(false);
        setEscList([]);
        return;
      }
      const snap = await getDoc(doc(fb.db, "authors", u.uid));
      setIsAuthor(snap.exists());
      if (snap.exists()) {
        const escSnap = await getDocs(collection(fb.db, "escenarios"));
        const parsed: Escenario[] = [];
        for (const d of escSnap.docs) {
          const e = parseEscenarioDoc({ id: d.id, ...d.data() });
          if (e) parsed.push(e);
        }
        setEscList(parsed);
      }
    });
  }, []);

  async function onLogin(e: FormEvent) {
    e.preventDefault();
    setAuthError(null);
    const fb = getFirebase();
    if (!fb) {
      setAuthError("Firebase no configurado (.env.local)");
      return;
    }
    setAuthBusy(true);
    try {
      await signInWithEmailAndPassword(fb.auth, email, password);
    } catch (err) {
      setAuthError(authErrorMessage(err));
    } finally {
      setAuthBusy(false);
    }
  }

  function saveLocal() {
    window.localStorage.setItem(CORTE_DRAFT_KEY, JSON.stringify(corteDraft));
    window.localStorage.setItem(ESCENARIO_DRAFT_KEY, JSON.stringify(escDraft));
    setMessage("Borradores guardados localmente.");
  }

  function openPreview() {
    saveLocal();
    window.open("/?preview=1", "_blank", "noopener,noreferrer");
  }

  async function ensureOnlyOneVigente(
    fb: NonNullable<ReturnType<typeof getFirebase>>,
    exceptId: string,
  ) {
    if (!corteDraft.vigente || corteDraft.estado !== "publicado") return;
    const q = query(
      collection(fb.db, "cortes"),
      where("vigente", "==", true),
      where("estado", "==", "publicado"),
    );
    const snap = await getDocs(q);
    const others = snap.docs.filter((d) => d.id !== exceptId);
    if (others.length === 0) return;
    const batch = writeBatch(fb.db);
    for (const d of others) {
      batch.update(d.ref, { vigente: false });
    }
    await batch.commit();
  }

  async function publishCorte() {
    setMessage(null);
    if (corteErrors.length) {
      setMessage("Corrige errores de validación del corte.");
      return;
    }
    const fb = getFirebase();
    if (!fb || !user || !isAuthor) {
      setMessage("Necesitas ser autor en Firestore (authors/{uid}).");
      return;
    }
    setPublishBusy(true);
    try {
      const id = corteDraft.id;
      const tramosPath = `cortes/${id}/tramos.geojson`;
      if (corteFile) {
        await uploadBytes(ref(fb.storage, tramosPath), corteFile, {
          contentType: "application/geo+json",
        });
      } else {
        try {
          await getDownloadURL(ref(fb.storage, tramosPath));
        } catch {
          setMessage(
            "No hay GeoJSON en Storage. Sube un archivo antes de publicar el corte.",
          );
          return;
        }
      }
      await ensureOnlyOneVigente(fb, id);
      await setDoc(
        doc(fb.db, "cortes", id),
        {
          ...corteDraft,
          id,
          tramosPath,
          updatedAt: serverTimestamp(),
          fechaPublicacion:
            corteDraft.estado === "publicado" ? serverTimestamp() : null,
          createdBy: user.uid,
        },
        { merge: true },
      );
      setMessage(`Corte ${id} actualizado (${corteDraft.estado}).`);
    } catch (err) {
      setMessage(
        err instanceof Error
          ? err.message
          : "No se pudo publicar el corte.",
      );
    } finally {
      setPublishBusy(false);
    }
  }

  async function publishEscenario() {
    setMessage(null);
    if (escErrors.length) {
      setMessage("Corrige errores de validación del escenario.");
      return;
    }
    const fb = getFirebase();
    if (!fb || !user || !isAuthor) {
      setMessage("Necesitas ser autor en Firestore (authors/{uid}).");
      return;
    }
    setPublishBusy(true);
    try {
      const id = escDraft.id;
      const tramosPath = `escenarios/${id}/tramos_escenario.geojson`;
      if (escFile) {
        await uploadBytes(ref(fb.storage, tramosPath), escFile, {
          contentType: "application/geo+json",
        });
      }
      await setDoc(
        doc(fb.db, "escenarios", id),
        {
          ...escDraft,
          id,
          moneda: "COP",
          resultadosPath: `escenarios/${id}/resultados.json`,
          geometriaPath: `escenarios/${id}/geometria.geojson`,
          updatedAt: serverTimestamp(),
          createdBy: user.uid,
        },
        { merge: true },
      );
      const refreshed = parseEscenarioDoc({ ...escDraft, id, moneda: "COP" });
      if (refreshed) {
        setEscList((list) => {
          const rest = list.filter((e) => e.id !== id);
          return [...rest, refreshed];
        });
      }
      setMessage(`Escenario ${id} actualizado (${escDraft.estado}).`);
    } catch (err) {
      setMessage(
        err instanceof Error
          ? err.message
          : "No se pudo publicar el escenario.",
      );
    } finally {
      setPublishBusy(false);
    }
  }

  if (!configured) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-2xl font-semibold">Admin</h1>
        <p className="mt-2 text-stone-600">
          Configura `NEXT_PUBLIC_FIREBASE_*` en `.env.local`. Puedes editar borradores
          locales y abrir preview.
        </p>
        <div className="mt-6">
          <CorteEditor
            draft={corteDraft}
            setDraft={setCorteDraft}
            geoReady={Boolean(corteFile)}
            onFile={setCorteFile}
          />
          <EscenarioEditor
            draft={escDraft}
            setDraft={setEscDraft}
            geoReady={Boolean(escFile)}
            onFile={setEscFile}
          />
          <PublishActions
            message={message}
            errors={[...corteErrors, ...escErrors]}
            onSaveLocal={saveLocal}
            onPreview={openPreview}
            canPublish={false}
          />
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <AdminLogin
        email={email}
        password={password}
        authError={authError}
        busy={authBusy}
        onEmail={setEmail}
        onPassword={setPassword}
        onSubmit={onLogin}
      />
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Admin — cortes y escenarios</h1>
        <button
          type="button"
          className="text-sm text-stone-600 underline"
          onClick={() => {
            const fb = getFirebase();
            if (fb) void signOut(fb.auth);
          }}
        >
          Salir ({user.email})
        </button>
      </div>
      {!isAuthor ? (
        <p className="mt-2 text-sm text-amber-800">
          Tu uid no está en `authors/`. Ver `docs/firebase/AUTHOR_SEED.md`.
        </p>
      ) : null}
      {escList.length > 0 ? (
        <div className="mt-4 rounded border border-stone-200 p-3 text-sm">
          <p className="font-medium">Escenarios en Firestore</p>
          <ul className="mt-1 list-disc pl-5 text-stone-600">
            {escList.map((e) => (
              <li key={e.id ?? e.nombre}>
                <button
                  type="button"
                  className="underline"
                  onClick={() => setEscDraft((d) => escenarioToDraft(e, d))}
                >
                  {e.nombre || e.id} ({e.tipo}, {e.estado})
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <div className="mt-6">
        <CorteEditor
          draft={corteDraft}
          setDraft={setCorteDraft}
          geoReady={Boolean(corteFile)}
          onFile={setCorteFile}
        />
        <EscenarioEditor
          draft={escDraft}
          setDraft={setEscDraft}
          geoReady={Boolean(escFile)}
          onFile={setEscFile}
        />
        <PublishActions
          message={message}
          errors={[...corteErrors.slice(0, 5), ...escErrors.slice(0, 5)]}
          busy={publishBusy}
          onSaveLocal={saveLocal}
          onPreview={openPreview}
          onPublishCorte={isAuthor ? () => void publishCorte() : undefined}
          onPublishEscenario={
            isAuthor ? () => void publishEscenario() : undefined
          }
          canPublish={isAuthor}
        />
      </div>
    </main>
  );
}
