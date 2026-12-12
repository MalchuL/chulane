/** Live KnowledgeCanvas reference example. */
import { useState } from "react";
import { KnowledgeCanvas, DocumentSurface, WritingToolbar } from "@chulane/ui";
import type { WritingMode } from "@chulane/ui";

/**
 * Render sample data through the public component.
 * @returns The catalog preview.
 */
export default function Example() {
  const [mode, setMode] = useState<WritingMode>("Wide");
  return (
    <KnowledgeCanvas
      toolbar={
        <WritingToolbar mode={mode} onModeChange={setMode} tools={[]} onToolChange={() => {}} />
      }
      outline={mode !== "Focus" && <p>Observations and findings</p>}
    >
      <DocumentSurface heading="Field notes">
        <p>Observations from the coast.</p>
      </DocumentSurface>
    </KnowledgeCanvas>
  );
}
