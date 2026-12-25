# GapShap Frontend

React + Vite frontend for **GapShap**, a developer community social platform.

For full-stack setup (including MongoDB, Cloudinary, and backend instructions), see the [root README](../README.md).

## Stack

- **React 18** + **Vite 5**
- **React Router 6** for client-side routing
- **TanStack React Query 5** for data fetching and caching
- **Tailwind CSS 3** + **DaisyUI 4** (custom `gapshap` dark theme)
- **react-hot-toast** for toast notifications
- **react-markdown** + **react-syntax-highlighter** for Markdown and code blocks

## Scripts

Run from `frontend/`:

```bash
npm install      # Install dependencies
npm run dev      # Start Vite dev server (http://localhost:5173)
npm run lint     # Run ESLint
npm run build    # Build production bundle to dist/
npm run preview  # Preview the production build
```

## API Proxy

In development, `vite.config.js` proxies `/api` requests to `http://localhost:5000`, so make sure the backend server is running from the project root (`npm run dev`).
