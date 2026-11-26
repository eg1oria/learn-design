import type { ComponentType } from "react";
import type { DemoId } from "@/content/types";
import { AlignPlayground } from "./align-playground";
import { ContrastChecker } from "./contrast-checker";
import { FigmaUiMap } from "./figma-ui-map";
import { PaletteBuilder } from "./palette-builder";
import { HierarchyToggle, ReadingComfort, TypeScaleDemo } from "./typography";
import { LayoutGridDemo, SpacingCard } from "./spacing";
import { GestaltDemo, SquintTest } from "./composition";
import { AutoLayoutDemo, HugFillFixed } from "./auto-layout";
import { MainInstanceDemo, VariantsDemo } from "./components";

const DEMOS: Record<DemoId, ComponentType> = {
  "spacing-card": SpacingCard,
  "layout-grid": LayoutGridDemo,
  gestalt: GestaltDemo,
  "squint-test": SquintTest,
  "auto-layout": AutoLayoutDemo,
  "hug-fill-fixed": HugFillFixed,
  "main-instance": MainInstanceDemo,
  variants: VariantsDemo,
  "figma-ui-map": FigmaUiMap,
  "align-playground": AlignPlayground,
  "contrast-checker": ContrastChecker,
  "palette-builder": PaletteBuilder,
  "hierarchy-toggle": HierarchyToggle,
  "type-scale": TypeScaleDemo,
  "reading-comfort": ReadingComfort,
};

export function Demo({ id }: { id: DemoId }) {
  const Component = DEMOS[id];
  return <Component />;
}
