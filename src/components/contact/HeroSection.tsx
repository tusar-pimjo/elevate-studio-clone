import Badge from "../ui/Badge";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-10 pt-[128px] md:pt-[170px] xl:p-[112px]">
      <div className="flex flex-col items-end justify-between gap-2 text-center md:flex-row md:text-start">
        <div className="max-w-[469px] space-y-4 md:text-start">
          <Badge className="">
            <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />
            Contact Us
          </Badge>
          <h1 className="text-display-md font-medium -tracking-[0.96px] text-text-primary md:text-display-lg">
            Start Your Next Big Idea With Us
          </h1>
        </div>

        <p className="max-w-[485px] text-md tracking-[0.16px] text-text-secondary md:max-w-[260px] lg:max-w-[350px] xl:max-w-[450px]">
          A clear, structured workflow that keeps your project fast, efficient,
          and stress-free.
        </p>
      </div>
    </section>
  );
}
