# Medonix Frontend — AI Agent Quick Start

**This is the first file any AI agent should read.** It orients you to the codebase and points to all documentation.

## Repository Overview

- **Name:** Medonix Inventory Management System — Frontend
- **Path:** `F:\aalekhan\medonix_frontend`
- **Tech:** Angular 17.3, TypeScript, Bootstrap 5.3, FontAwesome 6, Chart.js, ngx-toastr, crypto-js (AES-256)
- **Dev server:** `http://localhost:4200` (`npm start`)
- **Build output:** `docs/` (`npm run build`)
- **Sibling backend:** `F:\aalekhan\medonix_backend` (Spring Boot, port 8080)

## Documentation Map (read in order)

| File | When to read |
|------|-------------|
| `AI_CONTEXT.md` (this file) | **Start here** — orientation |
| `agent.md` | Coding conventions & rules (mandatory) |
| `AGENTS.md` | AI agent instructions |
| `ARCHITECTURE.md` | Architecture, routing, auth, critical conventions |
| `PROJECT_STRUCTURE.md` | Directory & package layout |
| `DEVELOPMENT.md` | Setup, coding standards, git workflow, common tasks |
| `BUILD_EXE.md` | Build, run, deploy |
| `server.md` | Server/API config, endpoints, auth, encryption |
| `BRIDGE_CONTRACT.md` | Frontend↔Backend API contract (endpoints, formats) |
| `design.md` | UI/UX design, GST/calculation, performance |
| `terminology.md` | Domain glossary |
| `INDEX.md` | Master index of all docs |
| `README.md` | Project overview & deploy commands |

## Subfolder READMEs (for deep navigation)

- `src/app/components/README.md` — Feature modules (35 folders)
- `src/app/services/README.md` — HTTP API services (34 files)
- `src/app/shared/README.md` — Reusable components, pipes, services
- `src/app/shared/components/README.md` — Loader, Pagination, SearchableSelect
- `src/app/shared/pipes/README.md` — indian-number, transaction-label, serial-number
- `src/app/shared/services/README.md` — Snackbar, Encryption, Cache
- `src/app/models/README.md` — TypeScript interfaces (23 files)
- `src/app/guards/README.md` — AuthGuard, GuestGuard, RoleGuard
- `src/app/interceptors/README.md` — AuthInterceptor, ErrorInterceptor
- `src/app/utils/README.md` — GST utils, barcode scan
- `src/environments/README.md` — environment.ts config

## Critical Rules (never violate)

1. **SearchableSelectComponent:** MUST be wrapped in `<form [formGroup]="...">` — otherwise `formControlName` silently fails.
2. **Encryption key:** `encryptionKey` in `environment.ts` must be exactly 32 characters (AES-256).
3. **Date format:** Frontend input `yyyy-MM-dd`, API request `dd-MM-yyyy` (use `formatDate(date, 'dd-MM-yyyy', 'en')`).
4. **Number formatting:** Use `indian-number` pipe (NOT built-in `number` pipe) for amounts: `1,10,12,300.25`.
5. **Money math:** `Number((x * (pct / 100)).toFixed(2))` — matches backend HALF_UP rounding.
6. **Change detection:** `OnPush` on standalone components + `cdr.markForCheck()` after async updates.
7. **Subscription cleanup:** `takeUntil(this.destroy$)` + `ngOnDestroy()` with `destroy$.next()`.
8. **Encrypted IDs:** URLs use encrypted IDs — decrypt with `encryptionService.decrypt()` in edit components.
9. **Standalone components:** Newer screens use `loadComponent` routes — do NOT add to NgModules.
10. **Routing:** `useHash: true` — URLs use hash-based routing.

## Build & Run

```bash
cd F:\aalekhan\medonix_frontend
npm install          # Install dependencies
npm start            # Dev server → http://localhost:4200
npm run build        # Production build → docs/
ng deploy --base-href "https://admin.medonixsurgitech.com/"  # Deploy
```

## Adding a New Screen (checklist)

- [ ] Create component folder: `.component.ts`, `.html`, `.scss`
- [ ] Create `*-routing.module.ts` with child routes
- [ ] Create `*.module.ts` (NgModule) — OR standalone + `loadComponent` route
- [ ] Add lazy-loaded route to `app-routing.module.ts`
- [ ] Add menu link in `shared/header/header.component.html`
- [ ] Update `isXActive()` in `header.component.ts` if needed

## Adding a New Service Method

- [ ] Add method to service in `src/app/services/`
- [ ] Method returns `Observable<ApiResponse<T>>`
- [ ] URL: `${environment.apiUrl}/api/{resource}/{endpoint}`
- [ ] Update `BRIDGE_CONTRACT.md` if API contract changes

## Backend Connection

Spring Boot backend at `F:\aalekhan\medonix_backend` runs on port 8080. Configure `environment.apiUrl` to point to it. Read backend's `AI_CONTEXT.md` for backend docs.
