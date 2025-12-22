import { Instagram, Linkedin, Twitter } from "lucide-react";
import type { ComponentProps } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
import Badge from "../ui/Badge";

interface TeamMember {
  name: string;
  position: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Leo Morphy",
    position: "UI/UX Designer",
    image: "/images/leo-morphy.webp",
  },
  {
    name: "Sara Rose",
    position: "Marketing Strategist",
    image: "/images/sara-rose.webp",
  },
  {
    name: "James Patel",
    position: "Web Developer",
    image: "/images/james-patel.webp",
  },
];

export default function TeamSection() {
  return (
    <section
      className={
        "mx-auto max-w-[1440px] px-4 py-10 md:py-14 lg:py-20 xl:px-[112px]"
      }
    >
      <div className="space-y-4 text-center">
        <Badge className="">
          <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />
          Team
        </Badge>
        <h1 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-primary sm:px-0 lg:max-w-[600px] lg:text-display-lg">
          Meet Our Team
        </h1>
        <p className="mx-auto px-2 text-md tracking-[0.16px] text-text-secondary md:max-w-[448px] lg:max-w-[458px] lg:px-0">
          A passionate team dedicated to crafting exceptional digital
          experiences and driving real results.
        </p>
      </div>

      <ul className="mt-10 grid grid-cols-3 gap-4 lg:gap-6 xl:mt-16">
        {teamMembers.map((user, index) => (
          <li key={index} className="col-span-3 md:col-span-1">
            <MemberCard details={user} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function MemberCard({
  details,
  className,
}: { details: TeamMember } & ComponentProps<"article">) {
  const { name, position, image } = details;

  return (
    <article
      className={cn(
        "group relative flex flex-col items-start justify-center gap-y-2 overflow-hidden md:mx-0 lg:gap-y-5",
        className,
      )}
    >
      <img
        src={`https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e${image}`}
        alt={name}
        className="w-full rounded-2xl object-cover object-center md:rounded-xl lg:h-[410px] lg:rounded-2xl"
      />

      <div className="flex w-full items-center justify-between">
        <h4 className="text-lg font-medium text-text-primary">{name}</h4>
        <p className="text-sm tracking-[0.28px] text-text-secondary">
          {position}
        </p>
      </div>

      <div className="absolute -right-[30px] top-[22px] flex flex-col gap-1.5 duration-300 group-hover:right-[22px]">
        <Link
          to="#"
          className="flex size-[30px] items-center justify-center rounded-full bg-white p-1.5"
        >
          <Linkedin className="size-6 text-text-primary duration-300 hover:text-primary-base" />
        </Link>
        <Link
          to="#"
          className="flex size-[30px] items-center justify-center rounded-full bg-white p-1.5"
        >
          <Twitter className="size-6 text-text-primary duration-300 hover:text-primary-base" />
        </Link>
        <Link
          to="#"
          className="flex size-[30px] items-center justify-center rounded-full bg-white p-1.5"
        >
          <Instagram className="size-6 text-text-primary duration-300 hover:text-primary-base" />
        </Link>
      </div>
    </article>
  );
}
