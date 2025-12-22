import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "../../lib/utils";
import Badge from "../ui/Badge";
import Collapsible, {
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/Collapsible";

const aboutUsData = [
  {
    title: "Our Story",
    description:
      "Elevate Agency was founded with one mission—make digital experiences simple, beautiful, and effective.\n \n What started as a small design-focused team has grown into a full-service digital agency providing UI/UX design, modern web development, branding, and growth-driven marketing.",
  },
  {
    title: "Vision",
    description:
      "To be the go-to digital agency for brands looking to transform their online presence with innovative design, cutting-edge development, and data-driven marketing.",
  },
  {
    title: "Mission",
    description:
      "To be the go-to digital agency for brands looking to transform their online presence with innovative design, cutting-edge development, and data-driven marketing.",
  },
];

export default function AboutUsSection() {
  return (
    <section
      className={
        "mx-auto max-w-[1440px] px-4 py-10 md:py-14 lg:py-20 xl:px-[112px]"
      }
    >
      <div className="space-y-4 text-center">
        <Badge className="">
          <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />
          About Us
        </Badge>
        <h1 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-primary sm:px-0 lg:max-w-[600px] lg:text-display-lg">
          Who We Are
        </h1>
        <p className="mx-auto px-2 text-md tracking-[0.16px] text-text-secondary md:max-w-[448px] lg:max-w-[600px] lg:px-0">
          At Elevate Studio, we blend creative design, modern development, and
          smart digital marketing to help brands grow with clarity and
          confidence.
        </p>
      </div>

      <div className="mt-10 flex flex-col-reverse items-start gap-6 md:mt-[75px] md:flex-row md:gap-3 lg:gap-6">
        <div className="w-full grow space-y-3">
          {aboutUsData.map((item, index) => (
            <AboutUsItem key={index} defaultOpen={index === 0} {...item} />
          ))}
        </div>

        <img
          src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/team-4.webp"
          alt="team 4"
          className="w-full shrink-0 rounded-xl md:w-1/2 md:rounded-3xl"
        />
      </div>
    </section>
  );
}

function AboutUsItem({
  title,
  description,
  defaultOpen,
}: {
  title: string;
  description: string;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen ?? false);

  return (
    <Collapsible
      className={cn(
        "rounded-xl bg-gray-50 px-3 duration-300",
        isOpen ? "py-3" : "py-0",
      )}
    >
      <CollapsibleTrigger
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className={cn(
          "flex w-full cursor-pointer items-center justify-between rounded-xl px-2 py-4 text-start text-md font-medium text-text-primary duration-200 lg:py-6 lg:text-xl xl:px-3",
          isOpen ? "bg-white" : "bg-gray-50",
        )}
      >
        {title}

        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-black text-white">
          {isOpen ? (
            <Minus className="size-[14px]" />
          ) : (
            <Plus className="size-[14px]" />
          )}
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent
        isOpen={isOpen}
        className="my-3 whitespace-pre-line rounded-xl px-3 text-md leading-[32px] text-text-secondary lg:text-xl"
      >
        {description}
      </CollapsibleContent>
    </Collapsible>
  );
}
