import { Download } from "lucide-react";
import { toast } from "sonner";

import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const base =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-input bg-secondary/50 px-6 text-sm font-semibold text-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/60 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Downloads the résumé once a file is set in the portfolio data; until then it says so. */
export function ResumeButton({ className }: { className?: string }) {
  const content = (
    <>
      <Download className="size-4" aria-hidden="true" />
      Download Resume
    </>
  );

  if (profile.resumeUrl) {
    return (
      <a
        href={profile.resumeUrl}
        download={profile.resumeFileName}
        className={cn(base, className)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={cn(base, className)}
      onClick={() =>
        toast("Résumé coming soon", {
          description: "The file is being finalised. Reach out on LinkedIn in the meantime.",
        })
      }
    >
      {content}
    </button>
  );
}
