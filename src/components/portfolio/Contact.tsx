import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { links, profile } from "@/data/portfolio";

import { Reveal } from "./Reveal";

const rowClass =
  "group flex items-center gap-4 rounded-2xl border border-border bg-secondary/40 p-4 transition-all duration-300 sm:p-5";
const linkRowClass = `${rowClass} hover:-translate-y-0.5 hover:border-electric/60 hover:bg-secondary/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`;

export function Contact() {
  return (
    <section id="contact" className="relative px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="glass relative isolate overflow-hidden rounded-[2rem] p-7 sm:p-12 lg:p-16">
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <div className="orb -left-20 -top-24 size-80 bg-violet/30" />
              <div className="orb -bottom-28 -right-16 size-96 bg-electric/25" />
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div className="min-w-0">
                <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-electric">
                  <span className="text-muted-foreground">07</span>
                  <span className="h-px w-10 bg-gradient-brand" aria-hidden="true" />
                  Contact
                </p>
                <h2 className="mt-4 text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
                  Let's build something <span className="text-gradient">together.</span>
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                  I'm looking for opportunities to learn and grow as a software engineer. If you
                  have a role, a project or just a question, I'd be glad to hear from you.
                </p>
              </div>

              <ul className="grid min-w-0 grid-cols-1 gap-3">
                <li>
                  {profile.email ? (
                    <a href={`mailto:${profile.email}`} className={linkRowClass}>
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
                        <Mail className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                          Email
                        </span>
                        <span className="mt-0.5 block truncate text-base font-semibold text-foreground">
                          {profile.email}
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-electric" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className={`${rowClass} border-dashed`}>
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
                        <Mail className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                          Email · placeholder
                        </span>
                        <span className="mt-0.5 block truncate text-base font-semibold text-foreground/80">
                          your.email@example.com
                        </span>
                      </span>
                    </div>
                  )}
                </li>
                <li>
                  <a href={links.linkedin} target="_blank" rel="noreferrer noopener" className={linkRowClass}>
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-brand-soft text-foreground">
                      <FaLinkedinIn className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                        LinkedIn
                      </span>
                      <span className="mt-0.5 block truncate text-base font-semibold text-foreground">
                        linkedin.com/in/radhik-s
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-electric" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={links.github} target="_blank" rel="noreferrer noopener" className={linkRowClass}>
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-brand-soft text-foreground">
                      <FaGithub className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                        GitHub
                      </span>
                      <span className="mt-0.5 block truncate text-base font-semibold text-foreground">
                        github.com/Radhik5v3
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-electric" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
