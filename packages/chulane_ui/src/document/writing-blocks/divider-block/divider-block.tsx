/** Separate two document sections with the writing surface’s diamond marker. */
import { Separator } from "../../../foundation/separator/separator.js";
import type { DividerBlockProps } from "./types.js";

/**
 * Separate two document sections with the writing surface’s diamond marker.
 * @param props An optional decorative flag, forwarded to the shared separator.
 * @returns A themed horizontal divider.
 */
export function DividerBlock({ decorative }: DividerBlockProps) {
  const className = "cu-writing-divider";
  return <Separator className={className} decorative={decorative} />;
}
