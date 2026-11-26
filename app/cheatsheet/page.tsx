import type { Metadata } from "next";
import { KeyCombo } from "@/components/keys";
import { ShortcutTable } from "@/components/reference";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Горячие клавиши",
  description: "Горячие клавиши Figma из курса для Mac и Windows.",
};

export default function CheatsheetPage() {
  return (
    <Container className="py-12 sm:py-20">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Горячие клавиши</h1>
        <p className="mt-4 text-lg text-muted">
          Все сочетания из курса для Mac и Windows. Полный список прямо в Figma:{" "}
          <KeyCombo keys={["⌃", "⇧", "?"]} /> на Mac или <KeyCombo keys={["Ctrl", "Shift", "?"]} /> на
          Windows.
        </p>
        <p className="mt-3 text-sm text-subtle">⌘ — Command, ⌥ — Option, ⇧ — Shift, ⌃ — Control.</p>
      </div>
      <ShortcutTable />
    </Container>
  );
}
