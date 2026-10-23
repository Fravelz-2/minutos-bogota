# Autor allowlist

1. Crea usuario Email/Password en Authentication (consola Firebase → Authentication).
2. Copia el `uid` del usuario.
3. En Firestore, crea `authors/{uid}`:

```json
{
  "email": "tu@email.com",
  "role": "autor",
  "createdAt": "<timestamp>"
}
```

Sin este documento, las rules bloquean escritura aunque el login sea válido.

## Storage

Abrir https://console.firebase.google.com/project/minutos-bogota-lab/storage y pulsar **Get Started** (ubicación preferida: `southamerica-east1`), luego:

```bash
firebase deploy --only storage --project minutos-bogota-lab
```
