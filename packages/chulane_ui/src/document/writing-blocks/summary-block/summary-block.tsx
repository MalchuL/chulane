/** Label a summary draft whose content is supplied by the host. */
import { Sparkles } from "lucide-react";
import type { SummaryBlockProps } from "./types.js";

/**
 * Label a summary draft whose content is supplied by the host.
 * @param props Rendered content or an editor for the draft.
 * @returns A labeled summary block.
 */
export function SummaryBlock({ children }: SummaryBlockProps) {
  const className = "cu-writing-summary";
  return (
    <div className={className}>
      <header>
        <Sparkles aria-hidden /> AI summary draft
      </header>
      {children}
    </div>
  );
}
