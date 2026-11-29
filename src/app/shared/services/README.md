# Frontend — Shared Services

## Purpose
Reusable services used across the application.

## Services

| Service | Purpose |
|---------|---------|
| `SnackbarService` | Toast notifications — `success()`, `error()` |
| `EncryptionService` | AES-256 encrypt/decrypt (crypto-js) — for URL params and localStorage |
| `CacheService` | In-memory caching for products/customers |

## EncryptionService Usage
```typescript
// Encrypt ID for URL
const encrypted = this.encryptionService.encrypt(id.toString());
this.router.navigate(['/sale/edit', encrypted]);

// Decrypt ID from URL
const id = this.encryptionService.decrypt(encryptedId);
```

**Important:** `encryptionKey` in `environment.ts` must be exactly 32 characters (AES-256).

## CacheService Usage
```typescript
this.cacheService.refreshProducts();  // Bust product cache
this.cacheService.refreshCustomers(); // Bust customer cache
```

## Related Docs
- [`../README.md`](../README.md) — Shared layer overview
- [`../../BRIDGE_CONTRACT.md`](../../BRIDGE_CONTRACT.md) — Encryption details
