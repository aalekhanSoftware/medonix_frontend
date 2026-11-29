# Frontend — Utils

## Purpose
Utility functions for calculations and formatting.

## Files

| File | Purpose |
|------|---------|
| `gst.utils.ts` | GST calculations — `calculateGstTaxes(taxAmount, customerGst)`, `getCustomerGst()` |
| `product-barcode-scan.util.ts` | Product barcode scanning utility |

## GST Calculation Convention
```typescript
// Calculate tax split based on customer GST type
const { cgst, sgst, igst } = calculateGstTaxes(taxAmount, customerGst);

// Intra-state: CGST + SGST
// Inter-state: IGST only
```

## Money Math Convention
```typescript
// Match backend HALF_UP rounding
const discount = Number((base * (pct / 100)).toFixed(2));
```

## Related Docs
- [`../../design.md`](../../design.md) — GST & calculation design
- [`../../BRIDGE_CONTRACT.md`](../../BRIDGE_CONTRACT.md) — Date & number formats
