import type { ComponentProps } from "react";

export default function Quote({ ...props }: ComponentProps<"svg">) {
  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 14 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M0 0H6L4.72727 16H1.27273L0 0Z" fill="currentColor" />
      <path d="M8 0H14L12.7273 16H9.27273L8 0Z" fill="currentColor" />
    </svg>
  );
}
