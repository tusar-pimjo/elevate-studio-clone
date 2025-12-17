import { type ComponentProps } from "react";
import { cn } from "../../lib/utils";

interface BadgeProps extends ComponentProps<"span"> {
  variant?: "primary";
}

export default function Badge({
  variant = "primary",
  className,
  children,
  ...props
}: BadgeProps) {
  const baseClass =
    "inline-flex items-center justify-center gap-2 rounded-full py-1 pl-2.5 pr-3.5 text-sm tracking-[0.16px] md:text-md";

  const variantClass =
    variant === "primary"
      ? "bg-[rgba(242,240,255,0.71)] text-text-primary"
      : "";

  return (
    <span {...props} className={cn(baseClass, variantClass, className)}>
      {children}
    </span>
  );
}
