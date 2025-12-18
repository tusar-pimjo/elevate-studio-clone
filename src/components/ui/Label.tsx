import { type ComponentProps } from "react";
import { cn } from "../../lib/utils";

interface LabelProps extends ComponentProps<"label"> {
  required?: boolean;
}

export default function Label({
  className,
  children,
  required,
  ...props
}: LabelProps) {
  return (
    <label
      className={cn(
        "text-sm font-medium tracking-[0.28px] text-text-secondary",
        required && "after:ml-1 after:text-red-500 after:content-['*']",
        className,
      )}
      {...props}
    >
      {children}
    </label>
  );
}
