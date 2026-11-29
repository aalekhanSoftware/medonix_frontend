# Frontend — Shared Layer

## Purpose
Reusable components, pipes, services, and directives used across all feature modules.

## Subdirectories

| Subdirectory | Purpose |
|-------------|---------|
| `components/` | Loader, Pagination, SearchableSelect, ConfirmModal, Snackbar, CustomerDropdown, CalendarView |
| `directives/` | Custom directives |
| `pipes/` | indian-number, transaction-label, serial-number |
| `services/` | snackbar, encryption, date-utils, cache |
| `utils/` | gst.utils.ts, product-barcode-scan.util.ts |

## Critical Convention — SearchableSelectComponent
**MUST be wrapped in `<form [formGroup]="...">`**, otherwise `formControlName` silently fails and form values stay empty.

```html
<form [formGroup]="form">
  <app-searchable-select
    formControlName="productId"
    [options]="products"
    labelKey="displayLabel"
    valueKey="id"
    [searchKeys]="["name","materialName","productCode"]"
    [defaultOption]="{ label: 'Select Product', value: '' }">
  </app-searchable-select>
</form>
```

## Related Docs
- [`../../ARCHITECTURE.md`](../../ARCHITECTURE.md) — Reusable components
- [`../../DEVELOPMENT.md`](../../DEVELOPMENT.md) — Form patterns
