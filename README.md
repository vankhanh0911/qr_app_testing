# QR Generator Monorepo

This Turborepo hosts the QR Generator platform described in `openspec/changes/add-qr-generator-app`.

## Structure

- `apps/web` – Next.js App Router client with Tailwind, ShadCN primitives, Zustand store, and NextAuth integration.
- `apps/api` – Nest.js server responsible for QR rendering, presets, collaboration, storage, and analytics ingestion.
- `packages/config` – Environment parsing helpers shared by web + api.
- `packages/ui` – Shared UI primitives (buttons, cards, inputs) for consistent styling.
- `packages/types` – Cross-application TypeScript contracts (DTOs, enums).

## Getting Started

1. Install dependencies with `pnpm install`.
2. Copy `.env.example` to `.env` and adjust secrets.
3. Run database migrations from `apps/api` (`pnpm --filter api prisma migrate dev`).
4. Start everything with `pnpm dev` (runs both web and api via Turbo).

## Scripts

- `pnpm dev` – Turbo dev servers.
- `pnpm build` – Production builds for every package.
- `pnpm lint` – ESLint across workspaces.
- `pnpm test` – Placeholder test runner.
- `pnpm format` – Format via Prettier.

Refer to `apps/web/README.md` and `apps/api/README.md` for feature-specific notes.
