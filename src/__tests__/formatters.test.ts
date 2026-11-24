import { describe, it, expect } from "vitest";
import {
  formatCurrencyString,
  formatCardString,
  formatNationalIdString,
  formatMobileString,
  detectBankCard,
  toEnglishDigits,
  toPersianDigits,
} from "../utils/formatters";

describe("Formatters & Mask Logic", () => {
  it("formats currency with commas", () => {
    expect(formatCurrencyString("1000")).toBe("1,000");
    expect(formatCurrencyString("12500000")).toBe("12,500,000");
    expect(formatCurrencyString("۱۲۵۰۰")).toBe("12,500");
    expect(formatCurrencyString("-5000", true)).toBe("-5,000");
  });

  it("formats 16-digit card numbers into 4-digit blocks", () => {
    expect(formatCardString("6037991812345678")).toBe("6037 9918 1234 5678");
    expect(formatCardString("6037991812345678999")).toBe("6037 9918 1234 5678"); // clamps to 16
  });

  it("formats national ID with dashes", () => {
    expect(formatNationalIdString("0079043257")).toBe("007-904325-7");
    expect(formatNationalIdString("123456")).toBe("123-456");
  });

  it("formats mobile numbers with spaces", () => {
    expect(formatMobileString("09123456789")).toBe("0912 345 6789");
    expect(formatMobileString("0912345")).toBe("0912 345");
  });

  it("detects bank from 6-digit card prefix", () => {
    const melli = detectBankCard("6037991122334455");
    expect(melli?.name).toBe("بانک ملی ایران");

    const mellat = detectBankCard("6104337788990016");
    expect(mellat?.name).toBe("بانک ملت");

    const saman = detectBankCard("6219861234567890");
    expect(saman?.name).toBe("بانک سامان");
  });

  it("converts Persian digits to English and vice versa", () => {
    expect(toEnglishDigits("۰۱۲۳۴۵۶۷۸۹")).toBe("0123456789");
    expect(toPersianDigits("0123456789")).toBe("۰۱۲۳۴۵۶۷۸۹");
  });
});
