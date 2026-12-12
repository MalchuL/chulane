/** Live MarginNoteEditor reference example. */
import { useState } from "react";
import { MarginNoteEditor } from "@chulane/ui";
import type { MarginNoteDraft } from "@chulane/ui";

/**
 * Render sample data through the public component.
 * @returns The catalog preview.
 */
export default function Example() {
  const [draft, setDraft] = useState<MarginNoteDraft>({ kind: "Note", text: "" });
  const [saved, setSaved] = useState("");
  return (
    <>
      <MarginNoteEditor
        notes={[]}
        draft={draft}
        onDraftChange={setDraft}
        onSave={() => setSaved(draft.text)}
        onRemove={() => {}}
      />
      <output>{saved}</output>
    </>
  );
}
