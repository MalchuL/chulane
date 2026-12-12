/** Show a quotation with its attribution in reading order. */
import type { QuoteBlockProps } from "./types.js";

/**
 * Show a quotation with its attribution in reading order.
 * @param props Quoted content and an optional attribution.
 * @returns The quotation and its source.
 */
export function QuoteBlock({ children, attribution }: QuoteBlockProps) {
  const className = "cu-writing-quote";
  return (
    <figure className={className}>
      <blockquote>{children}</blockquote>
      {attribution && <figcaption>— {attribution}</figcaption>}
    </figure>
  );
}
