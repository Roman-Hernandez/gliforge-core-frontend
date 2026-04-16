# Gliforge Core Frontend

Frontend independiente de Gliforge, construido con Next.js 16, React 19, TypeScript 6 y Tailwind CSS 4.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript 6
- Tailwind CSS 4
- Radix UI
- ky
- SWR
- React Hook Form + Zod
- Vitest + Playwright

## Scripts

```bash
pnpm dev
pnpm build
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
```

## Environment

Copia `.env.local.example` a `.env.local` y ajusta:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3001
```

## Notas

- Las pantallas con diseño disponible en Stitch se implementaron siguiendo el sistema `Carbon Syntax`.
- Las pantallas no presentes en Stitch se resolvieron con el mismo set de tokens y la estructura definida en el prompt del proyecto.
