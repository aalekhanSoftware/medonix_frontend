# Medonix Frontend — Development Guide

## Prerequisites

- **Node.js** (LTS)
- **npm** or **yarn**
- Backend running at `http://localhost:8080` (default)

## Setup & Run

```bash
cd F:\aalekhan\medonix_frontend

# Install dependencies
npm install

# Dev server (http://localhost:4200)
npm start

# Production build (output to docs/)
npm run build

# Deploy to GitHub Pages
ng deploy --base-href "https://aalekhanSoftware.github.io/medonix_frontend/"
```

## Coding Standards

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
- `SearchableSelectComponent` must be inside `<form [formGroup]>`
- `OnPush` + manual `cdr.markForCheck()` after async updates
- Debounced `valueChanges` (150-300ms) for calculations
- Subscription cleanup via `destroy$` Subject in `ngOnDestroy`

### Calculations (GST)

- Tax split: CGST/SGST (intra-state) or IGST (inter-state)
- `calculateGstTaxes(taxAmount, customerGst)` from `utils/gst.utils.ts`
- Bill-level discount applied per item proportionally
- Money math: `Number((x * (pct / 100)).toFixed(2))`

### Adding a New Module

1. Create component folder with `.component.ts`, `.html`, `.scss`
2. Create `*-routing.module.ts` with child routes
3. Create `*.module.ts` with declarations/imports
4. Add lazy-loaded route to `app-routing.module.ts`
5. Add menu link in `shared/header/header.component.html`

### Date Format

| Context | Format |
|---------|--------|
| Frontend input (HTML date) | `yyyy-MM-dd` |
| API request | `dd-MM-yyyy` |
| Use `formatDate(date, 'dd-MM-yyyy', 'en')` for API requests |

## Git Workflow

- Branch: `main` is the production branch
- Feature branches: `git checkout -b feature/xxx`
- No CI/CD configured in repo

## Testing

- No test files currently
- Manual testing via `npm run build` and `npm start`
