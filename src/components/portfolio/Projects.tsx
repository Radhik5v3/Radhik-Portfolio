import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { links, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="relative px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Things I've built."
          description="From a full web application to console programs written to master the fundamentals."
        />

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, i) => {
            const number = String(i + 1).padStart(2, "0");
            return (
              <li
                key={project.title}
                className={cn(
                  project.featured ? "md:col-span-2 lg:col-span-6" : "lg:col-span-3",
                )}
              >
                <Reveal delay={(i % 2) * 110} className="h-full">
                  <article
                    className={cn(
                      "group glass glass-hover flex h-full flex-col overflow-hidden rounded-3xl p-7 sm:p-8",
                      project.featured && "lg:flex-row lg:items-center lg:gap-12 lg:p-10",
                    )}
                  >
                    <div className={cn("min-w-0", project.featured && "lg:flex-1")}>
                      <div className="flex items-center justify-between gap-4">
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-brand-soft text-electric transition-transform duration-500 group-hover:scale-110">
                          <FolderGit2 className="size-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-sm text-muted-foreground">
                          {project.featured ? "Featured · " : ""}
                          {number}
                        </span>
                      </div>
                      <h3
                        className={cn(
                          "mt-6 font-semibold text-foreground transition-colors",
                          project.featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl",
                        )}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {project.description}
                      </p>
                    </div>

                    <div
                      className={cn(
                        "mt-7 flex flex-1 flex-col justify-end gap-6",
                        project.featured && "lg:mt-0 lg:w-72 lg:flex-none lg:justify-center",
                      )}
                    >
                      <ul aria-label="Technologies" className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-border bg-secondary/50 px-3 py-1 font-mono text-xs text-foreground/90"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={project.repoUrl ?? links.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex w-fit items-center gap-2 rounded-full text-sm font-semibold text-foreground transition-colors hover:text-electric focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                      >
                        <FaGithub className="size-4" aria-hidden="true" />
                        View on GitHub
                        <span className="sr-only">: {project.title}</span>
                        <ArrowUpRight
                          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
