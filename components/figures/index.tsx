import type { ComponentType } from "react";
import type { FigureId } from "@/content/types";
import { FrameNesting, GroupVsFrame, LayersOrder, ShapesToIcon } from "./basics";
import { ColorModels, FillStroke, PaletteRoles, SingleAccent } from "./color";
import { ChatListType, TypeLevers } from "./type";
import { FocalPoint, GridAnatomy, InnerOuter, IosList, ReadingOrder, SpacingScale } from "./layout";
import { AutoLayoutAnatomy, ButtonFamily, ComponentAnatomy, HugButtons, NestedLayouts } from "./system";

const FIGURES: Record<FigureId, ComponentType> = {
  "spacing-scale": SpacingScale,
  "inner-outer": InnerOuter,
  "grid-anatomy": GridAnatomy,
  "ios-list": IosList,
  "reading-order": ReadingOrder,
  "focal-point": FocalPoint,
  "auto-layout-anatomy": AutoLayoutAnatomy,
  "nested-layouts": NestedLayouts,
  "hug-buttons": HugButtons,
  "component-anatomy": ComponentAnatomy,
  "button-family": ButtonFamily,
  "layers-order": LayersOrder,
  "frame-nesting": FrameNesting,
  "group-vs-frame": GroupVsFrame,
  "shapes-to-icon": ShapesToIcon,
  "fill-stroke": FillStroke,
  "color-models": ColorModels,
  "palette-roles": PaletteRoles,
  "single-accent": SingleAccent,
  "type-levers": TypeLevers,
  "chat-list-type": ChatListType,
};

export function Figure({ id, caption }: { id: FigureId; caption?: string }) {
  const Component = FIGURES[id];
  return (
    <figure className="flex flex-col gap-3">
      <Component />
      {caption && <figcaption className="text-sm text-subtle">{caption}</figcaption>}
    </figure>
  );
}
