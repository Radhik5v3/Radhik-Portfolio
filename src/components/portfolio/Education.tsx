import { BookOpen, GraduationCap, MapPin, School } from "lucide-react";

import { education } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons = [GraduationCap, BookOpen, School];

export function Education() {
  return (
    <section id="education" className="relative px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" eyebrow="Education" title="Where I've been learning." />

        <ol className="relative ml-5 space-y-6 border-l border-border pl-9 sm:ml-6 sm:pl-12">
          <span
            aria-hidden="true"
            className="absolute -left-px top-0 h-full w-px bg-linear-to-b from-violet via-electric to-transparent"
          />
          {education.map((item, i) => {
            const Icon = icons[i] ?? School;
            return (
              <li key={item.degree} className="relative">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[calc(2.25rem+1.25rem)] top-7 flex size-10 items-center justify-center rounded-full sm:-left-[calc(3rem+1.25rem)]",
                    item.current
                      ? "bg-gradient-brand text-primary-foreground shadow-glow"
                      : "border border-input bg-card text-electric",
                  )}
                >
                  <Icon className="size-[18px]" />
                </span>
                <Reveal delay={i * 110}>
                  <article className="glass glass-hover rounded-3xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-border bg-secondary/50 px-3.5 py-1 font-mono text-xs text-foreground">
                        {item.years}
                      </span>
                      {item.current ? (
                        <span className="inline-flex items-center gap-2 rounded-full bg-gradient-brand-soft px-3.5 py-1 font-mono text-xs text-foreground">
                          <span className="relative flex size-2">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-electric opacity-60" />
                            <span className="relative inline-flex size-2 rounded-full bg-electric" />
                          </span>
                          In progress · 3rd Year
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                      <div className="min-w-0">
                        <h3
                          className={cn(
                            "font-semibold text-foreground",
                            item.current ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl",
                          )}
                        >
                          {item.degree}
                          {item.field ? (
                            <>
                              {" "}
                              <span className="text-muted-foreground">in</span>{" "}
                              <span className="text-gradient">{item.field}</span>
                            </>
                          ) : null}
                        </h3>
                        <p className="mt-2.5 text-base text-foreground/90">{item.institute}</p>
                        <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="size-4 shrink-0" aria-hidden="true" />
                          {item.city}
                        </p>
                      </div>
                      <p className="w-fit shrink-0 rounded-2xl border border-border bg-secondary/40 px-4 py-2.5 font-mono text-sm text-foreground">
                        {item.score}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
