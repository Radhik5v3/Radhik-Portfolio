import { Code2, Lightbulb, Rocket } from "lucide-react";


import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const pillars = [
  {
    Icon: Code2,
    title: "Java at the core",
    text: "Writing clean, object-oriented code and understanding why it works.",
  },
  {
    Icon: Lightbulb,
    title: "Problem solving",
    text: "Breaking a problem down until the solution becomes simple.",
  },
  {
    Icon: Rocket,
    title: "Practical projects",
    text: "Turning classroom concepts into programs people can actually run.",
  },
];

export function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" eyebrow="About me" title="A developer in the making, building one project at a time." />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
          <Reveal className="glass min-w-0 rounded-3xl p-7 sm:p-10">
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                I'm <span className="font-semibold text-foreground">Radhik Sapalapalli</span>, a
                third-year Computer Science and Engineering student at Srinivasa Ramanujan Institute of
                Technology, Anantapur, with a strong interest in software development.
              </p>
              <p>
                Java is the language I enjoy most. I like the discipline of object-oriented design
                and the satisfaction of watching a well-structured program come together. Alongside
                it, I work with C, HTML, CSS and SQL to round out my foundation.
              </p>
              <p>
                I learn best by building. Each project I take on, from console games in C to a
                web-based management system, is a chance to sharpen my problem-solving and write
                code that is a little better than the last. I'm working towards a career as a
                software engineer where I can keep learning and contribute to real products.
              </p>
            </div>

            <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-border pt-7 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Degree
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold text-foreground">
                  B.Tech · CSE
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Currently
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold text-foreground">
                  3rd Year
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Focus
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold text-foreground">
                  Java development
                </dd>
              </div>
            </dl>
          </Reveal>

          <ul className="grid min-w-0 grid-cols-1 gap-4">
            {pillars.map(({ Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 110} className="h-full">
                  <div className="glass glass-hover flex h-full items-center gap-5 rounded-2xl p-6 sm:p-7">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-brand-soft text-electric">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
