# Terminology: PRODUCT_QUANTITY_REPORT

## Feature Summary
Product Quantity Report — a new report module (Angular frontend) that shows product-wise aggregated quantities from Sales and Purchases, ordered by total quantity descending. Includes date range filter, optional customer filter, and two-sheet Excel export (Sheet 1: Sales, Sheet 2: Purchase).

## Convention
- To **apply** this feature: send `Implement PRODUCT_QUANTITY_REPORT`
- To **revert** this feature: send `Remove PRODUCT_QUANTITY_REPORT`

## Files Created (Frontend)

| File | Purpose |
|------|---------|
| `src/app/models/product-quantity-report.model.ts` | TypeScript interfaces (row, page response, search/export payloads) |
| `src/app/services/product-quantity-report.service.ts` | HTTP service — sale/search, purchase/search, export-excel |
| `src/app/components/reports/product-quantity-report/product-quantity-report.component.ts` | Standalone component, OnPush, reactive forms, date range, customer filter, pagination |
| `src/app/components/reports/product-quantity-report/product-quantity-report.component.html` | Template — filters, sales table, purchase table, summary, export button |
| `src/app/components/reports/product-quantity-report/product-quantity-report.component.scss` | Styles — consistent with existing design system |

## Files Modified

| File | Change |
|------|--------|
| `src/app/app-routing.module.ts` | Added import + route `/report/product-quantity` with AuthGuard/RoleGuard |
| `src/app/components/shared/header/header.component.html` | Added "Product Quantity Report" menu item under Report dropdown (guarded by `canViewProductQuantityReport`) |
| `src/app/components/shared/header/header.component.ts` | Added `canViewProductQuantityReport` permission + `isProductQuantityReportActive()` method |

## API Contract (Backend)
Backend endpoints are defined in the sibling repo `medonix_backend`:
- POST `/api/reports/product-quantity/sale/search`
- POST `/api/reports/product-quantity/purchase/search`
- POST `/api/reports/product-quantity/export-excel`

See backend `PRODUCT_QUANTITY_REPORT.md` for full backend details.

## Multi-Tenancy & Security
- All queries filtered by `client_id` from JWT (handled by backend)
- DEALER users restricted to their own `customer_id`
- Role guard: ADMIN, STAFF_ADMIN, DEALER, SALES_AND_MARKETING, REPORTER

## Performance
- Paginated API calls (currentPage, perPageRecord)
- OnPush change detection
- trackBy functions for *ngFor
- takeUntil(destroy$) subscription cleanup

## Revert
Send `Remove PRODUCT_QUANTITY_REPORT` to delete all created files and revert modifications to header.component.html, header.component.ts, and app-routing.module.ts.
