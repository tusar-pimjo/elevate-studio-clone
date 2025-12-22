import { challenges, results, solutions } from "./data";

export default function ProjectDetails() {
  return (
    <article className="mx-auto mb-20 mt-14 max-w-[800px] px-4 xl:px-0">
      <img
        src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/project-thumbnail-1.webp"
        alt="application homepage"
        className="mb-10 rounded-xl md:mb-14 md:rounded-3xl"
      />

      <section
        aria-labelledby="project-overview"
        className="space-y-2 md:space-y-4"
      >
        <h3
          id="project-overview"
          className="text-lg font-medium text-text-primary"
        >
          Project Overview
        </h3>

        <p className="text-md tracking-[0.16px]">
          Novacraft needed a clean, modern dashboard that made complex data
          simple to understand. They wanted a design system that was scalable,
          visually consistent, and ready for development handoff.
        </p>
      </section>

      <section
        aria-labelledby="challenges"
        className="mt-6 space-y-2 md:mt-10 md:space-y-4"
      >
        <h3 id="challenges" className="text-lg font-medium text-text-primary">
          The Challenge
        </h3>

        <div className="space-y-2">
          <p className="text-md tracking-[0.16px]">
            What Problems Needed Solving?
          </p>
          <ul className="list-disc space-y-1 pl-6">
            {challenges.map((challenge, index) => (
              <li key={index} className="text-md tracking-[0.16px]">
                {challenge}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="solutions"
        className="mt-6 space-y-2 md:mt-10 md:space-y-4"
      >
        <h3 id="solutions" className="text-lg font-medium text-text-primary">
          The Solution
        </h3>

        <div className="space-y-2">
          <p className="text-md tracking-[0.16px]">
            We designed a clean, intuitive, and highly visual interface that
            helps users understand data instantly. We focused on:
          </p>
          <ul className="list-disc space-y-1 pl-6">
            {solutions.map((solution, index) => (
              <li key={index} className="text-md tracking-[0.16px]">
                {solution}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="image-gallery" className="mg:my-6 my-10">
        <h3 id="image-gallery" className="sr-only">
          Image Gallery
        </h3>

        <div className="flex flex-col items-center gap-5 md:flex-row">
          <img
            src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/project-thumbnail-2.webp"
            alt="mobile view of the dashboard"
            className="w-full rounded-2xl md:w-1/2"
          />
          <img
            src="https://assets.meku.app/attachments/de5846dc-238a-40c7-be62-0c4bdf9b072e/images/project-thumbnail-3.webp"
            alt="laptop view of the dashboard"
            className="w-full rounded-2xl md:w-1/2"
          />
        </div>
      </section>

      <section
        aria-labelledby="results"
        className="mt-6 space-y-2 md:mt-10 md:space-y-4"
      >
        <h3 id="results" className="text-lg font-medium text-text-primary">
          Result
        </h3>

        <div className="space-y-2">
          <p className="text-md tracking-[0.16px]">Impact After Launch</p>
          <ul className="list-disc space-y-1 pl-6">
            {results.map((result, index) => (
              <li key={index} className="text-md tracking-[0.16px]">
                {result}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
