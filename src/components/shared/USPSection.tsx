import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import Badge from "../ui/Badge";

interface USP {
  title: string;
  description: string;
  icon: React.ElementType;
}

export default function USPSection({
  usp,
  ...props
}: {
  usp: USP[];
} & ComponentProps<"section">) {
  return (
    <section className="bg-white" {...props}>
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:py-28 lg:py-[112px] xl:px-[112px]">
        <div className="space-y-4 text-center">
          <Badge className="">
            <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />
            Why Us
          </Badge>
          <h2 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-primary sm:px-0 lg:max-w-[558px] lg:text-display-lg">
            Why Choose Us
          </h2>
          <p className="mx-auto w-4/5 px-2 text-md tracking-[0.16px] text-text-secondary md:w-[448px] lg:max-w-[448px] lg:px-0">
            We blend strategy, creativity, and technology to create digital
            experiences that help brands grow faster.
          </p>
        </div>
        <ul className="relative mt-10 grid w-full grid-cols-1 gap-3 md:mt-16 md:grid-cols-2 lg:grid-cols-3 xl:gap-4">
          {usp.map((uspItem, index) => (
            <li key={index}>
              <USPCard {...uspItem} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface USPCardProps extends USP {
  className?: string;
}

export function USPCard({
  title,
  description,
  icon: Icon,
  className,
}: USPCardProps & ComponentProps<"article">) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col items-center justify-center rounded-2xl p-7 text-center",
        className,
      )}
    >
      <span className="rounded-2xl bg-[linear-gradient(180deg,_#725CFF_0%,_#FFF_100%)] p-2.5">
        <Icon className="size-7 text-white" />
      </span>

      <h4 className="mt-[38px] text-lg font-semibold text-text-primary">
        {title}
      </h4>
      <p className="mt-2 text-sm tracking-[0.28px] text-text-secondary">
        {description}
      </p>
    </article>
  );
}
