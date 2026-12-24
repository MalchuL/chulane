/** Host input for ToggleBlock. */
import type { ReactNode } from "react";

export type ToggleBlockProps = {
  title: string;
  children: ReactNode;
  expanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
};
