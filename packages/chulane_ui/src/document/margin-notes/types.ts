/** Notes and actions addressed by the host's stable note and block IDs. */
export type MarginNoteKind = "Note" | "Comment" | "Source" | "AI suggestion";

export type MarginNote = {
  id: string;
  blockId: string;
  kind: MarginNoteKind;
  text: string;
};

export type MarginNotesProps = {
  notes: readonly MarginNote[];
  onOpen: (note: MarginNote) => void;
  onJump: (blockId: string) => void;
};
