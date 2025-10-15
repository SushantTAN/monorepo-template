# My Monorepo (Turborepo + Next.js 15 + npm workspaces)

This monorepo contains two Next.js apps (`apps/web`, `apps/admin`) and shared packages:
- `packages/ui` — shared React components (Tailwind-ready)
- `packages/utils` — shared TypeScript utilities
- `packages/tsconfig` — shared tsconfig
- `packages/eslint-config` — shared ESLint rules

## Prereqs
- Node 18+
- npm 9+

## Install
```bash
npm install
```

## Develop
Run all apps in parallel:
```bash
npm run dev
```

Run a single app:
```bash
npm run dev --workspace=web
# or
npm run dev --workspace=admin
```

## Build
```bash
npm run build
```

## Start (after build)
```bash
npm run start --workspace=web
npm run start --workspace=admin
```

## Notes
- Tailwind is configured per app and scans `packages/ui` so shared components style correctly.
- Cross-platform scripts use `rimraf` and `cross-env`.
