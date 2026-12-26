import { Database } from "lucide-react";
import type { ComponentType } from "react";
import { FaCss3Alt, FaHtml5, FaJava } from "react-icons/fa";
import { SiC } from "react-icons/si";

import { skills, type SkillKey } from "@/data/portfolio";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<SkillKey, ComponentType<{ className?: string }>> = {
  java: FaJava,
  c: SiC,
  html: FaHtml5,
  css: FaCss3Alt,
  sql: Database,
};

export function Skills() {
  return (
    <section id="skills" className="relative px-5 py-24 sm:px-8 md:py-32">
      <div aria-hidden="true" className="orb left-1/2 top-24 -z-10 size-[28rem] -translate-x-1/2 bg-violet/15" />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="Technical skills"
          title="The tools I build with."
          description="A focused foundation in programming, the web and databases."
        />

        <ul className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
          {skills.map((skill, i) => {
            const Icon = icons[skill.key];
            return (
              <li key={skill.key} className={i === 4 ? "col-span-2 md:col-span-1" : undefined}>
                <Reveal delay={i * 90} className="h-full">
                  <article className="group glass glass-hover flex h-full flex-col items-start rounded-3xl p-6">
                    <span className="relative flex size-14 items-center justify-center rounded-2xl bg-gradient-brand-soft text-foreground transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl bg-gradient-brand opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60"
                      />
                      <Icon className="relative size-7" aria-hidden="true" />
                    </span>
                    <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-electric">
                      {skill.kind}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-semibold text-foreground">{skill.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {skill.note}
                    </p>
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
