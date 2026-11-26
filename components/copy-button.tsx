"use client";

import { useState } from "react";
import { CheckIcon } from "./icons";

export function CopyText({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center gap-2 rounded-xl border border-border bg-surface py-2 pr-2 pl-4">
      <code className="min-w-0 flex-1 truncate font-sans font-medium text-fg">{text}</code>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          } catch {
            /* буфер обмена недоступен — текст можно выделить вручную */
          }
        }}
        className="flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-bg px-3 text-sm font-medium text-fg shadow-sm transition-colors hover:bg-surface-2"
      >
        {copied && <CheckIcon size={14} className="text-success" />}
        {copied ? "Скопировано" : "Копировать"}
      </button>
    </div>
  );
}
