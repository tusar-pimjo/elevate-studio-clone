import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export default function Textarea({
  className,
  ...props
}: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-[151px] w-full rounded-2xl border border-border-tertiary bg-background-primary px-5 py-3 text-sm tracking-[0.28px] text-text-tertiary shadow-xs outline-none transition-colors duration-200 focus-visible:border-primary-base focus-visible:text-text-secondary focus-visible:shadow-[0_0_0_4px_rgba(114,_92,_255,_0.20)]",
        className,
      )}
      {...props}
    />
  );
}
