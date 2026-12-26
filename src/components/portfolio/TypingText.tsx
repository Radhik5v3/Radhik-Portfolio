import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const TYPE_MS = 85;
const DELETE_MS = 45;
const HOLD_MS = 1600;

/** Types and erases each word in turn; a button stops it, and it stays still for reduced motion. */
export function TypingText({ words }: { words: readonly string[] }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [length, setLength] = useState(words[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const word = words[wordIndex] ?? "";

  useEffect(() => {
    if (!playing) return;
    let delay = deleting ? DELETE_MS : TYPE_MS;
    if (!deleting && length === word.length) delay = HOLD_MS;

    const id = setTimeout(() => {
      if (!deleting && length === word.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      } else {
        setLength((l) => l + (deleting ? -1 : 1));
      }
    }, delay);
    return () => clearTimeout(id);
  }, [playing, deleting, length, word, words.length]);

  return (
    <span className="inline-flex items-center gap-3">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true" className="inline-flex items-center">
        <span className="text-gradient font-semibold" data-testid="typing-text">
          {word.slice(0, length)}
        </span>
        <span className="ml-1 inline-block h-[1.1em] w-[2px] translate-y-[1px] bg-electric animate-caret" />
      </span>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-electric/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {playing ? (
          <Pause className="size-3" aria-hidden="true" />
        ) : (
          <Play className="size-3" aria-hidden="true" />
        )}
        <span className="sr-only">{playing ? "Pause typing animation" : "Play typing animation"}</span>
      </button>
    </span>
  );
}
