import { addresses } from "./data";

export default function LocationCard() {
  return (
    <address className="mx-auto mb-[64px] md:mb-[112px] mt-9 px-4 not-italic xl:w-[1440px] xl:px-[112px]">
      <ul className="grid grid-cols-1 gap-6 divide-y divide-gray-200 rounded-2xl bg-gray-50 px-8 py-7 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-5">
        {addresses.map((address) => (
          <li className="flex gap-9 pt-5 first-of-type:pl-0 first-of-type:pt-0 md:flex-col md:gap-4 md:pl-[65px] md:pt-0">
            <span
              aria-hidden="true"
              className="flex size-10 items-center justify-center rounded-xl bg-white"
            >
              <address.icon className="size-6" />
            </span>

            <div>
              <p className="text-sm font-medium tracking-[0.28px] text-text-primary">
                {address.name}
              </p>
              <p className="mt-1 text-sm tracking-[0.28px] text-text-secondary">
                {address.description}
              </p>

              <a
                href={address.link.href}
                className="mt-5 block text-md font-medium tracking-[0.16px] text-text-primary"
              >
                {address.link.title}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </address>
  );
}
