import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

import { links } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export const socials = [
  { name: "GitHub", href: links.github, handle: "Radhik5v3", Icon: FaGithub },
  { name: "LinkedIn", href: links.linkedin, handle: "radhik-s", Icon: FaLinkedinIn },
  { name: "LeetCode", href: links.leetcode, handle: "Radhik060", Icon: SiLeetcode },
] as const;

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {socials.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${name} profile`}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-secondary/40 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-electric/60 hover:text-foreground hover:shadow-glow-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Icon className="size-[18px]" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
