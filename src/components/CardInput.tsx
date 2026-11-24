import React, { forwardRef, useState } from "react";
import { PersianMaskedInput } from "./PersianMaskedInput";
import { MaskedInputProps, BankCardDetection } from "../types";
import { detectBankCard } from "../utils/formatters";

export interface CardInputProps extends Omit<MaskedInputProps, "maskType"> {
  showBankBadge?: boolean;
}

export const CardInput = forwardRef<HTMLInputElement, CardInputProps>(
  ({ showBankBadge = true, onValueChange, placeholder = "xxxx-xxxx-xxxx-xxxx", ...props }, ref) => {
    const [detectedBank, setDetectedBank] = useState<BankCardDetection | null>(null);

    const handleValueChange = (raw: string, formatted: string, numeric: number) => {
      if (showBankBadge) {
        setDetectedBank(detectBankCard(raw));
      }
      if (onValueChange) {
        onValueChange(raw, formatted, numeric);
      }
    };

    return (
      <div className="flex flex-col gap-1 w-full">
        <PersianMaskedInput
          ref={ref}
          maskType="card"
          dir="ltr"
          placeholder={placeholder}
          onValueChange={handleValueChange}
          {...props}
        />
        {showBankBadge && detectedBank && (
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 text-end">
            {detectedBank.name}
          </span>
        )}
      </div>
    );
  }
);

CardInput.displayName = "CardInput";
