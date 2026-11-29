# Medonix Frontend — Design Decisions

## UI / UX Design

### Layout
- **Top navigation bar only** (no sidebar)
- Header component: `shared/header/`
- Mobile-responsive: tables become card layout using `data-label` + `::before` CSS
- Bootstrap 5.3 utility classes + FontAwesome 6 icons
- SCSS with CSS custom properties (design tokens: `--primary`, `--border-color`, `--border-radius`)

### List Screen Pattern
1. `searchForm = this.fb.group({...})` with `initializeForm()`
2. `onSearch()` → reset `currentPage = 0` → `loadSales()`
3. `loadSales()` builds params, POSTs to service, maps `response.content / totalPages / totalElements`
4. `onPageChange(page)` / `onPageSizeChange(newSize)` → reload
5. `resetForm()` → `searchForm.reset(); currentPage = 0; loadSales()`
6. `ChangeDetectionStrategy.OnPush` + `ChangeDetectorRef.markForCheck()` + `takeUntil(this.destroy$)` + `finalize()`

### Reusable Components
- `SearchableSelectComponent` — product/customer search (must be in `[formGroup]`)
- `PaginationComponent` — page/size controls
- `LoaderComponent` — loading spinner
- `ConfirmModalComponent` — confirmation dialogs
- `CustomSnackbarComponent` — toast notifications

### Number Formatting
- Indian style (lakh/crore) via `indianNumber` pipe: `11012300.25 → 1,10,12,300.25`
- Do NOT use Angular's built-in `number` pipe for amounts

## State Management

- **No NgRx/Redux** — uses RxJS Subjects + Services
- `CacheService` for in-memory product/customer caching
- Local component state for forms
- `BehaviorSubject` in services for shared data (rare)

## Encryption Design

- `EncryptionService` uses crypto-js AES-256
- Used for URL params (encrypted IDs in edit routes) and localStorage caches
- `encryptionKey` must be exactly 32 characters

## Money Math Design

- Compute with `Number((x * (pct / 100)).toFixed(2))` — matches backend HALF_UP rounding
- GST split handled by `calculateGstTaxes()` in `utils/gst.utils.ts`
- Customer GST type determines intra-state (SGST/CGST) vs inter-state (IGST)

## Authentication Design

- JWT stored in `localStorage` (`auth_token`)
- `AuthInterceptor` adds `Authorization: Bearer <token>` to all requests
- 401 responses trigger redirect to login
- `AuthService` provides role-checking methods
- `RoleGuard` protects routes by role

## Performance Optimizations

- `OnPush` change detection on standalone components
- Virtual scrolling (`cdk-virtual-scroll-viewport`) for 1000+ row lists
- Chunked Map building for product lookups (1000+ products)
- Debounced form value changes (150-300ms)
- `trackBy` functions for `*ngFor`
- Lazy-loaded feature modules

## New Screen Checklist

- [ ] Create component folder (`.ts`, `.html`, `.scss`)
- [ ] Create `*-routing.module.ts` with child routes
- [ ] Create `*.module.ts` with declarations/imports
- [ ] Add lazy-loaded route to `app-routing.module.ts`
- [ ] Add menu link in `shared/header/header.component.html`
- [ ] Update `isXActive()` in `header.component.ts` if needed
