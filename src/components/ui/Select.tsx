import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export function Select({
  className,
  children,
  ...props
}: ComponentProps<"select">) {
  return (
    <div className="relative w-full">
      <select
        className={cn(
          `text-heading rounded-base focus:border-brand placeholder:text-body group block w-full appearance-none rounded-full border border-border-tertiary bg-background-primary px-5 py-3 text-sm tracking-[0.28px] text-text-tertiary shadow-xs outline-none transition-colors duration-200 focus-visible:border-primary-base focus-visible:text-text-secondary focus-visible:shadow-[0_0_0_4px_rgba(114,_92,_255,_0.20)]`,
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-[#525866]" />
    </div>
  );
}

export function Option({
  className,
  children,
  ...props
}: ComponentProps<"option">) {
  return (
    <option className={cn(className)} {...props}>
      {children}
    </option>
  );
}
