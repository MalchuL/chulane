/** Host-owned draft and mutation callbacks for a single block's notes. */
import type { MarginNote } from "../margin-notes/types.js";

export type MarginNoteDraft = Pick<MarginNote, "kind" | "text"> & { id?: string };

export type MarginNoteEditorProps = {
  notes: readonly MarginNote[];
  draft: MarginNoteDraft;
  onDraftChange: (draft: MarginNoteDraft) => void;
  onSave: () => void;
  onRemove: (id: string) => void;
};
