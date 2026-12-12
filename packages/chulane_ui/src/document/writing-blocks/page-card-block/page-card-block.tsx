/** Show a linked page as a card using native link navigation. */
import { ArrowUpRight, FileText } from "lucide-react";
import type { PageCardBlockProps } from "./types.js";

/**
 * Show a linked page as a card using native link navigation.
 * @param props The page title, href and an optional host link handler.
 * @returns A keyboard-accessible page link.
 */
export function PageCardBlock({ title, href, onClick }: PageCardBlockProps) {
  const className = "cu-writing-page-card";
  return (
    <a className={className} href={href} onClick={onClick}>
      <FileText aria-hidden />
      <span>{title}</span>
      <ArrowUpRight aria-hidden />
    </a>
  );
}
