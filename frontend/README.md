# TradeLicense · Web app

React + TypeScript frontend for the TradeLicense workflow. The [root README](../README.md) covers setup, demo
accounts and architecture.

```bash
npm install
npm run dev          # http://localhost:5173, proxies /api to http://localhost:8080
npm run build        # type-check + production build
npx vitest run       # unit tests
npm run screenshots  # regenerate docs/screenshots (needs the API and dev server running)
```

Set `VITE_API_PROXY` in `.env.local` when the API runs on a port other than 8080.

**Stack:** Vite · React 18 · Redux Toolkit / RTK Query · React Router · Lucide icons · Inter and Plus Jakarta Sans
(self-hosted via Fontsource) · hand-written CSS design system in `src/styles/global.css`.
