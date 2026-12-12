/** Host-owned page selection for inserting a linked page card. */
import type { KnowledgePageLink } from "../local-graph/types.js";

export type PageCardPickerProps = {
  pages: readonly KnowledgePageLink[];
  value: string;
  onValueChange: (href: string) => void;
  onInsert: (page: KnowledgePageLink) => void;
};
