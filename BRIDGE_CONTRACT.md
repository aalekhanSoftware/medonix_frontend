# Medonix Frontend — Frontend ↔ Backend API Contract

This document defines the contract between the Angular frontend and the Spring Boot backend.

## Base Configuration

- **Base URL:** `environment.apiUrl` (default `http://localhost:8080`)
- **API prefix:** `/api/{resource}`
- **Auth:** `Authorization: Bearer <JWT>` header (added by `AuthInterceptor`)
- **Content-Type:** `application/json`
- **Multi-tenancy:** Backend scopes by `client_id` from JWT (frontend doesn't send it)

## Standard Response Format

```typescript
interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  content?: T[];        // for paginated lists
  totalPages?: number;
  totalElements?: number;
  number?: number;
  size?: number;
}
```

## Paginated Search Request

```typescript
interface SearchRequest {
  currentPage: number;      // 0-based
  perPageRecord: number;    // page size
  startDate?: string;       // dd-MM-yyyy
  endDate?: string;         // dd-MM-yyyy
  [key: string]: any;       // additional module-specific filters
}
```

## Date Format

| Context | Format | Example |
|---------|--------|---------|
| Frontend input (HTML date) | `yyyy-MM-dd` | `2026-11-29` |
| API request | `dd-MM-yyyy` | `29-11-2026` |
| API response | ISO string or `dd-MM-yyyy` | `2026-11-29T...` |

Use `formatDate(date, 'dd-MM-yyyy', 'en')` for API requests.

## API Endpoints Summary

| Module | Base Path | Key Endpoints |
|--------|-----------|---------------|
| Sales | `/api/sales` | search, create, update, detail, delete, generate-pdf, export-excel |
| Purchases | `/api/purchases` | searchPurchase, create, detail, delete, update-qc-pass, generate-pdf, export-excel |
| Purchase Orders | `/api/purchase-orders` | search, create, update, detail, delete, convert-to-purchase, create-from-quotation |
| Purchase Challans | `/api/purchase-challans` | search, create, update, detail, delete, convert-to-purchase, update-qc-pass |
| Sales Returns | `/api/sale-returns` | create, update, detail, search, delete, generate-pdf |
| Purchase Returns | `/api/purchase-returns` | create, create-standalone, detail, searchPurchaseReturn, delete, generate-pdf |
| Quotations | `/api/quotations` | search, create, update, detail, delete, generate-pdf, generate-dispatch-slip, update-status |
| Products | `/api/products` | search, last-6-months, create, update, detail, delete, refresh |
| Customers | `/api/customers` | search, create, update, detail, delete, refresh |
| Product Batch Stock | `/api/product-batch-stock` | available-batch-names/{productId} |
| Auth | `/api/auth` | login |

## Error Handling

- Business errors: `{ success: false, message: "..." }` → shown via `SnackbarService`
- 401 Unauthorized → redirect to login (handled by `AuthInterceptor`)
- Service methods return `Observable<ApiResponse<T>>`
- Components handle errors in subscription error callback

## File Download (PDF / Excel)

- Backend returns blob; frontend creates download URL:
  ```typescript
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  ```

## Encryption (Frontend)

- `EncryptionService` (crypto-js AES-256)
- IDs encrypted in URLs: `router.navigate(['/sale/edit', encryptedId])`
- Decrypted in component: `this.encryptionService.decrypt(encryptedId)`
- `encryptionKey` in `environment.ts` must be 32 chars
- localStorage caches (products, customers) encrypted

## Caching

- `CacheService` for in-memory product/customer caching
- `refreshProducts()`, `refreshCustomers()` force cache invalidation
- Product/customer lists cached after first load
