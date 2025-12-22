import type { ComponentProps } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
import Badge from "../ui/Badge";
import ButtonLink from "../ui/ButtonLink";
import { projects } from "./data";

export interface Project {
  id: string;
  title: string;
  category: string;
  time: number;
  image: string;
}

export default function Projects() {
  return (
    <section className="mx-auto max-w-[1440px] overflow-hidden px-4 py-10 md:py-14 lg:pb-[112px] lg:pt-20 xl:px-[112px]">
      <div className="flex items-end justify-between">
        <div className="max-w-[483px] space-y-4 text-start">
          <Badge>
            <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />{" "}
            Projects
          </Badge>
          <h2 className="text-display-sm font-medium -tracking-[0.96px] text-text-primary md:text-display-lg">
            Next Projects
          </h2>
        </div>

        <ButtonLink to="/projects" className="text-sm">
          View all projects
        </ButtonLink>
      </div>

      <ul className="mt-8 grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:mt-16 lg:gap-7">
        {projects.map((project) => (
          <li key={project.id}>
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
      className={cn(
        "h-full space-y-2.5 rounded-[20px] bg-white p-[10px]",
        className,
      )}
    >
      <div className="flex items-center justify-between rounded-xl bg-gray-50 px-6 py-5">
        <div className="flex items-center gap-4">
          <Link
            to="/projects/project-details"
            className="text-md font-medium tracking-[0.16px] text-text-primary"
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

      <img src={image} alt={title} className="rounded-[14px]" />
    </article>
  );
}
