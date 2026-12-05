<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Arquitectura del proyecto

- Dependencias en una sola dirección: compartido -> features -> app.
- Una feature no importa de otra; se combinan en `src/app/`. ESLint lo comprueba con `import/no-restricted-paths`.
- `src/app/` solo hace routing y composición.
- `src/components/` contiene UI y layout, sin lógica de negocio.
- Cada feature vive en `src/features/<nombre>/` y solo crea las carpetas que necesite: `api`, `components`, `hooks`, `schemas`, `stores`, `types`, `utils`.
- Sin archivos `index.ts` que reexporten; importa directo con `@/`.
- Archivos en kebab-case y componentes en PascalCase.
- Variables de entorno validadas con Zod en `src/config/env.ts`.

## Renderizado y datos

- Server Components por defecto; `"use client"` solo en piezas interactivas.
- El sitio es una exportación estática (GitHub Pages): no uses Server Actions, `proxy.ts`, cookies, headers, `cacheComponents`, `partialPrefetching` ni `"use cache"`.
- No hay rutas privadas reales. No guardes secretos ni datos sensibles: todo lo publicado es público.
- Si se añade un servidor, verifica la autorización junto al acceso a datos y valida toda entrada en el servidor.
- Zustand solo para estado global de UI; TanStack Query (cuando exista una API) solo para datos del servidor consumidos en cliente.
- Formularios con React Hook Form y Zod.
- `next/dynamic` para componentes cliente pesados; `next/image` y `next/font`.

## Calidad

- Objetivos: LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1. Accesibilidad WCAG 2.1 AA.
- Páginas públicas: `generateMetadata` con `pageMetadata()`, y añádelas a `src/app/sitemap.ts`.
- Antes de terminar: `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e`.
- No agregues dependencias fuera del stack sin justificarlo.
