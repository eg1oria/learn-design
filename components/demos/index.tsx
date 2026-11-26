import type { ComponentType } from "react";
import type { DemoId } from "@/content/types";
import { AlignPlayground } from "./align-playground";
import { ContrastChecker } from "./contrast-checker";
import { FigmaUiMap } from "./figma-ui-map";
import { PaletteBuilder } from "./palette-builder";
import { HierarchyToggle, ReadingComfort, TypeScaleDemo } from "./typography";

const DEMOS: Record<DemoId, ComponentType> = {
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
