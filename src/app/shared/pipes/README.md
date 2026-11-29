# Frontend — Shared Pipes

## Purpose
Custom Angular pipes for data transformation in templates.

## Pipes

| Pipe | Purpose | Example |
|------|---------|---------|
| `indian-number` | Indian number formatting (lakh/crore) | `11012300.25 → 1,10,12,300.25` |
| `transaction-label` | Transaction type labels | Converts codes to display text |
| `serial-number` | Serial number for table rows | `1, 2, 3...` |

## Critical Rule
**Do NOT use Angular's built-in `number` pipe for amounts** — always use `indian-number` pipe for Indian-style grouping.

```html
<td>{{ amount | indianNumber }}</td>
```

## Related Docs
- [`../README.md`](../README.md) — Shared layer overview
- [`../../design.md`](../../design.md) — Number formatting conventions
