# Frontend — Services Layer

## Purpose
HTTP API services. One service per resource/module. All return `Observable<ApiResponse<T>>`.

## Services (34 files)

| Service | Responsibility |
|---------|---------------|
| `sale.service.ts` | Sale CRUD, search, PDF, Excel |
| `purchase.service.ts` | Purchase CRUD, search, PDF, Excel |
| `quotation.service.ts` | Quotation CRUD, dispatch slip |
| `purchase-order.service.ts` | PO CRUD, convert-to-purchase |
| `purchase-challan.service.ts` | Challan CRUD, convert-to-purchase |
| `customer.service.ts` | Customer CRUD, search |
| `product.service.ts` | Product CRUD, search, cache |
| `auth.service.ts` | Login, token, role checks |
| `user.service.ts` | User management |
| `dealers.service.ts` | Dealer management |
| `transport-master.service.ts` / `transport.service.ts` | Transport master |
| `category.service.ts` | Category management |
| `employee.service.ts` / `employee-master.service.ts` | Employee management |
| `expense-master.service.ts` | Expense master |
| `ledger.service.ts` | Customer ledger |
| `payment-history.service.ts` | Payment history |
| `product-batch-stock.service.ts` | Batch stock |
| `price.service.ts` | Customer prices |
| `role.service.ts` | Menu permissions |
| `batch.service.ts` | Batch operations |
| `ar-fifo-report.service.ts` | AR FIFO report |
| `attendance.service.ts` | Attendance |
| `collection-payment-report.service.ts` | Collection report |
| `combined-purchase-sale.service.ts` | Combined purchase-sale |
| `employee-order.service.ts` | Employee orders |
| `ledger.service.ts` | Ledger |
| `modal.service.ts` | Modal service |
| `month-wise-transaction-chart.service.ts` | Month-wise charts |
| `product-calculation.service.ts` | Product calculations |
| `profit.service.ts` | Profit reports |
| `sales-purchase-report.service.ts` | Sale/purchase reports |
| `top-customer-transaction-chart.service.ts` | Top customer charts |
| `unpaid-sales.service.ts` | Unpaid sales |

## Service Convention
- Base URL: `environment.apiUrl` + `/api/{resource}`
- Methods: `search()`, `create()`, `update()`, `delete()`, `getDetail()`, `generatePdf()`, `exportExcel()`
- Return `Observable<ApiResponse<T>>`
- Error handling: component handles via subscription error callback

## Related Docs
- [`../../BRIDGE_CONTRACT.md`](../../BRIDGE_CONTRACT.md) — Full API contract
- [`../../server.md`](../../server.md) — Endpoints & auth
