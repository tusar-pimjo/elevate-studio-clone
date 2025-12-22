import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import Badge from "../ui/Badge";
import HalfStar from "../ui/icons/HalfStar";
import Quote from "../ui/icons/Quote";
import Star from "../ui/icons/Star";

const testimonials = [
  {
    name: "James Liu",
    title: "Frontend developer",
    image:
      "https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/james-liu.webp",
    review:
      "Elevate Studio modular design let us customize effortlessly. Our landing page performance soared.",
    rating: 5,
  },
  {
    name: "Sara Olivia",
    title: "Business Manager",
    image:
      "https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/sara-olivia.webp",
    review:
      "From setup to launch, Elevate was seamless. It’s the best template we’ve used so far",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="relative isolate bg-gray-950">
      <div className="mx-auto px-4 py-20 md:py-[112px] xl:max-w-[1440px] xl:px-[112px]">
        {/* Content */}
        <div className="space-y-4 text-center">
          <Badge className="bg-gray-800 text-white">
            <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />{" "}
            Testimonials
          </Badge>
          <h2 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-white sm:px-0 lg:max-w-[558px] lg:text-display-lg">
            What Clients Say
          </h2>
          <p className="mx-auto w-4/5 px-2 text-md tracking-[0.16px] text-text-disabled md:w-[448px] lg:max-w-[468px] lg:px-0">
            Honest feedback from brands we’ve partnered with to design, build,
            and elevate their digital presence.
          </p>
        </div>

        <ul className="mx-auto mt-10 grid list-none grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:w-[1160px]">
          {/* Testimonial stat card */}
          <TestimonialStat />

          {/* Common cards */}
          <li className="flex flex-col gap-2 rounded-2xl bg-gray-900 p-2 md:col-span-2 md:row-start-2 md:flex-row md:gap-4 md:p-4 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:flex-col lg:gap-2 lg:p-2">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="flex flex-col items-start justify-between rounded-xl bg-gray-800 p-6 md:h-full md:w-1/2 lg:w-full"
              >
                <Quote
                  aria-hidden="true"
                  className="size-4 text-primary-light"
                />

                <blockquote className={"mt-2.5 text-lg text-text-white"}>
                  {testimonial.review}
                </blockquote>

                <figcaption className="mt-4 flex items-center justify-start gap-x-2.5">
                  <img
                    src={testimonial.image}
                    alt=""
                    loading="lazy"
                    className="size-[42px] rounded-full border-2 border-white"
                  />
                  <div className="">
                    <p className="text-md tracking-[0.16px] text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-sm tracking-[0.28px] text-[rgba(153,_160,_174,_1)]">
                      {testimonial.title}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </li>

          {/* Right card */}
          <li className="relative isolate gap-y-11 overflow-hidden rounded-[22px] bg-[url('https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/daniel-carter-lg.webp')] bg-cover bg-center">
            <figure className="flex h-full w-full flex-col justify-end p-6">
              <Quote className="mt-10 size-4 text-white md:mt-24" />

              <blockquote className={"mt-2 text-lg text-text-white"}>
                Working with Elevate Studio transformed our digital presence.
                The team understood our vision instantly and delivered a website
                that exceeded expectations.
              </blockquote>

              <figcaption className="mt-6 flex items-center justify-start gap-x-2.5">
                <img
                  src={
                    "https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/daniel-carter.webp"
                  }
                  alt=""
                  loading="lazy"
                  className="size-[42px] rounded-full border-2 border-white"
                />
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium tracking-[0.28px] text-white">
                    Daniel Carter, Founder at Craftro
                  </p>
                </div>
              </figcaption>
            </figure>

            <div
              aria-hidden="true"
              className="absolute inset-0 -z-[1] h-full w-full bg-[linear-gradient(180deg,_rgba(0,_0,_0,_0.00)_0%,_rgba(0,_0,_0,_0.52)_88.01%)]"
            />
          </li>
        </ul>
      </div>

      <img
        src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/testimonial-background.webp"
        alt=""
        role="presentation"
        className="absolute inset-0 -z-[1] h-full w-full"
      />
    </section>
  );
}

function TestimonialStat() {
  return (
    <li className="h-full">
      <article
        className="flex h-full flex-col justify-between gap-20 rounded-[22px] bg-gray-900 px-4 py-6 text-white md:px-6 md:py-[25px]"
        aria-labelledby="testimonial-heading"
      >
        {/* Screen reader only heading */}
        <h2 id="testimonial-heading" className="sr-only">
          Customer Testimonial
        </h2>

        {/* Rating Section */}
        <div className="flex items-center justify-between gap-x-[27px]">
          <h4
            className="mb-3 flex items-baseline gap-1"
            role="figure"
            aria-label="Average rating: 4.8 out of 5 stars"
          >
            <span
              className="text-display-xl font-medium -tracking-[1.2px]"
              aria-hidden="true"
            >
              4.8
            </span>
            <span className="text-md text-text-white" aria-hidden="true">
              /5
            </span>
          </h4>

          <blockquote className="text-sm tracking-[0.28px] text-text-white">
            <p>
              The team understood our vision instantly and delivered services
              that exceeded expectations.
            </p>
          </blockquote>
        </div>

        {/* Social Proof Section */}
        <footer className="flex items-center gap-4 md:gap-2">
          {/* Customer Avatars */}
          <div
            className="flex shrink-0 -space-x-4"
            role="group"
            aria-label="Customer photos representing our client base"
          >
            <img
              src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/user-one.webp"
              alt="Happy customer"
              className="h-10 w-10 rounded-xl border-2 border-gray-700"
            />
            <img
              src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/user-two.webp"
              alt="Happy customer"
              className="h-10 w-10 rounded-xl border-2 border-gray-700"
            />
            <img
              src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/user-three.webp"
              alt="Happy customer"
              className="h-10 w-10 rounded-xl border-2 border-gray-700"
            />
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-gray-700 bg-primary-light text-sm font-medium text-white"
              aria-hidden="true"
            >
              +
            </div>
          </div>

          {/* Star Rating and Text */}
          <div className="flex shrink flex-col gap-1">
            <div
              className="flex gap-0.5"
              role="img"
              aria-label="Rated 5 out of 5 stars by over 5,000 happy clients worldwide"
            >
              <RatingStars rating={4.8} />
            </div>
            <p
              className="text-sm tracking-[0.28px] text-text-disabled"
              aria-hidden="true"
            >
              5k+ Happy clients worldwide
            </p>
          </div>
        </footer>
      </article>
    </li>
  );
}

interface RatingStarsProps extends ComponentProps<"div"> {
  rating: number;
}

function RatingStars({ rating, className }: RatingStarsProps) {
  return (
    <div
      role="img"
      aria-label={`Rating: ${rating} out of 5`}
      className={cn("flex items-center gap-[1px]", className)}
    >
      {(() => {
        const fullStars = Math.floor(rating);
        const fraction = rating - fullStars;
        const showHalf = fraction > 0 && fraction < 0.5;
        const totalStars = fullStars + (showHalf ? 1 : fraction >= 0.5 ? 1 : 0);

        return Array.from({ length: totalStars }).map((_, i) =>
          i < fullStars ? (
            <Star
              className="size-5 text-yellow-400"
              key={i}
              aria-hidden="true"
            />
          ) : showHalf ? (
            <HalfStar
              className="size-5 text-yellow-400"
              key={i}
              aria-hidden="true"
            />
          ) : (
            <Star
              className="size-5 text-yellow-400"
              key={i}
              aria-hidden="true"
            />
          ),
        );
      })()}
    </div>
  );
}
