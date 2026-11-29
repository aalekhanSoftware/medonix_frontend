# Frontend — Interceptors

## Purpose
HTTP interceptors for auth headers and error handling.

## Interceptors (2 files)

| Interceptor | Purpose |
|-------------|---------|
| `AuthInterceptor` | Adds `Authorization: Bearer <token>` to all requests; redirects to login on 401 |
| `ErrorInterceptor` | Global HTTP error handling |

## AuthInterceptor Flow
1. Gets JWT from `localStorage` (`auth_token`)
2. Adds `Authorization: Bearer <token>` header to outgoing requests
3. On 401 response → redirect to login page

## Related Docs
- [`../../ARCHITECTURE.md`](../../ARCHITECTURE.md) — Auth conventions
- [`../../BRIDGE_CONTRACT.md`](../../BRIDGE_CONTRACT.md) — Auth headers
