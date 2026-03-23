# Developer Guide — Selfix (Code Validator)

This document is for developers working on the Selfix codebase: setup, architecture, API layer, auth, and conventions.

---

## 1. Local setup

- **Node**: 18+ recommended.
- **Package manager**: pnpm (or npm/yarn). Scripts below use `pnpm`.
- **Type definitions**: Install Node types for best TypeScript/editor support with the Vite config:

```bash
pnpm install -D @types/node
```

```bash
pnpm install
pnpm run dev    # http://localhost:5173 by default
pnpm run build  # output in dist/
```

- **Lint/typecheck**: Run your project’s lint and TypeScript commands if configured (e.g. `pnpm run lint`, `pnpm exec tsc --noEmit`).

---

## 2. Tech stack

| Area        | Choice              |
|------------|---------------------|
| Framework  | React 18            |
| Language   | TypeScript          |
| Build      | Vite 6              |
| Routing    | React Router 7      |
| Styling    | Tailwind CSS 4      |
| UI primitives | Radix UI        |
| Icons      | Lucide React        |

---

## 3. Application structure

### Routes (`src/app/App.tsx`)

| Path        | Component           | Protection      |
|------------|---------------------|-----------------|
| `/`        | `LandingPage`       | Public          |
| `/auth`    | `AuthPage`          | Public          |
| `/dashboard` | `Dashboard`      | Protected (auth) |
| `*`        | Redirect to `/`    | —               |

Protected route: `ProtectedDashboard` checks `useAuth().user`; if missing, redirects to `/auth`.

### Key modules

- **`src/constant/api.ts`** — Single source for backend: `BASE_URL`, auth token storage, and all API functions (login, logout, repo-process, private-repo-ssh, zip-process, audit-tiered). All authenticated requests go through a shared `fetchWithAuth` that adds `Authorization: Bearer <token>`.
- **`src/app/components/AuthContext.tsx`** — Auth state (user), login/signup/logout. Login calls backend `login`, then `setAuthToken(bearer_token)`; logout calls backend `logout`, then `clearAuthToken()`.
- **`src/app/components/Authpage.tsx`** — Login/Sign up form; submits to `useAuth().login` / `signup`.
- **`src/app/components/Dashboard.tsx`** — Tabs: Repository (public/private), ZIP File, Score Gen. Uses `repoProcess`, `privateRepoSsh`, `zipProcess`, `auditTiered` from `api.ts`.
- **`src/app/components/LandingPage.tsx`** — Home page and marketing sections (FigmaBlock3, etc.).
- **`src/imports/`** — Figma-derived or legacy UI (Block3, Hero, MainPage, SVGs). Prefer `app/components` for new features.
- **Module aliases** — Vite resolves `@` to `src`, so prefer imports like `@/app/components/Dashboard` over long relative paths.

---

## 4. API and authentication

### Base URL

- Set in `src/constant/api.ts`: `const BASE_URL = 'http://20.81.84.111';`
- Change to your backend origin (e.g. `http://192.168.100.210:8000`) as needed. No trailing slash.

### Auth flow

1. **Login** — `POST ${BASE_URL}/login` with `{ username, password }`. Response includes `bearer_token` and `token`.
2. **Storing token** — `AuthContext` calls `setAuthToken(response.bearer_token)` (or `response.token`). Optional: persist in `localStorage` (e.g. `selfix_token`) and call `setAuthToken(...)` on app init.
3. **Authenticated requests** — All other APIs use an internal `fetchWithAuth()` that adds `Authorization: <stored_bearer_token>`.
4. **Logout** — `POST ${BASE_URL}/logout` with `Authorization: Bearer <token>`, then `clearAuthToken()` and clear user/token from storage.

### Exported API surface (`api.ts`)

- **Auth**: `login`, `logout`, `setAuthToken`, `clearAuthToken`, `getAuthToken`
- **Repo**: `repoProcess`, `privateRepoSsh`
- **ZIP**: `zipProcess`
- **Audit**: `auditTiered`

Types (e.g. `LoginParams`, `LoginResponse`, `RepoProcessParams`, `RepoProcessResponse`) are exported for use in components.

### Adding a new authenticated endpoint

1. Define request/response types in `api.ts`.
2. Implement the caller using `fetchWithAuth(url, init)` (not raw `fetch`) so the Bearer token is attached.
3. Export the function and any types used by the app.

---

## 5. State and data flow

- **Auth** — React Context (`AuthProvider` + `useAuth()`). User and token are in memory; token can be mirrored to `localStorage` for refresh persistence.
- **Dashboard** — Local component state (e.g. panel, form fields, loading, results). No global store; API calls are triggered from Dashboard and its child modules (Repo, ZIP, Score Gen).

---

## 6. Styling and UI

- **Tailwind** — Utility-first; config in project root (e.g. `tailwind.config.*` or Vite + `@tailwindcss/vite`).
- **Components** — `src/app/components/ui/` holds shared primitives (buttons, cards, inputs, etc.). Use these for new features when possible.
- **Figma/imports** — `src/imports/` and assets may contain fixed layouts; prefer Tailwind + `app/components` for new or refactored UI.

---

## 7. Conventions

- **Naming** — Components PascalCase; files match component name (e.g. `AuthPage` → `Authpage.tsx`). API functions camelCase; types/interfaces PascalCase.
- **API** — Keep all backend URLs and auth logic in `src/constant/api.ts`; components import from there.
- **Routes** — Add new routes in `App.tsx`; protect with `useAuth()` and `<Navigate to="/auth" />` when required.
- **Env** — If you introduce env-based config (e.g. `VITE_API_BASE_URL`), document it here and in README.

---

## 8. Troubleshooting

- **Login not hitting backend** — Ensure `AuthContext` uses `api.login()` and that the form submits to `useAuth().login`. Check Network tab for `POST ${BASE_URL}/login`.
- **401 on dashboard actions** — Ensure login has been done and `setAuthToken` was called; verify `getAuthToken()` is non-null. If token is restored from storage, call `setAuthToken(savedToken)` on load.
- **CORS** — Backend must allow the front origin (e.g. `http://localhost:5173`) for the API base URL you use.
- **BASE_URL** — If the backend is on another host/port, update `BASE_URL` in `src/constant/api.ts` only; no need to change it elsewhere.
