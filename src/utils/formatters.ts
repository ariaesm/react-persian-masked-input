import { BankCardDetection } from "../types";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
const ARABIC_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

export function toEnglishDigits(str: string): string {
  if (!str) return "";
  let res = String(str);
  for (let i = 0; i < 10; i++) {
    res = res.replace(new RegExp(PERSIAN_DIGITS[i], "g"), String(i));
    res = res.replace(new RegExp(ARABIC_DIGITS[i], "g"), String(i));
  }
  return res;
}

export function toPersianDigits(str: string): string {
  if (!str) return "";
  let res = String(str);
  for (let i = 0; i < 10; i++) {
    res = res.replace(new RegExp(String(i), "g"), PERSIAN_DIGITS[i]);
  }
  return res;
}

export function formatCurrencyString(raw: string, allowNegative: boolean = false): string {
  const clean = toEnglishDigits(raw);
  const isNegative = allowNegative && clean.startsWith("-");
  const digitsOnly = clean.replace(/\D/g, "");
  if (!digitsOnly) return isNegative ? "-" : "";

  const formatted = digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return isNegative ? `-${formatted}` : formatted;
}

export function formatCardString(raw: string): string {
  const digits = toEnglishDigits(raw).replace(/\D/g, "").slice(0, 16);
  if (!digits) return "";
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

export function formatNationalIdString(raw: string): string {
  const digits = toEnglishDigits(raw).replace(/\D/g, "").slice(0, 10);
  if (!digits) return "";
  if (digits.length <= 3) return digits;
  if (digits.length <= 9) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 9)}-${digits.slice(9)}`;
}

export function formatMobileString(raw: string): string {
  const digits = toEnglishDigits(raw).replace(/\D/g, "").slice(0, 11);
  if (!digits) return "";
  if (digits.length <= 4) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
  return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
}

const BANK_PREFIXES: Record<string, string> = {
  "603799": "بانک ملی ایران",
  "589210": "بانک سپه",
  "627648": "بانک توسعه صادرات",
  "627961": "بانک صنعت و معدن",
  "603770": "بانک کشاورزی",
  "628023": "بانک مسکن",
  "627760": "پست بانک ایران",
  "502908": "بانک توسعه تعاون",
  "627412": "بانک اقتصاد نوین",
  "622106": "بانک پارسیان",
  "502229": "بانک پاسارگاد",
  "627488": "بانک کارآفرین",
  "621986": "بانک سامان",
  "639346": "بانک سینا",
  "639607": "بانک سرمایه",
  "636214": "بانک آینده",
  "505785": "بانک ایران زمین",
  "505416": "بانک گردشگری",
  "603769": "بانک صادرات ایران",
  "610433": "بانک ملت",
  "627353": "بانک تجارت",
  "589463": "بانک رفاه کارگران",
  "606373": "بانک قرض‌الحسنه مهر ایران",
  "504172": "بانک قرض‌الحسنه رسالت",
};

export function detectBankCard(raw: string): BankCardDetection | null {
  const digits = toEnglishDigits(raw).replace(/\D/g, "");
  if (digits.length < 6) return null;
  const bin = digits.slice(0, 6);
  const name = BANK_PREFIXES[bin];
  if (!name) return null;
  return { name, code: bin };
}
