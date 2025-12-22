import { ArrowUpRight } from "lucide-react";
import { type ComponentProps } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
import Badge from "../ui/Badge";
import ButtonLink from "../ui/ButtonLink";

export interface Project {
  title: string;
  category: string;
  time: number;
  image: string;
}

interface ProjectsSectionProps {
  projects: Project[];
  className?: string;
}

export default function ProjectsSection({
  projects,
  className,
}: ProjectsSectionProps) {
  return (
    <section
      className={cn(
        "mx-auto max-w-[1440px] overflow-hidden px-4 pb-10 pt-10 md:py-14 lg:pb-28 lg:pt-20 xl:px-[112px]",
        className,
      )}
    >
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row md:items-end">
        <div className="space-y-4 text-center md:text-left">
          <Badge className="">
            <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />
            Projects
          </Badge>
          <h2 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-primary sm:px-0 lg:max-w-[558px] lg:text-display-lg">
            Our Recent work
          </h2>
          <p className="mx-auto w-4/5 px-2 text-md tracking-[0.16px] text-text-secondary md:w-[448px] lg:max-w-[448px] lg:px-0">
            A collection of recent projects we crafted for brands across
            different industries.
          </p>
        </div>

        <ButtonLink to={"/projects"} className="w-full md:w-fit max-sm:text-xs">
          View all Project <ArrowUpRight className="size-4 md:size-5" />
        </ButtonLink>
      </div>

      <ul className="relative mt-10 grid w-full grid-cols-2 gap-3 md:mt-16 xl:gap-4">
        {projects.map((project, index) => (
          <li key={index} className="col-span-2 md:col-span-1">
            <ProjectCard {...project} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export interface ProjectCardProps extends Project {
  className?: string;
}

export function ProjectCard({
  title,
  category,
  time,
  image,
  className,
}: ProjectCardProps & ComponentProps<"article">) {
  return (
    <article
      className={cn("group h-full rounded-[20px] bg-white p-[10px]", className)}
    >
      <div className="flex items-center justify-between rounded-xl bg-gray-50 px-6 py-5">
        <div className="flex items-center gap-4">
          <Link
            to="/projects/project-details"
            className="w-fit text-md font-medium tracking-[0.16px] text-text-primary max-sm:max-w-[135px]"
          >
            {title}
          </Link>

          <span className="text-xs tracking-[0.24px] text-text-tertiary">
            /{time}
          </span>
        </div>

        <p className="mt-2 text-sm tracking-[0.28px] text-text-secondary">
          {category}
        </p>
      </div>

      <Link
        to="/projects/project-details"
        className="mt-2.5 block overflow-hidden rounded-[14px]"
      >
        <img
          src={image}
          alt={title}
          className="duration-300 group-hover:scale-105"
        />
      </Link>
    </article>
  );
}
