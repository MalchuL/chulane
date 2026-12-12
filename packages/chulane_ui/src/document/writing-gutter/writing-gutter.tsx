/** Renders the optional writing actions supplied by a block's host. */
import { MessageSquareText, Plus, Sparkles } from "lucide-react";
import { ButtonGroup } from "../../foundation/button-group/button-group.js";
import { IconButton } from "../../foundation/icon-button/icon-button.js";
import type { WritingGutterProps } from "./types.js";

/**
 * Offer writing actions for the current block occurrence.
 * @param props Available actions and whether the block has margin notes.
 * @returns Named icon buttons. The host places them next to its own drag handle.
 */
export function WritingGutter({ hasNotes, onInsert, onOpenNotes, onAskAi }: WritingGutterProps) {
  const askAiIconClassName = "cu-writing-gutter-ai-icon";
  return (
    <ButtonGroup label="Block writing actions">
      {onInsert && (
        <IconButton label="Insert block below" onClick={onInsert}>
          <Plus aria-hidden />
        </IconButton>
      )}
      {onOpenNotes && (
        <IconButton
          label={hasNotes ? "Edit margin notes" : "Add margin note"}
          variant={hasNotes ? "secondary" : "ghost"}
          onClick={onOpenNotes}
        >
          <MessageSquareText aria-hidden />
        </IconButton>
      )}
      {onAskAi && (
        <IconButton label="Ask AI about block" onClick={onAskAi}>
          <Sparkles className={askAiIconClassName} aria-hidden />
        </IconButton>
      )}
    </ButtonGroup>
  );
}
