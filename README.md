# Calendario de adviento

25 cupones sorpresa en una sola página. Hecho con Next.js (App Router), TypeScript y CSS, y publicado como sitio estático en GitHub Pages. Las ilustraciones y animaciones están dibujadas solo con CSS; las fuentes (Lato y Mountains of Christmas) vienen de Google Fonts mediante `next/font`.

## Cómo funciona el canje

- Los cupones se canjean en orden, de uno en uno.
- Después de cada canje, el siguiente se habilita 24 horas más tarde.
- Los textos de los cupones están en `src/features/advent/utils/coupons.ts`.
- Los canjes se guardan en `localStorage` con la clave `adviento:canjes`. Para empezar de cero mientras pruebas, ejecuta en la consola del navegador: `localStorage.removeItem("adviento:canjes"); location.reload()`.

## Instalación

Requiere Node.js 22.13 o superior y pnpm 11.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Abre http://localhost:3000.

## Comandos

| Comando          | Qué hace                                                 |
| ---------------- | -------------------------------------------------------- |
| `pnpm dev`       | Servidor de desarrollo                                   |
| `pnpm build`     | Genera el sitio estático en `out/`                       |
| `pnpm preview`   | Sirve `out/` en http://127.0.0.1:4173                    |
| `pnpm lint`      | ESLint, incluidos los límites de arquitectura            |
| `pnpm typecheck` | Comprobación de tipos                                    |
| `pnpm test`      | Pruebas unitarias y de componentes (Vitest)              |
| `pnpm test:e2e`  | Pruebas en navegador (Playwright); requiere `pnpm build` |
| `pnpm format`    | Formatea con Prettier                                    |

La primera vez que ejecutes las pruebas E2E: `pnpm exec playwright install chromium`.

## Desplegar en GitHub Pages

1. Crea un repositorio en GitHub (con el plan gratuito debe ser público).
2. En **Settings > Pages > Build and deployment > Source**, elige **GitHub Actions**.
3. Sube el código a la rama `main`. El workflow `deploy.yml` ejecuta las comprobaciones y publica el sitio.

## Límites del alojamiento estático

- Los canjes viven solo en ese navegador: no se comparten entre dispositivos.
- Sin servidor, alguien puede saltarse la espera cambiando el reloj del equipo o borrando los datos del navegador.
- Los textos de todos los cupones van dentro del código publicado: no pongas datos sensibles ni códigos de descuento reales.
