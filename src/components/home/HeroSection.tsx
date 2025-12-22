import Badge from "../ui/Badge";
import ButtonLink from "../ui/ButtonLink";
import Star from "../ui/icons/Star";

export default function HeroSection() {
  return (
    <section id="hero" className="">
      <div className="bg-[linear-gradient(0deg,_#0E121B_2.87%,_#9284FA_38%,_#ffffff_70%,_#ffffff_100%)] pt-[128px] md:pt-[170px]">
        <div className="mx-auto w-full space-y-11 px-4 text-center md:px-0 lg:max-w-[766px]">
          {/* Hero content */}
          <div className="mx-auto flex max-w-[400px] flex-col items-center gap-4 md:max-w-[500px] lg:max-w-full">
            <Badge className="gap-2 bg-[linear-gradient(90deg,_rgba(219,_231,_255,_0.50)_0%,_#ffffff_100%)] p-1.5 text-text-secondary">
              <ClutchLogo />
              <span className="flex items-center gap-1">
                <Star className="size-4 text-yellow-500" />
                4.8 Rating in clutch
              </span>
            </Badge>
            <h1 className="text-display-md font-medium -tracking-[1.2px] text-text-primary lg:text-display-xl">
              Your One-Stop Solution for Digital Services
            </h1>
            <p className="mx-auto text-md text-text-secondary md:max-w-[500px] lg:max-w-[610px]">
              Elevate Studio creates high-impact websites, intuitive interfaces,
              and memorable brand identities that help businesses grow with
              confidence.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center md:px-0">
            <ButtonLink to={"#"}>Start Your Project</ButtonLink>
            <ButtonLink
              to={"#"}
              variant="secondary"
              className="border-border-tertiary"
            >
              Explore Work
            </ButtonLink>
          </div>
        </div>

        {/* Hero image */}
        <div className="relative mt-10 px-4 md:mt-20 lg:mt-[107px]">
          <img
            src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/hero-image.webp"
            alt="Hero Image"
            className="mx-auto h-full w-full rounded-t-xl object-cover md:rounded-t-3xl lg:rounded-t-[42px] xl:w-[1302px]"
          />

          <div className="absolute bottom-0 left-0 right-0 h-[100px] bg-[linear-gradient(0deg,_#0E121B_7.75%,_rgba(14,_18,_27,_0.50)_43.9%,_rgba(77,_72,_132,_0.00)_88.61%)] md:h-[265.203px]"></div>
        </div>
      </div>
    </section>
  );
}

function ClutchLogo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M17.8494 16.916C16.6603 17.9848 15.0905 18.5773 13.3677 18.5773C9.56991 18.5773 6.781 15.7883 6.781 11.9592C6.781 8.13008 9.48119 5.4585 13.3677 5.4585C15.0604 5.4585 16.6604 6.0223 17.8795 7.09118L18.7081 7.80375L22.3898 4.12341L21.4684 3.29206C19.3019 1.33584 16.4256 0.238281 13.3663 0.238281C6.54074 0.238281 1.58398 5.16363 1.58398 11.9306C1.58398 18.6688 6.65951 23.7702 13.3663 23.7702C16.4829 23.7702 19.3893 22.6726 21.5284 20.6851L22.4185 19.8537L18.6794 16.1761L17.8494 16.916Z"
        fill="black"
      />
      <path
        d="M13.1872 8.07422C14.2342 8.07422 15.2384 8.49017 15.9788 9.23057C16.7192 9.97089 17.1351 10.9751 17.1351 12.0221C17.1351 13.0692 16.7192 14.0734 15.9788 14.8137C15.2384 15.5541 14.2342 15.9701 13.1872 15.9701C12.1401 15.9701 11.1359 15.5541 10.3955 14.8137C9.65513 14.0734 9.23926 13.0692 9.23926 12.0221C9.23926 10.9751 9.65513 9.97089 10.3955 9.23057C11.1359 8.49017 12.1401 8.07422 13.1872 8.07422Z"
        fill="#FF3D2E"
      />
    </svg>
  );
}
