import { cx } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

export function cn(...classes: Parameters<typeof cx>) {
  return twMerge(cx(...classes));
}
