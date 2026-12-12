/** Edits a host-owned note draft and delegates save and removal. */
import { Button } from "../../foundation/button/button.js";
import { SelectField } from "../../foundation/select-field/select-field.js";
import { TextArea } from "../../foundation/text-area/text-area.js";
import type { MarginNoteKind } from "../margin-notes/types.js";
import type { MarginNoteEditorProps } from "./types.js";

const kinds = [
  "Note",
  "Comment",
  "Source",
  "AI suggestion",
] as const satisfies readonly MarginNoteKind[];

/**
 * Show the available annotations and edit one draft.
 * @param props Notes for the current block, the current draft and host mutation callbacks.
 * @returns A form with category, text, save and removal controls.
 */
export function MarginNoteEditor({
  notes,
  draft,
  onDraftChange,
  onSave,
  onRemove,
}: MarginNoteEditorProps) {
  const className = "cu-writing-form";
  const optionsClassName = "cu-margin-note-options";
  const noteId = draft.id;
  return (
    <form
      className={className}
      onSubmit={(event) => {
        event.preventDefault();
        if (draft.text.trim()) {
          onSave();
        }
      }}
    >
      {notes.length > 0 && (
        <div className={optionsClassName} role="group" aria-label="Margin note choices">
          {notes.map(({ id, kind, text }) => (
            <Button
              key={id}
              type="button"
              variant="outline"
              size="xs"
              aria-pressed={id === draft.id}
              onClick={() => onDraftChange({ id, kind, text })}
            >
              <span>{text}</span>
            </Button>
          ))}
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => onDraftChange({ kind: "Note", text: "" })}
          >
            New note
          </Button>
        </div>
      )}
      <SelectField
        label="Type"
        options={kinds}
        value={draft.kind}
        onValueChange={(value) => {
          const kind = kinds.find((option) => option === value);
          if (kind) {
            onDraftChange({ ...draft, kind });
          }
        }}
      />
      <TextArea
        label="Note"
        rows={4}
        required
        value={draft.text}
        onValueChange={(text) => onDraftChange({ ...draft, text })}
      />
      {noteId && (
        <Button type="button" variant="destructive" onClick={() => onRemove(noteId)}>
          Remove note
        </Button>
      )}
      <Button type="submit" disabled={!draft.text.trim()}>
        Save note
      </Button>
    </form>
  );
}
