# Frontend — Guards

## Purpose
Route guards for authentication and role-based access control.

## Guards (3 files)

| Guard | Purpose |
|-------|---------|
| `AuthGuard` | Allows access only if authenticated (JWT valid) |
| `GuestGuard` | Allows access only if NOT authenticated (login/register pages) |
| `RoleGuard` | Allows access only if user has required role |

## Usage in Routes
```typescript
{
  path: 'sale',
  loadChildren: () => import('./all-sale/sale.module').then(m => m.SaleModule),
  canActivate: [AuthGuard, RoleGuard],
  data: { roles: ['ADMIN', 'STAFF_ADMIN', 'DEALER'] }
}
```

## Roles
- `ADMIN` — Full access
- `STAFF_ADMIN` — Staff admin access
- `DEALER` — Limited to own customer data
- `SALES_AND_MARKETING` — Sales module
- `DISPATCH` — Dispatch module
- `REPORTER` — Reporting module

## Related Docs
- [`../../ARCHITECTURE.md`](../../ARCHITECTURE.md) — Auth/roles conventions
- [`../../server.md`](../../server.md) — Backend roles
