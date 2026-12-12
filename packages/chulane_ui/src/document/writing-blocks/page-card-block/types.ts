/** Host input for PageCardBlock. */
import type { MouseEventHandler } from "react";

export type PageCardBlockProps = {
  title: string;
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};
