# Medonix Frontend — Project Structure

## Repository Root

```
medonix_frontend/
├── .angular/
├── .git/
├── .opencode/
├── docs/                   # Build output (ng build → docs/)
├── node_modules/
├── postman/                # Postman collections
├── src/
│   ├── app/
│   │   ├── app-routing.module.ts     # Root routes, lazy loading, guards
│   │   ├── app.module.ts             # Root module
│   │   ├── app.component.ts          # Root component
│   │   ├── components/               # Feature modules
│   │   │   ├── all-sale/             → SaleModule
│   │   │   ├── all-purchase/         → PurchaseModule, Challan, PO
│   │   │   ├── all-quotation/        → QuotationModule
│   │   │   └── shared/               → Shared components (header, etc.)
│   │   ├── services/                 → HTTP API services
│   │   ├── models/                   → TypeScript interfaces (DTOs)
│   │   ├── guards/                   → AuthGuard, RoleGuard, GuestGuard
│   │   ├── interceptors/             → JWT/auth interceptors
│   │   └── shared/                   → Reusable components/pipes/services
│   │       ├── components/           → loader, pagination, searchable-select, ...
│   │       ├── pipes/                → indian-number, transaction-label, serial-number
│   │       └── services/             → snackbar, encryption, date-utils, cache
│   ├── assets/
│   ├── environments/
│   │   ├── environment.ts            → apiUrl, encryptionKey
│   │   └── environment.prod.ts
│   ├── index.html
│   ├── main.ts
│   ├── main.server.ts
│   ├── styles.scss
│   ├── global_styles.css
│   ├── _variables.scss
│   └── CNAME
├── angular.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── server.ts
├── server.md
├── agent.md
├── .gitignore
├── README.md
├── INDEX.md
├── ARCHITECTURE.md
├── PROJECT_STRUCTURE.md
├── DEVELOPMENT.md
├── BUILD_EXE.md
├── BRIDGE_CONTRACT.md
├── design.md
└── terminology.md
```

## Key Files

| File | Purpose |
|------|---------|
| `src/app/app-routing.module.ts` | Root routes, lazy loading config |
| `src/app/shared/services/encryption.service.ts` | ID encryption (AES) |
| `src/app/shared/services/snackbar.service.ts` | Toast notifications |
| `src/app/utils/gst.utils.ts` | GST calculations |
| `src/app/environments/environment.ts` | API URL, encryption key |
| `src/app/components/all-purchase/add-purchase/add-purchase.component.ts` | Reference create/edit component |

## Key Services

| Service | Purpose |
|---------|---------|
| `sale.service.ts` | Sale CRUD, search, PDF, Excel |
| `purchase.service.ts` | Purchase CRUD, search, PDF, Excel |
| `quotation.service.ts` | Quotation CRUD, dispatch slip |
| `purchase-order.service.ts` | PO CRUD, convert to purchase |
| `auth.service.ts` | Login, token, role checks |
| `encryption.service.ts` | AES encrypt/decrypt |
| `snackbar.service.ts` | User notifications |
| `cache.service.ts` | In-memory product/customer caching |
