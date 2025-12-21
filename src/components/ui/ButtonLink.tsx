import { type ComponentProps } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

interface Props {
  variant?: "default" | "secondary";
}

export default function ButtonLink({
  children,
  className,
  variant = "default",
  ...props
}: Props & ComponentProps<typeof Link>) {
  const baseStyle =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-md font-medium tracking-[0.16px] cursor-pointer duration-100 focus-visible:outline-0";

  const variantStyle =
    variant === "secondary"
      ? "border border-border-tertiary bg-white text-text-primary ring-transparent hover:bg-gray-200 focus-visible:ring-4 focus-visible:ring-[#f2f4f7]"
      : "bg-primary-base text-text-white hover:bg-[#8774ff] focus-visible:bg-[#8774ff] focus-visible:ring-4 focus-visible:ring-[rgba(125,_82,_244,_0.12)]";

  return (
    <Link className={cn(baseStyle, variantStyle, className)} {...props}>
      {children}
    </Link>
  );
}
