import { Check } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export default function Checkbox({
  className,
  ...props
}: ComponentProps<"input">) {
  return (
    <div className="relative size-5">
      <input
        type="checkbox"
        required
        className={cn(
          "peer relative size-5 shrink-0 cursor-pointer appearance-none rounded-md border border-border-tertiary outline-none after:absolute after:inset-0 after:rounded-md after:bg-background-primary checked:border-transparent checked:after:bg-primary-base indeterminate:border-text-secondary focus-visible:border focus-visible:border-primary-base focus-visible:bg-primary-base focus-visible:shadow-[0_0_0_4px_rgba(104,_205,_255,_0.20)] focus-visible:outline-none",
          className,
        )}
        {...props}
      />
      <span className="pointer-events-none absolute inset-0 hidden size-5 items-center justify-center leading-none peer-checked:flex">
        <Check className="size-4 text-white" />
      </span>
    </div>
  );
}
