import React from "react";

export type MaskType = "currency" | "card" | "national-id" | "mobile" | "custom";

export interface MaskedInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  value?: string | number;
  maskType?: MaskType;
  persianDigits?: boolean;
  unit?: string;
  allowNegative?: boolean;
  onValueChange?: (rawValue: string, formattedValue: string, numericValue: number) => void;
  className?: string;
}

export interface BankCardDetection {
  name: string;
  code: string;
}
