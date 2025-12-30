# API (Nest.js)

Nest.js service powering QR rendering, presets, collaboration, assets, and analytics.

## Scripts

```bash
pnpm dev --filter api          # start dev server
pnpm build --filter api        # compile to dist
pnpm --filter api prisma:migrate
```

## Modules

- `AuthModule` – Validates NextAuth JWTs via `NextAuthGuard`.
- `QrModule` – Generates SVG/PNG payloads.
- `PresetModule` – CRUD for presets stored in Postgres via Prisma.
- `AssetsModule` – Issues signed upload URLs (S3-compatible).
- `AnalyticsModule` – Records scan events + provides summaries.

Prisma schema lives under `prisma/schema.prisma`.
