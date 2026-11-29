# Frontend — Models Layer

## Purpose
TypeScript interfaces matching API DTOs from the backend.

## Models (23 files)

| Model | Purpose |
|-------|---------|
| `api.model.ts` | Generic API response types |
| `ar-fifo-report.model.ts` | AR FIFO report data |
| `attendance.model.ts` | Attendance data |
| `category.model.ts` | Category data |
| `customer.model.ts` | Customer data |
| `employee-master.model.ts` | Employee master data |
| `employee-order.model.ts` | Employee order data |
| `employee.model.ts` | Employee data |
| `expense-master.model.ts` | Expense master data |
| `ledger-pdf-data.model.ts` | Ledger PDF data |
| `payment-history.model.ts` | Payment history data |
| `product-batch-stock.model.ts` | Batch stock data |
| `product-calculation.model.ts` | Product calculation data |
| `product.model.ts` | Product data |
| `purchase-challan.model.ts` | Challan data |
| `purchase-order.model.ts` | PO data |
| `purchase-return.model.ts` | Purchase return data |
| `purchase.model.ts` | Purchase data |
| `quotation.model.ts` | Quotation data |
| `quotation.model copy.ts` | Duplicate — check before use |
| `sale.model.ts` | Sale data |
| `transport.model.ts` | Transport data |
| `user.model.ts` | User data |

## Convention
- Interface names match backend DTO names (TypeScript equivalent)
- Optional fields (`?`) for nullable backend properties
- Used in service return types and component form models

## Related Docs
- [`../../BRIDGE_CONTRACT.md`](../../BRIDGE_CONTRACT.md) — API response shapes
- [`../services/README.md`](../../services/README.md) — Services using models
