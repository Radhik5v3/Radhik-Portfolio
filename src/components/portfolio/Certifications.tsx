import { Award, BadgeCheck, Trophy } from "lucide-react";

import { certifications } from "@/data/portfolio";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons = [Trophy, BadgeCheck, Award];

export function Certifications() {
  return (
    <section id="certifications" className="relative px-5 py-24 sm:px-8 md:py-32">
      <div aria-hidden="true" className="orb -right-32 top-1/3 -z-10 size-[26rem] bg-electric/15" />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          eyebrow="Certifications"
          title="Learning beyond the classroom."
        />

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {certifications.map((cert, i) => {
            const Icon = icons[i % icons.length] ?? Award;
            return (
              <li key={cert.title}>
                <Reveal delay={i * 110} className="h-full">
                  <article className="group glass glass-hover flex h-full flex-col rounded-3xl p-7">
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow transition-transform duration-500 group-hover:rotate-6">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                        {cert.kind}
                      </span>
                    </div>
                    <h3 className="mt-7 text-xl font-semibold leading-snug text-foreground">
                      {cert.title}
                    </h3>
                    <p className="mt-auto pt-5 text-sm text-muted-foreground">{cert.issuer}</p>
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
