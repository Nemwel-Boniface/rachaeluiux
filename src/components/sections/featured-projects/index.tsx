import Image from "next/image";
import Link from "next/link";
import projects from "@/data/projects.json";
import type { Project } from "@/types";
import Reveal from "@/components/ui/Reveal";

const behanceUrl = "https://www.behance.net/rachaelngotho";

export default function FeaturedProjects() {
  return (
    <section id="work" className="bg-sand px-5 md:px-8 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto">

        {/* Section header */}
        <Reveal className="flex items-start justify-between gap-4 mb-10 md:mb-14">
          <h2 className="text-[36px] md:text-[52px] font-semibold text-ink tracking-tight leading-tight">
            Featured Projects
          </h2>
          <Link
            href={behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 md:gap-1.5 text-[14px] md:text-[15px] font-medium text-ink hover:text-terracotta transition-colors mt-2 md:mt-4 whitespace-nowrap"
          >
            <span className="md:hidden">View all</span>
            <span className="hidden md:inline">View all projects</span>
            <span aria-hidden="true" className="transition-transform duration-300 ease-smooth group-hover:translate-x-1">→</span>
            <span className="sr-only">on Behance (opens in a new tab)</span>
          </Link>
        </Reveal>

        {/* Projects list */}
        <div className="flex flex-col gap-20 md:gap-28">
          {(projects as Project[]).map((project, index) => (
            <ProjectRow key={project.id} project={project} reversed={index % 2 === 1} />
          ))}
        </div>

      </div>
    </section>
  );
}

// Stacked on phones and tablets; on desktop the image takes 2/3 and the
// side alternates from row to row.
function ProjectRow({ project, reversed }: { project: Project; reversed: boolean }) {
  return (
    <Reveal
      as="article"
      className={`grid grid-cols-1 gap-5 lg:gap-12 lg:items-center ${
        reversed ? "lg:grid-cols-[1fr_2fr]" : "lg:grid-cols-[2fr_1fr]"
      }`}
    >
      <Link
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className={`group block w-full rounded-xl overflow-hidden ${reversed ? "lg:order-2" : ""}`}
      >
        <div className="relative w-full aspect-[16/7]">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-contain transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
          />
        </div>
      </Link>

      <div className="flex flex-col gap-4 md:gap-5 lg:px-4">
        <h3 className="text-[28px] md:text-[38px] font-semibold text-ink tracking-tight leading-tight">
          {project.title}
        </h3>

        {/* Tags with left terracotta border */}
        <div className="flex items-start gap-3">
          <div className="w-[3px] self-stretch bg-terracotta rounded-full shrink-0 mt-0.5" />
          <p className="text-[13px] md:text-[14px] text-ink-muted">
            {project.tags}
          </p>
        </div>

        <p className="text-[15px] md:text-[16px] text-ink-body leading-relaxed">
          {project.description}
        </p>

        <Link
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-terracotta hover:text-terracotta-deep transition-colors"
        >
          View Project
          <span aria-hidden="true" className="transition-transform duration-300 ease-smooth group-hover:translate-x-1">→</span>
          <span className="sr-only">: {project.title} (opens in a new tab)</span>
        </Link>
      </div>
    </Reveal>
  );
}
