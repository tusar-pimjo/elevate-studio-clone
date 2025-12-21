import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
import Badge from "../ui/Badge";
import { services } from "./data";

export default function ServicesSection() {
  return (
    <section className="mx-auto max-w-[1440px] overflow-hidden px-4 pb-10 pt-20 md:pb-14 md:pt-28 lg:pb-20 lg:pt-[112px] xl:px-[112px]">
      <div className="space-y-4 text-center">
        <Badge className="">
          <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />
          Services
        </Badge>
        <h2 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-primary sm:px-0 lg:max-w-[558px] lg:text-display-lg">
          What We Do
        </h2>
        <p className="mx-auto w-4/5 px-2 text-md tracking-[0.16px] text-text-secondary md:w-[448px] lg:max-w-[448px] lg:px-0">
          A complete set of design and development services to bring your ideas
          to life.
        </p>
      </div>

      <ul className="relative mt-10 grid w-full grid-cols-4 gap-3 md:mt-16 xl:gap-4">
        {services.map((service, index) => (
          <li key={index} className="col-span-4 sm:col-span-2 lg:col-span-1">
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
  icon: React.ElementType;
  className?: string;
}

export function ServiceCard({
  title,
  description,
  icon: Icon,
  className,
}: ServiceCardProps & ComponentProps<"article">) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col items-start justify-center rounded-2xl border-2 border-transparent bg-white p-7 duration-300 hover:border-primary-base",
        className,
      )}
    >
      <Icon className="size-12 text-white" />

      <div>
        <h4 className="mt-12 text-lg font-semibold text-text-primary">
          {title}
        </h4>
        <p className="mt-2 text-sm tracking-[0.28px] text-text-secondary">
          {description}
        </p>
      </div>

      <Link
        to="/services"
        className="mt-6 flex items-center gap-2 font-medium text-text-primary duration-300 hover:text-primary-base"
      >
        Explore Now <ArrowRight />
      </Link>
    </article>
  );
}
