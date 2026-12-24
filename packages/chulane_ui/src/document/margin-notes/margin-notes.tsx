/** Presents annotated blocks as a document-context panel. */
import { ArrowUpRight } from "lucide-react";
import { Button } from "../../foundation/button/button.js";
import { IconButton } from "../../foundation/icon-button/icon-button.js";
import type { MarginNotesProps } from "./types.js";

/**
 * Show the document’s annotations in the order supplied by the host.
 * @param props Notes and actions to edit one or jump to its block.
 * @returns A named margin notes region with access to source URLs.
 */
export function MarginNotes({ notes, onOpen, onJump }: MarginNotesProps) {
  const panelClassName = "cu-knowledge-panel cu-knowledge-notes";
  return (
    <section className={panelClassName} aria-label="Margin notes">
      <h2>Margin notes</h2>
      {notes.length === 0 && <p>No margin notes.</p>}
      {notes.map((note) => {
        const isSourceLink = note.kind === "Source" && /^https?:\/\/\S+$/i.test(note.text);
        return (
          <article key={`${note.blockId}:${note.id}`}>
            <header>
              <span>{note.kind}</span>
              <IconButton label="Jump to annotated block" onClick={() => onJump(note.blockId)}>
                <ArrowUpRight aria-hidden />
              </IconButton>
            </header>
            {isSourceLink && (
              <a href={note.text} target="_blank" rel="noreferrer">
                {note.text}
              </a>
            )}
            <Button
              variant="ghost"
              onClick={() => onOpen(note)}
              aria-label={`Edit note: ${note.text}`}
            >
              {isSourceLink ? "Edit source" : note.text}
            </Button>
          </article>
        );
      })}
    </section>
  );
}
