# Frontend — Shared Components

## Purpose
Reusable UI components used across feature modules.

## Components

| Component | Purpose |
|-----------|---------|
| `LoaderComponent` | Loading spinner — `<app-loader [show]="isLoading">` |
| `PaginationComponent` | Page/size controls — inputs: currentPage, pageSize, totalElements, pageSizeOptions; emits: pageChange, pageSizeChange |
| `SearchableSelectComponent` | Autocomplete select (ControlValueAccessor) — **must be in `[formGroup]`** |
| `ConfirmModalComponent` | Confirmation dialogs |
| `CustomSnackbarComponent` | Toast notifications via `SnackbarService` |
| `CustomerDropdownComponent` | Customer selection dropdown |
| `CalendarViewComponent` | Calendar view component |

## Using SnackbarService
```typescript
this.snackbar.success("Saved successfully");
this.snackbar.error("Failed to save");
```

## Related Docs
- [`../README.md`](../README.md) — Shared layer overview
- [`../../ARCHITECTURE.md`](../../ARCHITECTURE.md) — Component patterns
