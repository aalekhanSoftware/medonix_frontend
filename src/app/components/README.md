# Frontend — Components Layer

## Purpose
Feature modules and components organized by business domain. Hybrid: NgModules (older) + standalone components (newer).

## Component Folders (35 folders)

| Folder | Module | Responsibility |
|--------|--------|----------------|
| `all-sale/` | SaleModule | Sale list, add-sale, sale returns |
| `all-purchase/` | PurchaseModule | Purchase list, add-purchase, returns |
| `all-quotation/` | QuotationModule | Quotation list, add-quotation, dispatch |
| `all-customer-price/` | — | Customer price management |
| `all-profits/` | — | Profit reports |
| `attendance/` | — | Attendance management |
| `auth/` | — | Login/auth screens |
| `category/` | — | Product categories |
| `chart/` | — | Chart/report screens |
| `customer/` | — | Customer management |
| `dealers/` | — | Dealer management |
| `employee/` | — | Employee management |
| `employee-order/` | — | Employee orders |
| `expense-management/` | — | Expense master |
| `ledger/` | — | Customer ledger |
| `payment-history/` | — | Payment history |
| `product-batch-stock/` | — | Batch stock |
| `product/` | — | Product management |
| `profit/` | — | Profit reports |
| `reports/` | — | General reports |
| `sale/` | — | Sale screens |
| `sale-return-list/` | — | Sale return list |
| `sale-modal/` | — | Sale modals |
| `transaction-chart/` | — | Transaction charts |
| `transaction-reports/` | — | Transaction reports |
| `transaction-unpaid-sales/` | — | Unpaid sales |
| `Transports/` | — | Transport master |
| `users/` | — | User management |
| `admin-staff-users/` | — | Admin staff users |
| `add-combined-purchase-sale/` | — | Combined purchase-sale |
| `add-sale/` | — | Add sale form |
| `add-sale-return/` | — | Add sale return form |
| `customer-modal/` | — | Customer modal |
| `data-center/` | — | Data center dashboard |

## Adding a New Screen
1. Create component folder with `.component.ts`, `.html`, `.scss`
2. Create `*-routing.module.ts` with child routes
3. Create `*.module.ts` (NgModule) — OR use standalone + `loadComponent` route
4. Add lazy-loaded route to `app-routing.module.ts`
5. Add menu link in `shared/header/header.component.html`

## Standalone Components (newer pattern)
- Use `loadComponent` in routes — do NOT add to NgModules
- `ChangeDetectionStrategy.OnPush` + `ChangeDetectorRef.markForCheck()`
- Subscription cleanup: `takeUntil(this.destroy$)` + `ngOnDestroy`

## Related Docs
- [`../../ARCHITECTURE.md`](../../ARCHITECTURE.md) — Routing & component patterns
- [`../../DEVELOPMENT.md`](../../DEVELOPMENT.md) — Adding a new module
