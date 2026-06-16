# AGENTS.md

## Quick start

```bash
npm install
npm run dev     # Vite dev server (port 5173)
npm run build   # outputs to dist/
npm run preview # serve production build locally
npm run lint    # ESLint 10 flat config — only verification gate (no test/typecheck)
```

## Stack

- **React 19** with **Vite 8** + `@vitejs/plugin-react` (Babel, not SWC)
- **Plain JavaScript (.jsx)** — no TypeScript, no PropTypes, no JSDoc
- **Plain CSS** — no preprocessor or CSS-in-JS
- **npm** (lockfileVersion 3)

## Commands

| Command | What |
|---------|------|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Serve built `dist/` |
| `npm run lint` | **Only** verification step (no tests, no typecheck) |

## Known bugs

- `Info.jsx` uses `src="/src/assets/..."` — won't resolve in production; should `import` the asset or move to `public/`
- `index.css` has `display: flexbox` (invalid; should be `flex`)
- `Info.jsx` `<button>` elements lack `type="button"` (risky if nested in a form)

## Conventions

- `.jsx` for components, `.js` for config files
- Imports: no file extension, no index suffix — `./components/Info` not `./components/Info.jsx`
- `export default function ComponentName()` for primary exports, named `export function UtilName()` for secondary
- Indentation: **4 spaces in `App.jsx`**, 2 spaces everywhere else — match surrounding file when editing
- PascalCase components, camelCase CSS classes

## Entrypoints

```
index.html → src/main.jsx → App.jsx
  ├── Info.jsx         (profile photo, name, role, contact buttons)
  ├── Description.jsx  (About + Interests named exports)
  └── Footer.jsx       (placeholder)
```

## Layout

- `src/components/` — all components
- `src/assets/` — static images (mostly unused template artifacts)
- `public/` — `favicon.svg`, `icons.svg` (unused sprite sheet)

## CI / tests / formatter

None. ESLint is the only automated check.
