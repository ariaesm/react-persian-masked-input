# react-persian-masked-input

Accessible, zero-dependency masked input components for **React 19**, **Next.js 15**, and **Tailwind CSS**.

Developed by **[Aria Esmaeilzadeh](https://github.com/ariaesm)**.

---

## Highlights

- **Currency Inputs:** Real-time thousands separator (`1,250,000`), unit suffixes (`تومان` / `ریال`), and Persian numerals.
- **Card Numbers:** 16-digit bank card grouping (`6037 9918 1234 5678`) with automatic issuing bank detection.
- **National ID & Mobile:** Auto-formatted `xxx-xxxxxx-x` and `0912 345 6789`.
- **Caret Preservation:** Intelligently preserves cursor position when editing inside formatted numbers.
- **Accessible & Lightweight:** Zero runtime dependencies, full TypeScript definitions, ESM & CJS dual support.

---

## Installation

```bash
npm install react-persian-masked-input
# or
bun add react-persian-masked-input
```

---

## Quick Example

### 1. Currency / Toman Input

```tsx
import { CurrencyInput } from "react-persian-masked-input";

export default function CheckoutForm() {
  return (
    <CurrencyInput
      unit="تومان"
      persianDigits={true}
      placeholder="مبلغ دلخواه را وارد کنید..."
      onValueChange={(raw, formatted, numeric) => {
        console.log("Raw:", raw);           // "1250000"
        console.log("Formatted:", formatted); // "۱,۲۵۰,۰۰۰"
        console.log("Numeric:", numeric);   // 1250000
      }}
    />
  );
}
```

### 2. Bank Card Input with Live Bank Detection

```tsx
import { CardInput } from "react-persian-masked-input";

export default function PaymentForm() {
  return (
    <CardInput
      showBankBadge={true}
      onValueChange={(raw, formatted) => {
        console.log(raw, formatted);
      }}
    />
  );
}
```

---

## Testing | p1

```bash
bun test
```

---

## License

MIT © [Aria Esmaeilzadeh](https://github.com/ariaesm)
