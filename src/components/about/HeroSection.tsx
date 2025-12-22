import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import Badge from "../ui/Badge";

export default function HeroSection() {
  return (
    <section
      className={
        "mx-auto max-w-[1440px] overflow-hidden px-4 pb-10 pt-[150px] md:py-14 md:pt-[160px] lg:pb-20 xl:px-[112px]"
      }
    >
      <div className="space-y-4 text-center">
        <Badge className="">
          <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />
          About Us
        </Badge>
        <h1 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-primary sm:px-0 lg:max-w-[600px] lg:text-display-lg">
          Building Meaningful Digital Experiences
        </h1>
        <p className="mx-auto px-2 text-md tracking-[0.16px] text-text-secondary md:max-w-[448px] lg:max-w-[600px] lg:px-0">
          We help brands elevate their presence through clean design, powerful
          storytelling, and growth-driven digital innovation.
        </p>
      </div>

      {/* Image gallery */}
      <div className="mt-11 grid grid-cols-1 gap-2 md:mt-16 md:grid-cols-2 xl:grid-cols-[341px_1fr_341px] xl:gap-3">
        <StatColumn>
          <img
            src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/team-1.webp"
            alt="team image 1"
            className="h-[329px] rounded-2xl object-cover md:rounded-[32px] md:object-top"
          />

          <StatCard title="80%" subtitle="Business Growth" />
        </StatColumn>

        <img
          src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/team-2.webp"
          alt="team image 2"
          className="h-[493px] w-full rounded-2xl object-cover md:col-span-2 md:col-start-1 md:row-start-1 md:rounded-[32px] xl:col-span-1 xl:col-start-2"
        />

        <StatColumn>
          <StatCard
            title="5k+ "
            subtitle="Happy Clients"
            className="bg-[#F6F6F6] [&_h3]:text-[#181B25] [&_h4]:text-text-secondary"
          />

          <img
            src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/team-3.webp"
            alt="team image 3"
            className="h-[329px] rounded-2xl object-cover md:rounded-[32px] md:object-top"
          />
        </StatColumn>
      </div>
    </section>
  );
}

function StatColumn({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-2 xl:gap-3", className)} {...props}>
      {children}
    </div>
  );
}

function StatCard({
  title,
  subtitle,
  className,
}: { title: string; subtitle: string } & ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex h-[152px] flex-col items-start justify-center gap-1 rounded-2xl bg-[#181B25] p-7 md:rounded-[20px]",
        className,
      )}
    >
      <h3 className="text-display-md font-semibold text-text-white">{title}</h3>
      <h4 className="text-display-xs text-[#e7e7e7]">{subtitle}</h4>
    </div>
  );
}
