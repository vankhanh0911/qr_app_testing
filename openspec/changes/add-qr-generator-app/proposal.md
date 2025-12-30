# QR Generator Platform Proposal

## Why
- Marketing teams and SMB owners need on-brand QR codes for packaging, posters, and digital campaigns without mastering design tools.
- Existing generators expose limited customization or require multiple steps across different tools (design + QR + asset export).
- A unified experience that keeps preview, customization, and download in one responsive UI will speed up campaign launches and increase QR adoption.

## Product Goals
- Deliver a browser-based designer that previews QR changes in real time while users tweak frames, colors, logos, and eye styles.
- Generate production-ready QR images (SVG + high-res PNG) from URLs/text with consistent styling metadata that can be rehydrated later.
- Provide authenticated users a way to save presets/past QR builds for reuse, team collaboration, and permissioned sharing.
- Capture scan analytics (pixel redirects) so users can monitor engagement for each QR without external tooling.

## Scope
1. **Design UI** – Palettes for frame styles, colors, background/texture, corner eye styles, and uploadable center logo with validation. Preview updates on each change.
2. **QR Generation Pipeline** – Convert user input into QR instructions using a styling-friendly library (e.g., `qr-code-styling`) and render both raster + vector outputs.
3. **Preset Management** – Authenticated experience with shared presets: owners can invite collaborators, manage permissions, and see recent edits.
4. **Asset Delivery** – Provide `Download` CTA for PNG/SVG plus signed link share for presets.
5. **Scan Analytics** – Emit scan events via lightweight tracking pixel/redirect service and show totals per preset.

### Out of Scope
- Multi-tenant billing, payments, or usage analytics dashboards.
- Native mobile apps (web is responsive but no standalone apps).
- Advanced campaign tracking/analytics beyond what the QR destination already provides.

## Technical Approach

### Architecture
- Monorepo managed by Turborepo with three apps/packages:
  1. `apps/web` – Next.js (App Router) + Tailwind + ShadCN UI for designer UI.
  2. `apps/api` – Nest.js (Express adapter) for QR generation, preset CRUD, auth, collaboration, and analytics ingest.
  3. `packages/ui` / `packages/config` – Shared UI primitives + TypeScript types.
- Shared `.env` management via Turborepo + `dotenv-flow`.
- Authentication handled by NextAuth.js (NextAuth routes + adapters) with session tokens forwarded to Nest.js via JWT.

### Frontend (Next.js)
- Server-side rendered shell with client components for the designer canvas.
- Component groups: Input form (URL/text), Frame picker (thumbnails + label), Color pickers (Tailwind CSS variables), Eye style selector, Logo uploader (drag/drop) with constraints (<1MB, PNG/SVG).
- Local state stored via Zustand to keep UI responsive; persist to backend on demand.
- Live preview using `qr-code-styling` or `@yudiel/react-qr-scanner` canvas rendered inside React; re-render on debounced state changes.
- Download triggers backend endpoint to ensure consistent rendering/branding; fallback to client-rendered blob for offline mode.
- Responsive layout implemented with CSS grid / flex and ShadCN panels; mobile bottom sheet for controls.
- Auth flows wired through NextAuth (Credentials/Magic Link + OAuth if needed) with session-aware UI (owner vs collaborator actions).
- Preset sharing drawer lets owners invite teammates via email, assign view/edit rights, and copy secure share links.
- Analytics panel shows total scans + last scan timestamp pulled via SWR from the API.

### Backend (Nest.js)
- Modules: `AuthModule` (verifies NextAuth JWT + manages user profiles), `QrModule` (generation + validation), `PresetModule` (CRUD + collaborator permissions), `AssetsModule` (signed URLs using S3-compatible storage), `AnalyticsModule` (records scan events + aggregates).
- QR render service wraps `qr-code-styling` to produce PNG/SVG via headless `canvas`/`sharp`.
- Input validation with Zod DTOs; enforce safe color/size ranges and sanitize URLs/text.
- File uploads handled via pre-signed URL flow; API stores metadata only.
- Collaboration model enforces owner/viewer/editor roles; invitation flow emails secure tokens back to NextAuth session.
- Analytics ingest endpoint increments per-preset counters asynchronously (e.g., via Redis or queue worker) to keep redirects fast.

### Database
- PostgreSQL via Prisma ORM.
- Tables: `users`, `qr_presets`, `qr_assets`, `qr_preset_collaborators`, `qr_scan_events`.
- Preset schema stores: title, payload type (url/text), data, palette JSON (colors, frame, corners, logo ref), created_at, updated_at, user_id FK.
- Collaborators table maps preset_id + user_id + role.
- Scan events table stores preset_id, request metadata (user-agent, location rough), and timestamps for aggregation.

### Performance & UX
- Optimize preview rerenders via memoized QR renderer + Web Worker when necessary.
- Throttle logo uploads and auto-generate safe contrast suggestions.
- Ensure all adjustments occur without full page reload; use Suspense boundaries for async data.

## Success Metrics
- TTFP < 1.5s on desktop, < 2.5s on mobile (Lighthouse).
- QR render time < 300ms for PNG/SVG after cache warm-up.
- At least 5 customizable aspects (frame, bg, QR color, eye style, logo) available at launch.
- 0 blocking accessibility issues (axe-core automated run).
- Team-sharing adoption: at least 30% of presets have >1 collaborator.
- Analytics latency: scan events recorded in <200ms p95 and surfaced in dashboard within 1 minute.

## Risks & Mitigations
- **Rendering accuracy** – Validate QR readability for each color combo; add contrast checker + fallback to default palette.
- **File handling** – Enforce logo size/type validation on both client and server, store via object storage not DB.
- **Preset bloat** – Limit per-user preset count and add cleanup job.
- **Library limits** – Keep rendering abstraction so swapping QR library is low effort if styling gaps occur.

## Rollout Plan
1. **M1 – Foundations**: Turborepo setup, shared config, basic Next.js + Nest.js apps, Postgres schema.
2. **M2 – QR Designer**: Implement UI controls, live preview, local download.
3. **M3 – Backend Integration**: Persist presets, authenticated flow, signed SVG/PNG export, link sharing.
4. **M4 – Polish**: Responsive QA, accessibility, performance budgets, telemetry hooks.

## Open Questions
- Should collaborator roles include commenter-only mode or is view/edit sufficient?
- Do scan analytics require export (CSV/API) at launch or is in-app dashboard enough?
