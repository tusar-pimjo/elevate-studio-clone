import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import Badge from "../ui/Badge";
import { process } from "./data";

export default function ProcessSection() {
  return (
    <section className="bg-gray-950 text-text-white">
      <div className="mx-auto max-w-[1440px] overflow-hidden px-4 py-20 md:py-28 lg:py-[112px] xl:px-[112px]">
        <div className="max-w-[483px] space-y-4 text-start">
          <Badge className="bg-gray-800 text-white">
            <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />{" "}
            Process
          </Badge>

          <h2 className="text-display-md font-medium -tracking-[0.96px] md:text-display-lg">
            Our process is simple
          </h2>

          <p className="text-md tracking-[0.16px] text-text-disabled">
            A clear, structured workflow that keeps your project fast,
            efficient, and stress-free.
          </p>
        </div>

        <ul className="relative mt-16 grid w-full grid-cols-4 gap-10 lg:gap-7">
          {process.map((process) => (
            <li
              key={process.id}
              className="col-span-4 sm:col-span-2 lg:col-span-1"
            >
              <ProcessCard {...process} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface ProcessCardProps extends Omit<ComponentProps<"article">, "id"> {
  id: number;
  title: string;
  description: string;
}

export function ProcessCard({
  id,
  title,
  description,
  className,
}: ProcessCardProps) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col items-center justify-center md:items-start",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="flex size-[60px] items-center justify-center rounded-full bg-gray-900"
      >
        <span className="bg-[linear-gradient(180deg,_#FFF_0%,_#181B25_85.58%)] bg-clip-text text-display-md font-medium text-transparent">
          {id}
        </span>
      </div>

      <h3 className="mt-6 text-2xl font-medium text-text-white md:mt-11 md:text-display-sm">
        {title}
      </h3>

      <p className="mt-3 text-center text-sm tracking-[0.28px] text-text-disabled md:text-start">
        {description}
      </p>
    </article>
  );
}
