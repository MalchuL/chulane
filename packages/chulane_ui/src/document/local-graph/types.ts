/** Related page links supplied by the host directory. */
import type { MouseEvent } from "react";

export type KnowledgePageLink = {
  title: string;
  href: string;
};

export type LocalGraphProps = {
  title: string;
  pages: readonly KnowledgePageLink[];
  onLinkClick?: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
};
