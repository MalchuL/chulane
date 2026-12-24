/** Live WritingGutter reference example. */
import { useState } from "react";
import { WritingGutter } from "@chulane/ui";

/**
 * Render sample data through the public component.
 * @returns The catalog preview.
 */
export default function Example() {
  const [action, setAction] = useState("");
  return (
    <>
      <WritingGutter
        hasNotes
        onInsert={() => setAction("Insert block")}
        onOpenNotes={() => setAction("Open annotations")}
        onAskAi={() => setAction("Ask AI")}
      />
      <output>{action}</output>
    </>
  );
}
