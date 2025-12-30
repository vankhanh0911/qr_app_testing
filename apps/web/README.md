# Web App

Next.js App Router client for the QR Generator experience. The UI exposes the full designer (frames, palette, logo upload, live preview, analytics, collaborator invites) and integrates with NextAuth.

## Scripts

```bash
pnpm dev --filter web   # start Next dev server
pnpm build --filter web # build production bundle
pnpm lint --filter web  # run ESLint
```

## Environment

See `.env.example` at repo root. The web runtime expects `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, Email provider settings, and `NEXT_PUBLIC_API_BASE` (optional) for server communication.
