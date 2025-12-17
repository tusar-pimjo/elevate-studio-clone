import Badge from "../ui/Badge";

const stats = [
  {
    value: "240+",
    title: "Projects Deliver",
  },
  {
    value: "80%",
    title: "Business Growth",
  },
  {
    value: "5k+",
    title: "Happy Clients",
  },
  {
    value: "8+",
    title: "Years Experience",
  },
];

export default function Introduction() {
  return (
    <section id="introduction" className="bg-gray-950">
      <div className="mx-auto max-w-[1440px] space-y-16 px-4 py-20 xl:px-28">
        <div className="flex items-start justify-between">
          <Badge className="bg-gray-800 text-white">
            <span className="size-1.5 shrink-0 rounded-full bg-[#B090FF]" />{" "}
            Introduction
          </Badge>
          <h3 className="max-w-[200px] text-display-xs text-white md:max-w-[350px] md:text-display-sm lg:max-w-[500px] xl:max-w-[782px]">
            Elevating brands, empowering businesses, and crafting digital
            experiences that make a lasting impact.Together, we build what’s
            next.
          </h3>
        </div>

        <ul className="grid grid-cols-2 gap-3 rounded-2xl bg-gray-900 p-3 xl:grid-cols-4">
          {stats.map((stat) => (
            <li key={stat.title} className="rounded-xl bg-gray-800 p-4">
              <h2 className="text-display-xl font-medium -tracking-[1.2px] text-white">
                {stat.value}
              </h2>
              <h4 className="mt-5 text-display-xs text-text-disabled">
                {stat.title}
              </h4>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
