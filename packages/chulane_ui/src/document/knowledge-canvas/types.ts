/** Slots for the writing surface and the surrounding knowledge tools. */
import type { ReactNode } from "react";

export type KnowledgeCanvasProps = {
  toolbar: ReactNode;
  children: ReactNode;
  minimap?: ReactNode;
  sectionRail?: ReactNode;
  outline?: ReactNode;
  graph?: ReactNode;
  notes?: ReactNode;
};
