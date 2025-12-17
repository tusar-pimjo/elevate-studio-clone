import { type ComponentProps } from "react";
import { cn } from "../../lib/utils";
import Badge from "../ui/Badge";
import { projects } from "./data";

export default function ProjectsSection() {
  return (
    <section className="mx-auto max-w-[1440px] overflow-hidden px-4 pb-10 pt-10 md:py-14 lg:pb-28 lg:pt-20 xl:px-[112px]">
      <div className="space-y-4 text-center">
        <Badge className="">
          <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />
          Projects
        </Badge>
        <h2 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-primary sm:px-0 lg:max-w-[558px] lg:text-display-lg">
          Our Recent work
        </h2>
        <p className="mx-auto w-4/5 px-2 text-md tracking-[0.16px] text-text-secondary md:w-[448px] lg:max-w-[448px] lg:px-0">
          A collection of recent projects we crafted for brands across different
          industries.
        </p>
      </div>

      <ul className="relative mt-10 grid w-full grid-cols-2 gap-3 md:mt-16 xl:gap-4">
        {projects.map((project, index) => (
          <li key={index} className="col-span-2 md:col-span-1">
            <BenefitCard {...project} />
          </li>
        ))}
      </ul>
    </section>
  );
}

interface FeatureCardProps {
  title: string;
  category: string;
  time: number;
  image: string;
  className?: string;
}

export function BenefitCard({
  title,
  category,
  time,
  image,
  className,
}: FeatureCardProps & ComponentProps<"article">) {
  return (
    <article
      className={cn(
        "h-full space-y-2.5 rounded-[20px] bg-white p-[10px]",
        className,
      )}
    >
      <div className="flex items-center justify-between rounded-xl bg-gray-50 px-6 py-5">
        <div className="flex items-center gap-4">
          <h4 className="text-md font-medium tracking-[0.16px] text-text-primary">
            {title}
          </h4>

          <span className="text-xs tracking-[0.24px] text-text-tertiary">
            /{time}
          </span>
        </div>

        <p className="mt-2 text-sm tracking-[0.28px] text-text-secondary">
          {category}
        </p>
      </div>

      <img src={image} alt={title} className="rounded-[14px]" />
    </article>
  );
}
