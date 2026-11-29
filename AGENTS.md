# Medonix Frontend — AGENTS.md

Guide for AI agents and developers working on the Medonix Inventory Management System frontend.

## Project Overview

Angular 17 frontend for the Medonix Inventory Management System. Consumes the Spring Boot backend REST API. Hybrid architecture: NgModules (older feature modules) + standalone components (newer screens).

## Architecture Patterns

### Module Structure

```
src/app/components/
├── all-purchase/         → purchase, add-purchase, purchase-challan, purchase-order, returns, qc
├── all-sale/             → sale, add-sale, sale-return, add-sale-return
├── all-quotation/        → quotation, add-quotation, dispatch-quotation
└── shared/               → header, reusable components, pipes, services
```

### Routing Pattern

- **Lazy-loaded modules** in `app-routing.module.ts`
- **Child routes** in `*-routing.module.ts`
- **Edit routes:** `/module/edit/:encryptedId`
- **Create routes:** `/module/create`
- Same component for create/edit, differentiated by `isEdit` flag
- **Encrypted IDs** in URLs
- `useHash: true` routing

### Component Pattern (Create/Edit)

```typescript
@Component({ standalone: true, changeDetection: ChangeDetectionStrategy.OnPush })
export class AddXxxComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  isEdit = false;
  entityId: number | null = null;
  private destroy$ = new Subject<void>();

  ngOnInit() {
    const encryptedId = this.route.snapshot.paramMap.get('id');
    if (encryptedId) {
      const id = this.decryptId(encryptedId);
      if (id) { this.isEdit = true; this.entityId = id; this.loadDetails(id); }
    }
    this.loadDependencies();
  }

  private decryptId(encrypted: string): number | null {
    const decrypted = this.encryption.decrypt(encrypted);
    return decrypted ? Number(decrypted) : null;
  }

  onSubmit() {
    const data = this.prepareData();
    const call = this.isEdit ? this.service.update(data) : this.service.create(data);
    call.pipe(takeUntil(this.destroy$)).subscribe({...});
  }

  ngOnDestroy() { this.destroy$.next(); this.destroy$.complete(); }
}
```

### Form Patterns

- Reactive Forms with `FormBuilder`
- `FormArray` for line items (products)
- **`SearchableSelectComponent` MUST be wrapped in `<form [formGroup]="...">`** — otherwise `formControlName` silently fails
- `OnPush` + manual `cdr.markForCheck()` after async updates
- Debounced `valueChanges` (150-300ms)
- Subscription cleanup via `destroy$` Subject

### Calculations (GST)

- Tax split: CGST/SGST (intra-state) or IGST (inter-state)
- `calculateGstTaxes(taxAmount, customerGst)` from `utils/gst.utils.ts`
- Money math: `Number((x * (pct / 100)).toFixed(2))` — matches backend HALF_UP

### Services

- One service per module: `SaleService`, `PurchaseService`, `QuotationService`, etc.
- Methods: `search()`, `create()`, `update()`, `delete()`, `getDetail()`, `generatePdf()`, `exportExcel()`
- Observable-based: return `Observable<ApiResponse<T>>`

### Encryption

```typescript
// Navigation TO edit
const encrypted = this.encryptionService.encrypt(id.toString());
this.router.navigate(['/module/edit', encrypted]);

// Reading IN edit component
const encryptedId = this.route.snapshot.paramMap.get('id');
const id = this.encryptionService.decrypt(encryptedId);
```

## Critical Conventions

1. **Routing:** `app-routing.module.ts` lazy-loads feature modules with `AuthGuard`, `RoleGuard`
2. **API access:** `environment.apiUrl` + path, e.g. `${apiUrl}/api/sales`
3. **Auth/roles:** `AuthService` (`isAdmin()`, `isStaffAdmin()`, `hasRole(...)`, `hasAnyRole(...)`)
4. **Encryption:** `EncryptionService` (crypto-js AES), `encryptionKey` must be 32 chars
5. **List screen pattern:** `searchForm` → `onSearch()` → `loadXxx()` → pagination → `OnPush`
6. **Number formatting:** Indian style via `indianNumber` pipe (not built-in `number` pipe)
7. **Date format:** Frontend `yyyy-MM-dd`, API request `dd-MM-yyyy`
8. **New screens:** register in `*.module.ts`, add route, add menu link in `header.component.html`
9. **Standalone components** (newer) use `loadComponent` routes — do not add to NgModules

## Key Files

| File | Purpose |
|------|---------|
| `src/app/app-routing.module.ts` | Root routes, lazy loading, guards |
| `src/app/shared/services/encryption.service.ts` | ID encryption |
| `src/app/shared/services/snackbar.service.ts` | Notifications |
| `src/app/utils/gst.utils.ts` | GST calculations |
| `src/app/environments/environment.ts` | API URL, encryption key |

## Build & Run

```bash
cd F:\aalekhan\medonix_frontend
npm install
npm start          # ng serve → http://localhost:4200
npm run build      # production build to docs/
```

## Relationship with Backend

- Backend: `F:\aalekhan\medonix_backend` (Spring Boot, port 8080)
- Frontend calls backend via `environment.apiUrl`
- See backend `BRIDGE_CONTRACT.md` for full API contract
