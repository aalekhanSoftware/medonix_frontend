# Medonix Frontend — Terminology & Glossary

## Domain Terms

| Term | Definition |
|------|-----------|
| **Client** | Tenant / organization. Every record scoped by `client_id` (handled by backend). |
| **Customer** | A dealer or vendor who buys/sells products. Has GST number and state. |
| **User** | System user with login credentials and a role. |
| **Product** | Sellable item (surgical/medical equipment). Has tax percentage, material name. |
| **Sale** | A sales transaction (invoice) to a customer. |
| **SaleItem** | Line item within a sale. |
| **Purchase** | A purchase transaction from a vendor. |
| **PurchaseItem** | Line item within a purchase. |
| **Quotation** | A quote/estimate sent to a customer. Has status (pending, approved, etc.). |
| **QuotationItem** | Line item within a quotation. |
| **Purchase Order (PO)** | An order placed with a vendor. Convertible to a purchase. |
| **Purchase Challan** | Delivery challan received with a purchase. |
| **Sale Return** | Goods returned by a customer. |
| **Purchase Return** | Goods returned to a vendor. |
| **Bill Number** | Unique sequential invoice number per client. |
| **GST** | Goods and Services Tax. SGST/CGST (intra-state) or IGST (inter-state). |
| **QC Pass** | Quality Control pass status on purchases/challans. |
| **Batch Number** | Product batch/lot number for stock tracking. |
| **Ledger** | Customer-wise payment and outstanding balance record. |
| **Payment** | Money received from or paid to a customer/vendor. |
| **Dispatch Slip** | Document generated when a quotation is dispatched/shipped. |

## Technical Terms

| Term | Definition |
|------|-----------|
| **DTO** | Data Transfer Object — TypeScript interface matching API response shape. |
| **ApiResponse** | Standard wrapper: `{ success, message, data, content?, totalPages?, ... }`. |
| **JWT** | JSON Web Token — stateless auth token stored in `localStorage`. |
| **AuthInterceptor** | HTTP interceptor that adds `Authorization: Bearer <token>` to requests. |
| **AuthGuard** | Route guard — allows access only if authenticated. |
| **RoleGuard** | Route guard — allows access only if user has required role. |
| **SearchableSelect** | Reusable autocomplete select component (ControlValueAccessor). |
| **OnPush** | Angular change detection strategy — checks only when inputs change. |
| **FormArray** | Angular form structure for dynamic lists (e.g., sale line items). |
| **takeUntil(destroy$)** | RxJS pattern for subscription cleanup in `ngOnDestroy`. |
| **crypto-js** | AES encryption library for URL params and localStorage. |
| **indianNumber pipe** | Custom pipe for Indian number formatting (lakh/crore). |
| **useHash** | Angular router option — uses hash-based URLs (`#/`). |
| **Lazy loading** | Modules loaded on demand via `loadChildren` / `loadComponent`. |

## Roles

| Role | Description |
|------|-------------|
| `ADMIN` | Full system access |
| `STAFF_ADMIN` | Staff with admin-level access |
| `DEALER` | Restricted to own customer data (limited UI) |
| `SALES_AND_MARKETING` | Sales and marketing module access |
| `DISPATCH` | Dispatch/delivery module access |
| `REPORTER` | Reporting module access |
