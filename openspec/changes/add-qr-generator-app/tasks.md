## 1. Monorepo Foundations
- [ ] 1.1 Initialize Turborepo with `apps/web`, `apps/api`, and shared `packages/ui`, `packages/config`.
- [ ] 1.2 Configure linting/formatting (ESLint + Prettier + Turbo caching) and shared tsconfig/base styles.
- [ ] 1.3 Add environment management (`.env`, `dotenv-flow`) and document required secrets.
- [ ] 1.4 Scaffold shared auth utilities (NextAuth config, JWT secret rotation, session fetchers for Nest.js).

## 2. Frontend Shell (Next.js)
- [ ] 2.1 Scaffold Next.js App Router project with Tailwind + ShadCN UI + design tokens.
- [ ] 2.2 Implement layout (sidebar controls + preview canvas) with responsive breakpoints + dark mode.
- [ ] 2.3 Add base form for QR payload (URL/text) with validation + copy-to-clipboard helpers.
- [ ] 2.4 Integrate NextAuth client (sign-in/out flows, protected routes, session awareness in UI chrome).

## 3. Customization Controls & Preview
- [ ] 3.1 Build frame selector gallery (thumbnails + “Scan me” text editor) with state persisted in Zustand.
- [ ] 3.2 Build color/background pickers (frame, QR modules, background, eye borders) with contrast guardrails.
- [ ] 3.3 Implement eye style/corner picker and logo uploader (drag/drop, size/type validation).
- [ ] 3.4 Integrate live preview using `qr-code-styling` (client + worker) and ensure real-time updates.
- [ ] 3.5 Add preset panel with collaborator list, invite modal, and analytics summary widget.

## 4. Backend Services (Nest.js)
- [ ] 4.1 Scaffold Nest.js app with modules for Auth, QR, Presets, Assets; wire up Express adapter.
- [ ] 4.2 Define DTOs + validation for QR generation inputs (colors, frames, payload, logo reference).
- [ ] 4.3 Implement QR rendering service utilizing `qr-code-styling`/`canvas` to produce PNG/SVG buffers.
- [ ] 4.4 Add Postgres via Prisma: migrations for `users`, `qr_presets`, `qr_assets`.
- [ ] 4.5 Implement preset CRUD endpoints (list, create, update, delete) tied to authenticated user.
- [ ] 4.6 Implement collaborator management endpoints (invite via email, accept token, role-based access control) and NextAuth JWT verification middleware.

## 5. Asset Delivery & Sharing
- [ ] 5.1 Implement signed download endpoint returning PNG/SVG; expose download + share buttons in UI.
- [ ] 5.2 Integrate object storage (S3-compatible) for uploaded logos + rendered assets; cleanup lifecycle job.
- [ ] 5.3 Add optional shareable link that loads preset state read-only.
- [ ] 5.4 Support team-level presets (assign collaborators, manage permissions, audit last edited metadata).

## 6. Scan Analytics
- [ ] 6.1 Implement redirect/pixel endpoint that logs scan events per preset with lightweight response.
- [ ] 6.2 Build analytics aggregation job/service (hourly + total counts) stored in Postgres/Redis.
- [ ] 6.3 Surface analytics API + UI widget (totals, last scan timestamp, simple chart).

## 7. Quality, Testing, and Tooling
- [ ] 7.1 Add unit/integration tests for QR service, preset service, analytics ingestion, and UI state reducers.
- [ ] 7.2 Implement lighthouse/axe automated checks in CI; enforce performance budgets.
- [ ] 7.3 Add e2e smoke tests (Playwright) covering customize → preview → download → preset save + collaborator invite + scan analytics flows.

## 8. Documentation & Handoff
- [ ] 8.1 Document preset JSON schema, API endpoints, analytics events, and deployment env requirements.
- [ ] 8.2 Record quickstart guide for designers/marketers highlighting team sharing + analytics; include responsive screenshots.
