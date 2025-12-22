import { ChevronRight, Dot } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section
      className={
        "mx-auto max-w-[1440px] overflow-hidden px-4 pt-[150px] md:pt-[160px] lg:pt-[160px] xl:px-[112px]"
      }
    >
      <div className="space-y-4 text-center">
        <p className="mx-auto flex w-fit items-center gap-1.5 text-sm tracking-[0.28px] text-text-secondary">
          <Link to="/">Home</Link>
          <ChevronRight className="size-5" />
          <span>Project</span>
          <ChevronRight className="size-5" />
          <span className="text-text-primary">Details</span>
        </p>
        <h1 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-primary sm:px-0 lg:max-w-[581px] lg:text-display-lg">
          Novacraft SaaS Dashboard
        </h1>
        <p className="mx-auto px-2 text-md tracking-[0.16px] text-text-secondary md:max-w-[448px] lg:max-w-[581px] lg:px-0">
          A modern and intuitive SaaS dashboard designed to simplify complex
          analytics for growing businesses.
        </p>
      </div>

      {/* Meta details */}
      <ul className="mx-auto mt-9 flex flex-col items-start gap-6 divide-y divide-gray-200 rounded-[21px] bg-white px-8 py-6 md:flex-row md:gap-9 md:divide-x md:divide-y-0 lg:w-[760px]">
        <li className="w-full">
          <h3 className="text-md font-semibold tracking-[0.16px] text-text-primary">
            Client
          </h3>
          <p className="mt-1.5 text-md tracking-[0.16px] text-text-secondary">
            Novacraft Solutions
          </p>
        </li>

        <li className="w-full pt-5 md:pl-[34px] md:pt-0">
          <h3 className="text-md font-semibold tracking-[0.16px] text-text-primary">
            Industry
          </h3>
          <p className="mt-1.5 flex items-center text-md tracking-[0.16px] text-text-secondary">
            SaaS <Dot className="size-5 shrink-0" /> Analytics{" "}
            <Dot className="size-5 shrink-0" />
            Technology
          </p>
        </li>

        <li className="w-full pt-5 md:pl-[34px] md:pt-0">
          <h3 className="text-md font-semibold tracking-[0.16px] text-text-primary">
            Services
          </h3>
          <p className="mt-1.5 text-md tracking-[0.16px] text-text-secondary">
            Dashboard Design
          </p>
        </li>
      </ul>
    </section>
  );
}
