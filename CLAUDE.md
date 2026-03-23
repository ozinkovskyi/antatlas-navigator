# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
npm run dev          # Dev server with HMR on port 8080
npm run build        # Production build (Vite)
npm run build:dev    # Development build
npm run preview      # Preview production build locally (Wrangler)
npm run deploy       # Build and deploy to Cloudflare Workers
npm run lint         # ESLint check
npm run test         # Run tests once (Vitest)
npm run test:watch   # Run tests in watch mode
```

## Architecture

**AntAtlas Navigator** is a React + TypeScript landing page for a software architecture visualization product, deployed as a **Cloudflare Worker** (SPA + serverless API).

### Deployment model

- `src/worker.ts` — the Cloudflare Worker entry point. It handles API routes (e.g. `/api/pilot`) and falls back to serving the built SPA from `./dist`. Configured in `wrangler.jsonc`.
- SPA routing uses `not_found_handling: "single-page-application"`.
- Environment variables (`RESEND_API_KEY`, `RESEND_FROM`, `RESEND_TO`) are set in Cloudflare Pages, not in `.env` files.

### Key source structure

```
src/
├── worker.ts               # Cloudflare Worker: API handler + SPA serving
├── App.tsx                 # Root: routing (React Router v6) + providers
├── pages/                  # Route-level components (Index, Privacy, Terms, NotFound)
├── components/
│   ├── landing/            # All landing page sections
│   │   └── colony/         # Interactive system map demo (Canvas, data, types)
│   └── ui/                 # shadcn/ui components (Radix primitives)
├── lib/
│   ├── analytics.ts        # Mixpanel: geo-tracking, UTM attribution, DNT support
│   └── utils.ts            # cn() helper (clsx + tailwind-merge)
└── hooks/                  # use-mobile, use-toast
```

### Data flow for the pilot sign-up form

1. `PilotOffer.tsx` renders a React Hook Form + Zod-validated form
2. On submit, it POSTs to `/api/pilot` (the Worker)
3. `worker.ts` validates the payload, sends an email via Resend SDK, and fires a Mixpanel event
4. The Worker returns JSON; the form shows success/error via toast

### Styling

Tailwind CSS with dark mode via the `class` strategy. Custom CSS variables (HSL-based) define the design tokens in `index.css`. Extended tokens include `teal`, `surface`, and `text-level` scales plus custom animations (`ant-float`, `fade-in`, `scroll-bounce`).

### Path alias

`@/*` maps to `src/*` (configured in `vite.config.ts` and `tsconfig.json`).

### Testing

Tests live in `src/test/`. Vitest runs in jsdom environment with global APIs enabled. Currently only `pilot-api.test.ts` exists — it tests the Worker's API logic.
