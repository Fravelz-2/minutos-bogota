# Minutos Bogotá


Laboratorio de movilidad para Bogotá-región: ver demoras en la red y comparar escenarios de transporte. La vista pública es de lectura; la autoría está en el área de administración.

| | |
| --- | --- |
| Autor | [Fravelz](https://github.com/FraVelz) |
| Licencia | No hay archivo de licencia en el repositorio. |
| Sitio | https://minutos-bogota.vercel.app |

## Tecnologías

- Next.js, React, TypeScript, Tailwind CSS
- MapLibre, deck.gl
- Firebase
- pnpm

## Estructura base

Esqueleto del repositorio. El contenido interno cambia; estas piezas se mantienen.

```text
src/
  app/          rutas
  components/   interfaz
  lib/          datos y mapas
  store/        estado
public/         estáticos
docs/           producto, datos y contratos
```

## Puesta en marcha

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```
