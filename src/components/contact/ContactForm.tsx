import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import Button from "../ui/Button";
import Checkbox from "../ui/Checkbox";
import HalfStar from "../ui/icons/HalfStar";
import Star from "../ui/icons/Star";
import Input from "../ui/Input";
import Label from "../ui/Label";
import { Option, Select } from "../ui/Select";
import Textarea from "../ui/Textarea";
import { services } from "./data";

export default function ContactForm() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 xl:px-[112px]">
      <div className="flex flex-col justify-between gap-3 rounded-[20px] bg-gray-50 p-3 md:flex-row lg:flex-row">
        <Content />
        <Form />
      </div>
    </section>
  );
}

function Content() {
  return (
    <div className="relative isolate flex min-h-[500px] w-full items-end gap-y-11 overflow-hidden rounded-xl bg-[url('https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/hanna-baptista.webp')] bg-cover bg-top md:w-1/2">
      <div className="w-full p-4 md:p-6 lg:p-9">
        {/* Title */}
        <div className="max-w-[452px] space-y-2 md:space-y-4">
          <h3 className="w-2/3 text-display-sm font-medium text-white md:w-[250px] md:text-display-md lg:w-full">
            Get in Touch with Us
          </h3>
          <p className={"text-sm tracking-[0.16px] text-text-white md:text-md"}>
            Reach out to our team and let’s start planning the next big move for
            your brand.
          </p>
        </div>

        <div className="mt-5 md:mt-8 md:space-y-1 lg:mt-[42px]">
          <h4 className="text-xl font-medium text-white">Hanna Baptista</h4>
          <p className="text-md tracking-[0.16px] text-text-disabled">
            Marketing Manager
          </p>
        </div>

        {/* Avatar with rating */}
        <div className="mt-4 flex items-center justify-start gap-4 md:mt-6 md:gap-2">
          {/* Customer avatars */}
          <div
            className="flex shrink-0 -space-x-3 md:-space-x-4"
            role="group"
            aria-label="Customer photos representing our client base"
          >
            <img
              src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/user-one.webp"
              alt="Happy customer"
              className="size-8 rounded-xl border-2 border-white"
            />
            <img
              src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/user-two.webp"
              alt="Happy customer"
              className="size-8 rounded-xl border-2 border-white"
            />
            <img
              src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/user-three.webp"
              alt="Happy customer"
              className="size-8 rounded-xl border-2 border-white"
            />
            <div
              className="flex size-8 items-center justify-center rounded-xl border-2 border-white bg-[#eaeaea] text-sm font-medium text-text-primary"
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
              className="text-xs tracking-[0.28px] text-text-disabled md:text-sm"
              aria-hidden="true"
            >
              5k+ Happy clients worldwide
            </p>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-[1] h-full w-full bg-[linear-gradient(180deg,_rgba(0,_0,_0,_0.00)_0%,_rgba(0,_0,_0,_0.20)_100%)]"
      />
    </div>
  );
}

function Form() {
  return (
    <form className="mx-auto flex w-full flex-col gap-y-5 rounded-xl bg-white p-3 md:w-1/2 md:gap-y-6 md:rounded-2xl md:p-6 lg:mx-0 lg:p-8">
      {/* Full name */}
      <div>
        <Label htmlFor="name" required={true}>
          Full Name
        </Label>
        <Input
          type="text"
          id="name"
          name="name"
          placeholder="Gustavo Dokidis"
          className="mt-1.5"
        />
      </div>

      {/* Email & Phone */}
      <div className="flex w-full flex-col items-center gap-5 lg:flex-row">
        <div className="w-full">
          <Label htmlFor="email" required={true}>
            Email
          </Label>
          <Input
            type="email"
            id="email"
            name="email"
            placeholder="hello@elevate.com"
            className="mt-1.5"
          />
        </div>

        <div className="w-full">
          <Label htmlFor="phone" required={true}>
            Phone
          </Label>
          <Input
            type="text"
            id="phone"
            name="phone"
            placeholder="(123) 456 7890"
            className="mt-1.5"
          />
        </div>
      </div>

      {/* Budget */}
      <div>
        <Label htmlFor="budget" required={true}>
          Budget Range
        </Label>
        <Select id="budget" name="budget" className="mt-1.5">
          <Option value="small">$2000 - $5000</Option>
          <Option value="medium">$5000 - $10000</Option>
          <Option value="large">$10000 - $20000</Option>
        </Select>
      </div>

      {/* Service */}
      <fieldset>
        <legend>Choose Service</legend>

        <div className="mt-3 flex flex-wrap gap-4">
          {services.map((service) => (
            <div key={service.id} className="flex items-center gap-2">
              <Checkbox
                id={service.id}
                name="service"
                value={service.id}
                className="leading-[20px]"
                defaultChecked={service.selected}
              />
              <Label
                htmlFor={service.id}
                className="text-sm font-medium leading-[20px] tracking-[0.28px] text-text-secondary"
              >
                {service.name}
              </Label>
            </div>
          ))}
        </div>
      </fieldset>

      {/* Message */}
      <div>
        <Label htmlFor="message" required={true}>
          Message
        </Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Enter your message here..."
          className="mt-1.5"
        />
      </div>

      <Button type="submit" className="lg:mt-2">
        Send Message
      </Button>
    </form>
  );
}

export interface RatingStarsProps extends ComponentProps<"div"> {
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
              className="size-[14px] text-yellow-400"
              key={i}
              aria-hidden="true"
            />
          ) : showHalf ? (
            <HalfStar
              className="size-[14px] text-yellow-400"
              key={i}
              aria-hidden="true"
            />
          ) : (
            <Star
              className="size-[14px] text-yellow-400"
              key={i}
              aria-hidden="true"
            />
          ),
        );
      })()}
    </div>
  );
}
