# Firebase — Minutos Bogotá

## Proyecto

Crear (o reutilizar) un proyecto Firebase con:

1. Authentication → Email/Password habilitado
2. Firestore (modo producción + rules de este folder)
3. Storage + rules de este folder

## Allowlist de autor

En Firestore, crear documento `authors/{uid}` con:

```json
{ "email": "tu@email.com", "role": "autor" }
```

El `uid` sale de Authentication tras crear el usuario. Detalle: [AUTHOR_SEED.md](./AUTHOR_SEED.md).

## Deploy de rules

```bash
# desde la raíz del repo, con Firebase CLI logueado y proyecto seleccionado
firebase deploy --only firestore:rules,storage
```

Usa `firebase.json` en la raíz (apunta a `docs/firebase/*.rules`).

## Web env

Copiar `.env.example` → `.env.local` en la raíz del repo y rellenar `NEXT_PUBLIC_FIREBASE_*` desde la consola Firebase (configuración del SDK web).
Las mismas variables van en Vercel (Production + Preview). Root Directory de Vercel = `.`.
