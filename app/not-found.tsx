import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-medium text-subtle">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Такой страницы нет</h1>
      <p className="mt-3 text-muted">Возможно, этот урок ещё не открыт.</p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-lg bg-accent px-4 py-2 font-medium text-accent-fg hover:bg-accent-hover"
      >
        К карте курса
      </Link>
    </Container>
  );
}
