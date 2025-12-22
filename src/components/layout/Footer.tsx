import {
  Clock,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  Mail,
  MapPin,
  Phone,
  TwitterIcon,
} from "lucide-react";
import type { ComponentProps } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";
import Logo from "./Logo";

const infoLinks = [
  {
    title: "Quick Links",
    links: [
      { name: "Home", href: "/" },
      { name: "About Us", href: "/about-us" },
      { name: "Services", href: "/services" },
      { name: "Projects", href: "/projects" },
      { name: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "UI/UX Design ", href: "/services" },
      { name: "Development", href: "/services" },
      { name: "Branding & Identity", href: "/services" },
      { name: "Digital Marketing", href: "/services" },
      { name: "Product Design", href: "/services" },
    ],
  },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "#",
    icon: FacebookIcon,
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: LinkedinIcon,
  },
  {
    name: "Twitter",
    href: "#",
    icon: TwitterIcon,
  },
  {
    name: "Instagram",
    href: "#",
    icon: InstagramIcon,
  },
];

const withCTAPages = ["/", "/projects", "/contact-us"];

export default function Footer() {
  const location = useLocation();

  const showPadding = !withCTAPages.some((page) => {
    if (page === "/") {
      return location.pathname === "/";
    }
    return location.pathname.includes(page);
  });

  return (
    <footer
      className={cn(
        "overflow-hidden bg-gray-0 px-4 pb-4",
        showPadding ? "pt-4" : "",
      )}
    >
      <div className="mx-auto max-w-[1440px] rounded-3xl bg-gray-50 px-4 pb-10 pt-14 md:rounded-[48px] md:px-6 lg:px-24 lg:pb-10 lg:pt-[60px]">
        <div className="mx-auto flex flex-col flex-wrap justify-between md:flex-row md:flex-nowrap md:items-center lg:items-start">
          {/* Brand */}
          <CompanyInfo />

          {/* Links */}
          <Links />
        </div>

        {/* Address */}
        <Address />

        {/* Branding text */}
        <img
          src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/branding.webp"
          alt=""
          className="mx-auto mt-8 lg:mt-[50px]"
          role="presentation"
        />

        {/* Copyright */}
        <Copyright />
      </div>
    </footer>
  );
}

function CompanyInfo() {
  return (
    <div className="flex h-full min-h-[200px] max-w-[400px] flex-col items-start gap-y-8 text-center sm:mx-0 sm:w-[400px] md:justify-between md:text-left xl:w-[334px]">
      <div className="w-full space-y-4">
        <Link to={"/"}>
          <Logo className="mx-auto max-w-[208px] text-text-primary md:mx-0" />
        </Link>
        <p className="text-sm tracking-[0.16px] text-text-secondary md:max-w-[300px] lg:text-md">
          A creative agency delivering digital design and marketing that drives
          results.
        </p>
      </div>

      {/* Social links */}
      <nav aria-label="Footer social links" className="mx-auto md:mx-0">
        <ul className="flex items-center">
          {socialLinks.map((link) => (
            <li key={link.name} className="size-9">
              <Link
                to={link.href}
                aria-label={link.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <link.icon
                  aria-hidden="true"
                  className="size-5 text-gray-500 duration-300 hover:text-primary-base"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

function Links() {
  return (
    <section className="flex shrink-0 flex-wrap items-start justify-between gap-[54px] md:grow md:gap-16 lg:grow-0">
      {infoLinks.map((links, index) => {
        const navId = `footer-${links.title.toLowerCase().replace(/\s+/g, "-")}`;

        return (
          <nav
            key={index}
            aria-labelledby={navId}
            className="space-y-5 md:w-auto lg:w-32 xl:w-40"
          >
            <h3
              id={navId}
              className="text-md font-medium tracking-[0.16px] text-text-primary"
            >
              {links.title}
            </h3>

            <ul className="space-y-3">
              {links.links.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm font-medium tracking-[0.48px] text-text-secondary duration-100 hover:text-primary-base"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        );
      })}
    </section>
  );
}

function Address() {
  const elStyle =
    "block text-sm font-medium tracking-[0.16px] text-text-secondary lg:text-md";

  return (
    <address className="my-11 grid grid-cols-2 gap-8 border-y border-[#eaecf1] py-8 not-italic md:mb-[68px] md:grid-cols-4">
      <section className="max-w-[254px]">
        <AddressTitle>
          <Phone aria-hidden="true" />
          Phone
        </AddressTitle>
        <a href="tel:+1455545546" className={elStyle}>
          +145-554-5546
        </a>
        <a href="tel:+1255665645" className={cn(elStyle, "mt-1")}>
          +125-566-5645
        </a>
      </section>

      <section className="max-w-[254px]">
        <AddressTitle>
          <Mail aria-hidden="true" /> Email
        </AddressTitle>
        <a href="mailto:hello@elevate.com" className={elStyle}>
          hello@elevate.com
        </a>
        <a href="mailto:support@elevate.com" className={cn(elStyle, "mt-1")}>
          support@elevate.com
        </a>
      </section>

      <section className="max-w-[254px]">
        <AddressTitle>
          <MapPin aria-hidden="true" /> Location
        </AddressTitle>
        <a href="https://www.google.com/maps" className={elStyle}>
          2972 Westheimer Rd. Santa Ana, Illinois 85486
        </a>
      </section>

      <section className="max-w-[254px]">
        <AddressTitle>
          <Clock aria-hidden="true" />
          Opening Hours
        </AddressTitle>
        <p className={elStyle}>Sat – Thu</p>
        <p className={cn(elStyle, "mt-1")}>10:00 AM – 7:00 PM (GMT +6)</p>
        <p className={cn(elStyle, "mt-1")}>Friday: Closed</p>
      </section>
    </address>
  );
}

function AddressTitle({ className, children, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      {...props}
      className={cn(
        "mb-3 flex items-center gap-x-1 text-sm font-medium tracking-[0.28px] text-text-primary [&>svg]:size-3",
        className,
      )}
    >
      {children}
    </h3>
  );
}

function Copyright() {
  return (
    <div className="mt-10 flex flex-col-reverse items-center justify-between gap-y-4 md:mt-9 lg:flex-row">
      <p className="text-center text-sm font-medium tracking-[0.28px] text-text-tertiary sm:text-left">
        © 2025 Elevate Studio . All rights reserved.
      </p>

      <div>
        <Link
          to={"#"}
          className="text-sm tracking-[0.56px] text-text-secondary hover:text-text-primary"
        >
          Terms & Conditions
        </Link>
        <span className="mx-1">|</span>
        <Link
          to={"#"}
          className="pl-1 text-sm tracking-[0.56px] text-text-secondary hover:text-text-primary"
        >
          Privacy Policy
        </Link>
      </div>
    </div>
  );
}
