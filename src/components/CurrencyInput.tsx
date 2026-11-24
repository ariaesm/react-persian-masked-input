import React, { forwardRef } from "react";
import { PersianMaskedInput } from "./PersianMaskedInput";
import { MaskedInputProps } from "../types";

export interface CurrencyInputProps extends Omit<MaskedInputProps, "maskType"> {
  unit?: string;
}

export const CurrencyInput = forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ unit = "تومان", placeholder = "مبلغ به تومان...", ...props }, ref) => {
    return (
      <PersianMaskedInput
        ref={ref}
        maskType="currency"
        unit={unit}
        placeholder={placeholder}
        {...props}
      />
    );
  }
);

CurrencyInput.displayName = "CurrencyInput";
