# Medonix Frontend — Architecture

## Overview

Angular 17 frontend for the Medonix Inventory Management System. Consumes the Spring Boot backend REST API. Hybrid architecture: NgModules (older feature modules) + standalone components (newer screens).

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Angular 17.3 |
| Language | TypeScript |
| Build | Angular CLI (`ng serve`, `ng build`) |
| UI | Bootstrap 5.3, FontAwesome 6 |
| Charts | Chart.js |
| Notifications | ngx-toastr |
| Encryption | crypto-js (AES-256 for localStorage and URL params) |
| HTTP | HttpClient with JWT auth interceptor |
| Routing | Angular Router (`useHash: true`) |
| Forms | Reactive Forms (`FormBuilder`, `FormArray`) |
| Change Detection | `OnPush` (standalone components) |

## Structure (`src/app`)

```
app-routing.module.ts   → Root routes, lazy loading, guards (AuthGuard, RoleGuard)
app.module.ts           → Root module
components/             → Feature modules/components
  all-sale/             → SaleModule (sale list, add-sale, returns)
  all-purchase/         → PurchaseModule, PurchaseChallanModule, PurchaseOrderModule
  all-quotation/        → QuotationModule (list, add-quotation, dispatch, pending)
  shared/header/        → Top navigation bar (NO sidebar)
services/               → HTTP API services (one per resource, e.g. sale.service.ts)
models/                 → TypeScript interfaces matching API DTOs
guards/                 → AuthGuard, GuestGuard, RoleGuard
interceptors/           → JWT/auth interceptors
shared/                 → Reusable components, pipes, services
  components/           → loader, pagination, searchable-select, confirm-modal, snackbar, customer-dropdown
  pipes/                → transaction-label, serial-number, indian-number
  services/             → snackbar, encryption, date-utils, cache
utils/                  → gst.utils.ts, product-barcode-scan.util.ts
environments/           → environment.ts (apiUrl, encryptionKey)
```

## Routing Pattern

- **Lazy-loaded feature modules** in `app-routing.module.ts`
- **Child routes** in `*-routing.module.ts`
- **Edit routes:** `/module/edit/:encryptedId`
- **Create routes:** `/module/create`
- Same component for create/edit, differentiated by `isEdit` flag
- **Encrypted IDs** in URLs (never expose raw IDs)
- `useHash: true` routing

## Auth / Roles

- `AuthService`: `isAdmin()`, `isStaffAdmin()`, `hasRole(...)`, `hasAnyRole(...)`
- Roles stored in localStorage
- `RoleService`: `MenuPermissions` for menu visibility
- Route guards: `AuthGuard`, `GuestGuard`, `RoleGuard`
- DEALER role sees limited UI

## Critical Conventions

1. **SearchableSelectComponent:** Must be wrapped in `<form [formGroup]="...">`, otherwise `formControlName` silently fails.
2. **Encryption:** `EncryptionService` (crypto-js AES) for URL params and localStorage caches. `encryptionKey` must be 32 chars.
3. **List screen pattern:** `searchForm` → `onSearch()` → `loadSales()` → pagination → `OnPush` + `markForCheck()` + `takeUntil(destroy$)`.
4. **Number formatting:** Indian style (lakh/crore) via `indianNumber` pipe. Do NOT use built-in `number` pipe.
5. **Money math:** `Number((x * (pct / 100)).toFixed(2))` — matches backend HALF_UP rounding.
6. **Date format:** Frontend input `yyyy-MM-dd`, API request `dd-MM-yyyy`.
7. **Standalone components** (newer, e.g. `transaction-reports`) use `loadComponent` routes — do not add to NgModules.
