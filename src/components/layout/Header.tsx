import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Activity, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";
import Button from "../ui/Button";
import ButtonLink from "../ui/ButtonLink";
import Logo from "./Logo";

const links = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Services",
    href: "/services",
  },
  {
    name: "Projects",
    href: "/projects",
  },
  {
    name: "About",
    href: "/about-us",
  },
];

export default function Header() {
  const { scrollY } = useScroll();
  const [userOnTop, setUserOnTop] = useState<boolean>(true);

  useMotionValueEvent(scrollY, "change", (current) => {
    const onTop = current === 0 ? true : false;

    setUserOnTop(onTop);
  });
  return (
    <motion.header
      animate={{
        backdropFilter: userOnTop ? "none" : "blur(10px)",
        backgroundColor: userOnTop ? "transparent" : "rgba(255, 255, 255, 0.5)",
      }}
      className={cn("fixed left-0 top-0 z-50 h-[70px] w-full md:h-20")}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-transparent px-4 py-4 xl:px-28">
        <Link
          to="/"
          className="w-[150px] text-text-primary focus-visible:outline-white md:max-w-[208px]"
        >
          <Logo className="w-[170px] md:w-[208px]" />
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center">
            {links.map((link) => (
              <li
                key={link.name}
                className="px-[1.125rem] py-2 text-md font-medium tracking-[.48px]"
              >
                <NavLink
                  to={link.href}
                  onClick={() => window.scrollTo({ top: 0 })}
                  className={({ isActive }) => {
                    return cn(
                      "text-text-primary duration-100 hover:text-primary-base/80 focus-visible:outline-border-white",
                      isActive && "text-primary-base",
                    );
                  }}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink to="/" className="hidden lg:block">
          Start Your Project
        </ButtonLink>

        <MobileMenubar />
      </div>
    </motion.header>
  );
}

function MobileMenubar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const toggleOpenState = () => {
    setIsOpen((prev) => !prev);
  };

  const handleNavigation = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !triggerRef.current?.contains(target) &&
        !contentRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <div className={"relative flex items-center justify-center lg:hidden"}>
      <Button
        ref={triggerRef}
        onClick={toggleOpenState}
        className="size-9 rounded-lg p-0"
      >
        {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </Button>

      {createPortal(
        <Activity mode={isOpen ? "visible" : "hidden"}>
          <div
            ref={contentRef}
            className={
              "fixed right-0 top-20 z-50 w-full max-w-[425px] rounded-xl border border-[rgba(255,_255,_255,_0.16)] bg-[rgba(255,_255,_255,_0.12)] p-5 pr-4 shadow-[0_0_0_1.457px_rgba(0,_0,_0,_0.00),_0_1.457px_1.457px_-0.729px_rgba(0,_0,_0,_0.01),_0_4.372px_4.372px_-2.186px_rgba(0,_0,_0,_0.03),_0_8.745px_8.745px_-4.372px_rgba(0,_0,_0,_0.06),_0_17.49px_17.49px_-8.745px_rgba(0,_0,_0,_0.06),_0_34.98px_34.98px_-17.49px_rgba(0,_0,_0,_0.06)] backdrop-blur-[17.489877700805664px] md:right-4"
            }
          >
            <ul className="flex flex-col gap-y-3.5 py-2">
              {links.map((link) => (
                <li
                  key={link.href}
                  className="text-center text-lg text-text-primary"
                >
                  <NavLink
                    to={link.href}
                    onClick={handleNavigation}
                    className={({ isActive }) => {
                      return cn(
                        "text-text-primary duration-100 hover:text-primary-base focus-visible:outline-border-white",
                        isActive && "text-primary-base",
                      );
                    }}
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>

            <ButtonLink to="/" onClick={handleNavigation} className="w-full">
              Start Your Project
            </ButtonLink>
          </div>
        </Activity>,
        document.body,
      )}
    </div>
  );
}
