# AntAtlas Navigator

Landing and product UI for AntAtlas — Google Maps for your software systems.

## Tech stack

- Vite
- TypeScript
- React
- shadcn/ui
- Tailwind CSS

## Develop locally

```sh
npm i
npm run dev
```

## Scripts

- `npm run dev` — dev server with HMR
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm run lint` — ESLint
- `npm run test` — run tests

## Email
- [Resend email sending (Node.js SDK)](docs/resend-email.md)
- Required Cloudflare Pages environment variables for `/api/pilot`:
  - `RESEND_API_KEY` (your Resend API key)
  - `RESEND_FROM` (must use a domain verified in Resend)
  - `RESEND_TO` (recipient for pilot form submissions)
