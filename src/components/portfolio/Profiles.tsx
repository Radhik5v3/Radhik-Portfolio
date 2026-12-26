import { ArrowUpRight } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { socials } from "./SocialLinks";

const blurbs: Record<string, string> = {
  GitHub: "Source code for my projects and experiments.",
  LinkedIn: "My professional profile and updates.",
  LeetCode: "Where I practise data structures and algorithms.",
};

export function Profiles() {
  return (
    <section id="profiles" className="relative px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          eyebrow="Coding profiles"
          title="Follow my work."
          description="See what I'm building and solving across the web."
        />

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {socials.map(({ name, href, handle, Icon }, i) => (
            <li key={name}>
              <Reveal delay={i * 110} className="h-full">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group glass glass-hover flex h-full flex-col rounded-3xl p-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-brand-soft text-foreground transition-transform duration-500 group-hover:scale-110">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-brand group-hover:text-primary-foreground">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-7 text-2xl font-semibold text-foreground">{name}</h3>
                  <p className="mt-1 truncate font-mono text-sm text-electric">@{handle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {blurbs[name]}
                  </p>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
