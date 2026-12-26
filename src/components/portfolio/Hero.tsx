import { ArrowDown, ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";

import { profile } from "@/data/portfolio";

import { ResumeButton } from "./ResumeButton";
import { SocialLinks } from "./SocialLinks";
import { TypingText } from "./TypingText";

const rise = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;

function CodeCard() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-brand-soft blur-3xl"
      />
      <div className="glass relative overflow-hidden rounded-3xl animate-float">
        <div className="flex items-center gap-2 border-b border-border px-5 py-3.5">
          <span className="size-3 rounded-full bg-destructive/70" />
          <span className="size-3 rounded-full bg-chart-5/70" />
          <span className="size-3 rounded-full bg-electric/70" />
          <span className="ml-3 truncate font-mono text-xs text-muted-foreground">
            Radhik.java
          </span>
        </div>
        <pre
          aria-label="A short Java class describing Radhik"
          className="overflow-x-auto px-5 py-6 font-mono text-[12.5px] leading-7 text-foreground/90 sm:text-sm"
        >
          <code>
            <span className="text-violet">public class</span>{" "}
            <span className="text-electric">Radhik</span> {"{\n\n"}
            {"  "}
            <span className="text-violet">String</span> role ={" "}
            <span className="text-chart-5">"Java Developer"</span>;{"\n"}
            {"  "}
            <span className="text-violet">String</span> degree ={" "}
            <span className="text-chart-5">"B.Tech CSE"</span>;{"\n"}
            {"  "}
            <span className="text-violet">int</span> year ={" "}
            <span className="text-chart-4">3</span>;{"\n\n"}
            {"  "}
            <span className="text-violet">String</span>[] skills = {"{\n"}
            {"    "}
            <span className="text-chart-5">"Java"</span>,{" "}
            <span className="text-chart-5">"C"</span>,{" "}
            <span className="text-chart-5">"HTML"</span>,{"\n"}
            {"    "}
            <span className="text-chart-5">"CSS"</span>,{" "}
            <span className="text-chart-5">"SQL"</span>
            {"\n  };\n\n"}
            {"  "}
            <span className="text-violet">void</span>{" "}
            <span className="text-electric">build</span>() {"{\n"}
            {"    "}
            <span className="text-muted-foreground">// learn, solve, ship</span>
            {"\n    "}solveProblems();{"\n  }\n}"}
          </code>
        </pre>
      </div>

      <div className="glass absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-2xl px-4 py-3 animate-float-slow sm:flex">
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-chart-5 opacity-60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-chart-5" />
        </span>
        <span className="text-xs font-medium text-foreground">Open to opportunities</span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="orb -left-24 top-10 size-[26rem] bg-violet/35 animate-float-slow" />
        <div className="orb -right-24 top-1/3 size-[30rem] bg-electric/25 animate-float" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-background" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
        <div className="min-w-0">
          <p
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-4 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur-md animate-rise"
            style={rise(0)}
          >
            <span className="size-1.5 rounded-full bg-gradient-brand" aria-hidden="true" />
            3rd-year CSE student
          </p>

          <h1
            className="mt-6 text-5xl font-semibold leading-[1.02] text-foreground sm:text-6xl lg:text-7xl animate-rise"
            style={rise(90)}
          >
            Hi, I'm <span className="text-gradient">{profile.firstName}.</span>
          </h1>

          <p
            className="mt-5 font-display text-xl text-foreground/90 sm:text-2xl animate-rise"
            style={rise(180)}
          >
            <span className="text-muted-foreground">I'm a </span>
            <TypingText words={profile.roles} />
          </p>

          <p
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg animate-rise"
            style={rise(270)}
          >
            {profile.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 animate-rise" style={rise(360)}>
            <a
              href="#projects"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-brand px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View My Projects
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <ResumeButton />
          </div>

          <div className="mt-10 flex items-center gap-5 animate-rise" style={rise(450)}>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-muted-foreground">
              Find me on
            </span>
            <span className="h-px w-8 bg-border" aria-hidden="true" />
            <SocialLinks />
          </div>
        </div>

        <div className="min-w-0 animate-rise" style={rise(300)}>
          <CodeCard />
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring md:inline-flex"
      >
        Scroll
        <ArrowDown className="size-3.5 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
