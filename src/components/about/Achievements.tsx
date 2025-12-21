import type { ComponentType } from "react";
import Badge from "../ui/Badge";
import { awards } from "./data";

export default function Achievements() {
  return (
    <section
      className={
        "mx-auto bg-gray-950 px-4 py-10 text-white md:py-14 lg:py-20 xl:px-[112px]"
      }
    >
      <div className="space-y-4 text-center">
        <Badge className="bg-gray-800 text-white">
          <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />{" "}
          Achievements
        </Badge>
        <h2 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-white sm:px-0 lg:max-w-[558px] lg:text-display-lg">
          Awards & Recognitions
        </h2>
        <p className="mx-auto w-4/5 px-2 text-md tracking-[0.16px] text-text-disabled md:w-[448px] lg:max-w-[468px] lg:px-0">
          Celebrating the milestones that showcase our creativity, innovation,
          and impact.
        </p>
      </div>

      <ul
        className="mx-auto mt-16 space-y-3 xl:max-w-[1440px] xl:px-[140px]"
        aria-label="Awards and recognitions"
      >
        {awards.map((award) => (
          <AchievementItem key={award.id} {...award} />
        ))}
      </ul>
    </section>
  );
}

function AchievementItem({
  title,
  organization,
  year,
  icon,
}: {
  title: string;
  organization: string;
  year: number;
  icon: ComponentType<React.SVGProps<SVGSVGElement>>;
}) {
  const IconComponent = icon;

  return (
    <article
      className="w-full rounded-xl bg-gray-800 p-4 text-text-white outline-none transition-all duration-300 focus-within:ring-2 focus-within:ring-primary-base focus-within:ring-offset-2 focus-within:ring-offset-gray-950 hover:-translate-y-0.5 hover:border-gray-600/50 hover:bg-gray-800/60 hover:shadow-lg hover:shadow-gray-900/50 md:rounded-[17px] md:px-8 md:py-6"
      tabIndex={0}
      aria-label={`${title} from ${organization} in ${year}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex w-[250px] items-center gap-3">
          <IconComponent className="size-6" />

          <h3 className="truncate text-base tracking-[0.16px]">{title}</h3>
        </div>

        <p className="hidden w-[250px] truncate text-center text-md tracking-[0.16px] md:block">
          {organization}
        </p>

        <time
          className="w-[180px] text-right text-md tracking-[0.16px]"
          dateTime={`${year}`}
        >
          {year}
        </time>
      </div>
    </article>
  );
}
