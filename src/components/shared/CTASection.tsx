import ButtonLink from "../ui/ButtonLink";

export default function CTASection() {
  return (
    <section className="bg-[linear-gradient(180deg,_#0E121B_2.87%,_#9284FA_51.43%,_#ffffff_100%)]">
      <div className="mx-auto px-4 py-20 md:py-[112px] xl:max-w-[1440px] xl:px-[112px]">
        {/* Content */}
        <div className="text-center">
          <h2 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-white sm:px-0 lg:max-w-[731px] lg:text-display-lg">
            Ready to Grow Your Brand?
          </h2>
          <p className="mx-auto mt-4 px-2 text-md text-text-white md:max-w-[448px] lg:max-w-[631px] lg:px-0 lg:text-xl">
            Let’s build something exceptional together—design, development, and
            marketing all in one place.
          </p>

          <ButtonLink to="#" className="mt-10 text-sm md:text-md">
            Start Your Project
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
