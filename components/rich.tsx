import { Fragment } from "react";
import type { ShortcutId } from "@/content/shortcuts";
import { shortcuts } from "@/content/shortcuts";
import { Keys } from "./keys";

const TOKEN =
  /(\*\*[^*]+\*\*|`[^`]+`|\[\[k:[a-z0-9-]+\]\]|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g;

/**
 * Мини-разметка для текстов уроков:
 * **жирный**, `Элемент интерфейса Figma`, [[k:id]] — клавиша, [текст](https://…)
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(TOKEN);
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-fg">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={i}
              className="rounded bg-surface-2 px-1.5 py-0.5 font-sans text-[0.9em] font-medium whitespace-nowrap text-fg"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("[[k:")) {
          const id = part.slice(4, -2);
          if (id in shortcuts) return <Keys key={i} id={id as ShortcutId} />;
          return <Fragment key={i}>{part}</Fragment>;
        }
        const link = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/.exec(part);
        if (link) {
          return (
            <a
              key={i}
              href={link[2]}
              target="_blank"
              rel="noreferrer"
              className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
            >
              {link[1]}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
