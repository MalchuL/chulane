/** Show or collapse child blocks using the host’s expansion state. */
import { useId } from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "../../../foundation/button/button.js";
import type { ToggleBlockProps } from "./types.js";

/**
 * Show or collapse child blocks using the host’s expansion state.
 * @param props Section title, child blocks and the expansion callback.
 * @returns A disclosure with a keyboard-accessible trigger.
 */
export function ToggleBlock({ title, children, expanded, onExpandedChange }: ToggleBlockProps) {
  const className = "cu-writing-toggle";
  const contentId = useId();
  return (
    <div className={className}>
      <Button
        type="button"
        variant="ghost"
        aria-expanded={expanded}
        aria-controls={contentId}
        onClick={() => onExpandedChange(!expanded)}
      >
        <ChevronRight data-icon="inline-start" aria-hidden />
        {title}
      </Button>
      <div id={contentId} hidden={!expanded}>
        {children}
      </div>
    </div>
  );
}
