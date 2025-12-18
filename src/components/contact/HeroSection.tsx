import Badge from "../ui/Badge";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-[1440px] p-[112px] pt-[170px]">
      <div className="flex items-end justify-between">
        <div className="max-w-[469px] space-y-4 text-start">
          <Badge className="">
            <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />
            Contact Us
          </Badge>
          <h1 className="text-display-md font-medium -tracking-[0.96px] text-text-primary md:text-display-lg">
            Start Your Next Big Idea With Us
          </h1>
        </div>

        <p className="max-w-[485px] text-md tracking-[0.16px] text-text-secondary">
          A clear, structured workflow that keeps your project fast, efficient,
          and stress-free.
        </p>
      </div>
    </section>
  );
}
