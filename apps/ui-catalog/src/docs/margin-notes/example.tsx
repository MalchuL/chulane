/** Live MarginNotes reference example. */
import { useState } from "react";
import { MarginNotes } from "@chulane/ui";

/**
 * Render sample data through the public component.
 * @returns The catalog preview.
 */
export default function Example() {
  const [action, setAction] = useState("");
  return (
    <>
      <MarginNotes
        notes={[
          { id: "note", blockId: "field", kind: "Comment", text: "Compare the morning visits." },
        ]}
        onOpen={() => setAction("Open note")}
        onJump={(id) => setAction("Jump to " + id)}
      />
      <output>{action}</output>
    </>
  );
}
