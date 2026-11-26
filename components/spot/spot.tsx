"use client";

import { createContext, useContext } from "react";

export type Ctx = {
  isShown: (id: string) => boolean;
  numberOf: (id: string) => number;
  find: (id: string) => void;
};
export const SpotContext = createContext<Ctx | null>(null);

/** Область макета, в которой спрятана ошибка */
export function Spot({
  id,
  children,
  className = "",
  style,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ctx = useContext(SpotContext);
  if (!ctx) return <div className={className} style={style}>{children}</div>;
  const shown = ctx.isShown(id);
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={shown ? `Ошибка ${ctx.numberOf(id)} найдена` : "Проверить этот элемент"}
      onClick={(e) => {
        e.stopPropagation();
        ctx.find(id);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          ctx.find(id);
        }
      }}
      className={`${/\babsolute\b/.test(className) ? "" : "relative"} cursor-crosshair rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-[#2B59C3] ${className}`}
      style={style}
    >
      {children}
      {shown && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-lg border-2 border-[#C0392B]"
        >
          <span className="absolute -top-2.5 -right-2.5 flex size-5 items-center justify-center rounded-full bg-[#C0392B] text-[11px] font-semibold text-white">
            {ctx.numberOf(id)}
          </span>
        </span>
      )}
    </div>
  );
}

