import { Mail } from "lucide-react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Label from "../ui/Label";

export default function Newsletter() {
  return (
    <section className="bg-[linear-gradient(180deg,_hsla(222,_32%,_8%,_1)_2.87%,_hsla(247,_92%,_75%,_1)_51.43%,_hsla(247,_92%,_75%,_.08)_80%,_#ffffff_100%)]">
      <div className="mx-auto px-4 py-20 md:py-[112px] xl:max-w-[1440px] xl:px-[112px]">
        {/* Content */}
        <div className="text-center">
          <h2 className="mx-auto px-2 text-display-sm font-medium -tracking-[0.96px] text-text-white sm:px-0 lg:max-w-[731px] lg:text-display-lg">
            Looking for more expert tips?
          </h2>
          <p className="mx-auto mt-4 px-2 text-md text-text-white md:max-w-[448px] lg:max-w-[631px] lg:px-0 lg:text-xl">
            Let’s build something exceptional together—design, development, and
            marketing all in one place.
          </p>

          <form action={"#"} className="relative mx-auto mt-10 w-[322px]">
            <Label htmlFor="email" className="sr-only">
              Email
            </Label>
            <Mail className="absolute left-[21px] top-1/2 size-5 -translate-y-1/2 text-text-secondary" />
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="h-[50px] w-full py-3.5 pl-12 pr-[101px]"
              required
            />
            <Button
              type="submit"
              className="absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer text-sm tracking-[0.28px] focus-visible:ring-[rgba(125,_82,_244,_0.22)]"
            >
              Join Us
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
