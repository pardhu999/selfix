# Selfix — Code Validator

Selfix is a web application for validating, fixing, and organizing code. It supports public and private Git repositories, ZIP file uploads, and quality/audit scoring. All backend calls use centralized authentication (Bearer token) after login.

## Features

- **Landing page** — Marketing and product overview (How It Works, Visual Workflow, Secure Data Handling, Built-in Proxy).
- **Authentication** — Sign in and sign up with backend login/logout APIs; token is stored and sent with every authenticated request.
- **Dashboard** (protected):
  - **Repository** — Process public repos (URL + optional access token) or private repos via SSH. Options: auto-fix, organize, push changes, audit (high/medium/low).
  - **ZIP File** — Upload a ZIP of your codebase for auto-fix, organize, and quality scoring.
  - **Score Gen** — Upload a file for tiered audit (severity: high/medium/low) and get quality metrics.

## Tech Stack

- **React** 18, **TypeScript**, **Vite** 6
- **React Router** 7 (/, /auth, /dashboard)
- **Tailwind CSS** 4, **Radix UI**, **Lucide** icons
- **Backend API** — Base URL and all endpoints defined in `src/constant/api.ts`

## Getting Started

### Prerequisites

- Node.js (recommended: 18+)
- pnpm (or npm/yarn)
- TypeScript tooling with Node types (install `@types/node` for best editor support with Vite config)

### Install and run

```bash
# Install dependencies
pnpm install
# or: npm install

# Start development server (default: http://localhost:5173)
pnpm run dev
# or: npm run dev
```

### Build for production

```bash
pnpm run build
# or: npm run build
```

Output is in `dist/`. Serve with any static host.

## Project structure (high level)

```
src/
  app/
    App.tsx              # Routes + AuthProvider
    components/
      LandingPage.tsx    # Home
      Authpage.tsx       # Login / Sign up
      AuthContext.tsx    # Auth state + login/logout → API
      Dashboard.tsx      # Protected dashboard (Repository, ZIP, Score Gen)
      RepoProcessingModule.tsx
      ZipFileProcessingModule.tsx
      ScoreGenModule.tsx
      ui/                # Shared UI (buttons, cards, etc.)
  constant/
    api.ts               # BASE_URL, auth helpers, all API functions
  imports/               # Figma-derived / legacy components (e.g. Block3, Hero)
  main.tsx
  styles/
```

## Configuration

- **API base URL** — Edit `BASE_URL` in `src/constant/api.ts` (default: `http://20.81.84.111`). Use the same base for login, logout, and all other endpoints (e.g. `http://192.168.100.210:8000` if your backend runs there).
- **Auth** — After login, the app calls `setAuthToken(response.bearer_token)` so every subsequent request (repo-process, private-repo-ssh, zip-process, audit-tiered) includes the `Authorization: Bearer <token>` header.
- **Module resolution alias** — The Vite config maps `@` to `src`, so you can import modules like `@/app/components/LandingPage` instead of long relative paths.

## License

Private. See repository settings for terms.
