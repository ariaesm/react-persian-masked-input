import React, { useState, useEffect, useRef, forwardRef, useImperativeHandle } from "react";
import { MaskedInputProps } from "../types";
import {
  toEnglishDigits,
  toPersianDigits,
  formatCurrencyString,
  formatCardString,
  formatNationalIdString,
  formatMobileString,
} from "../utils/formatters";

export const PersianMaskedInput = forwardRef<HTMLInputElement, MaskedInputProps>(
  (
    {
      value = "",
      maskType = "currency",
      persianDigits = false,
      unit,
      allowNegative = false,
      onValueChange,
      className = "",
      dir,
      placeholder,
      ...restProps
    },
    ref
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const formatValue = (val: string | number): { raw: string; formatted: string; numeric: number } => {
      const rawDigits = toEnglishDigits(String(val ?? ""));
      let formatted = "";

      switch (maskType) {
        case "currency":
          formatted = formatCurrencyString(rawDigits, allowNegative);
          break;
        case "card":
          formatted = formatCardString(rawDigits);
          break;
        case "national-id":
          formatted = formatNationalIdString(rawDigits);
          break;
        case "mobile":
          formatted = formatMobileString(rawDigits);
          break;
        default:
          formatted = rawDigits;
      }

      const displayFormatted = persianDigits ? toPersianDigits(formatted) : formatted;
      const cleanRaw = rawDigits.replace(/[^\d-]/g, "");
      const numeric = cleanRaw ? Number(cleanRaw) : 0;

      return { raw: cleanRaw, formatted: displayFormatted, numeric };
    };

    const initial = formatValue(value);
    const [displayVal, setDisplayVal] = useState<string>(initial.formatted);

    useEffect(() => {
      const current = formatValue(value);
      setDisplayVal(current.formatted);
    }, [value, maskType, persianDigits]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const input = e.target;
      const rawInput = input.value;
      const cursorPosition = input.selectionStart ?? rawInput.length;

      const { raw, formatted, numeric } = formatValue(rawInput);
      setDisplayVal(formatted);

      if (onValueChange) {
        onValueChange(raw, formatted, numeric);
      }

      // Restore caret position seamlessly
      requestAnimationFrame(() => {
        if (inputRef.current) {
          const diff = formatted.length - rawInput.length;
          const newPos = Math.max(0, cursorPosition + diff);
          inputRef.current.setSelectionRange(newPos, newPos);
        }
      });
    };

    const defaultDir = dir || (maskType === "currency" ? "rtl" : "ltr");

    return (
      <div className="relative inline-flex items-center w-full">
        <input
          ref={inputRef}
          type="text"
          dir={defaultDir}
          inputMode={maskType === "currency" || maskType === "card" || maskType === "mobile" ? "numeric" : "text"}
          value={displayVal}
          onChange={handleChange}
          placeholder={placeholder}
          className={`w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
            unit ? "pe-16" : ""
          } ${className}`}
          {...restProps}
        />
        {unit && (
          <span className="absolute end-3 text-xs font-medium text-slate-500 dark:text-slate-400 pointer-events-none select-none">
            {unit}
          </span>
        )}
      </div>
    );
  }
);

PersianMaskedInput.displayName = "PersianMaskedInput";
