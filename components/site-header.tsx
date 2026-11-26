import Link from "next/link";
import { NavLink } from "./nav-link";

const NAV = [
  { href: "/", label: "Курс" },
  { href: "/project", label: "Проект" },
  { href: "/glossary", label: "Глоссарий" },
  { href: "/cheatsheet", label: "Клавиши" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:h-16 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-0">
        <Link
          href="/"
          className="flex items-center gap-2 self-start text-base font-semibold tracking-tight sm:self-auto"
        >
          <Logo />
          Figma с нуля
        </Link>
        <nav aria-label="Основная навигация" className="-mx-2">
          <ul className="flex gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="9" height="9" rx="2" fill="var(--accent)" />
      <rect
        x="13"
        y="2"
        width="9"
        height="9"
        rx="4.5"
        fill="none"
        stroke="var(--fg)"
        strokeWidth="2"
      />
      <rect
        x="2"
        y="13"
        width="9"
        height="9"
        rx="2"
        fill="none"
        stroke="var(--fg)"
        strokeWidth="2"
      />
      <rect x="13" y="13" width="9" height="9" rx="2" fill="var(--fg)" />
    </svg>
  );
}
