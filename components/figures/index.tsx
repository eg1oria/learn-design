import type { ComponentType } from "react";
import type { FigureId } from "@/content/types";
import { FrameNesting, GroupVsFrame, LayersOrder, ShapesToIcon } from "./basics";
import { ColorModels, FillStroke, PaletteRoles, SingleAccent } from "./color";
import { ChatListType, TypeLevers } from "./type";

const FIGURES: Record<FigureId, ComponentType> = {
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
