import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import Badge from "../ui/Badge";
import { services } from "./data";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-[1440px] overflow-hidden px-4 pb-10 pt-[128px] md:pb-14 lg:pb-20 xl:px-[112px] md:pt-[170px]">
      <div className="space-y-4 text-center">
        <Badge className="">
          <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />
          Services
        </Badge>
        <h1 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-primary sm:px-0 lg:max-w-[558px] lg:text-display-lg">
          What We Do
        </h1>
        <p className="mx-auto w-4/5 px-2 text-md tracking-[0.16px] text-text-secondary md:w-[448px] lg:max-w-[448px] lg:px-0">
          A complete set of design and development services to bring your ideas
          to life.
        </p>
      </div>

      <ul className="relative mt-10 grid w-full grid-cols-1 gap-3 md:mt-16 md:grid-cols-2 xl:gap-4">
        {services.map((service, index) => (
          <li key={index} className="">
            <ServiceCard {...service} />
          </li>
        ))}
      </ul>
    </section>
  );
}

interface ServiceCardProps {
  title: string;
  description: string;
  tags: string[];
  icon: React.ElementType;
  className?: string;
}

export function ServiceCard({
  title,
  description,
  tags,
  icon: Icon,
  className,
}: ServiceCardProps & ComponentProps<"article">) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col items-start justify-center rounded-2xl bg-white p-7",
        className,
      )}
    >
      <Icon className="size-12 text-white" />

      <div>
        <h2 className="mt-10 text-xl font-medium text-text-primary">{title}</h2>
        <p className="mt-2 text-sm tracking-[0.28px] text-text-secondary">
          {description}
        </p>
      </div>

      <ul className="mt-[60px] flex list-none flex-wrap items-center gap-4">
        {tags.map((tag, index) => (
          <li
            key={index}
            className="rounded-md bg-gray-50 p-2.5 text-xs font-medium tracking-[0.28px] text-text-secondary md:text-sm"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
