import type { Metadata } from "next";
import { GlossaryList } from "@/components/reference";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Глоссарий",
  description: "Все термины курса: Frame, Auto Layout, контраст, шрифтовая шкала и другие.",
};

export default function GlossaryPage() {
  return (
    <Container className="py-12 sm:py-20">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Глоссарий</h1>
        <p className="mt-4 text-lg text-muted">
          Термины курса. Английское название — так, как оно написано в интерфейсе Figma.
        </p>
      </div>
      <GlossaryList />
    </Container>
  );
}
