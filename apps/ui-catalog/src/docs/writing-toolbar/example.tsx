/** Live WritingToolbar reference example. */
import { useState } from "react";
import { WritingToolbar } from "@chulane/ui";
import type { WritingMode } from "@chulane/ui";

/**
 * Render sample data through the public component.
 * @returns The catalog preview.
 */
export default function Example() {
  const [mode, setMode] = useState<WritingMode>("Wide");
  const [visible, setVisible] = useState(true);
  return (
    <WritingToolbar
      mode={mode}
      onModeChange={setMode}
      tools={[{ id: "outline", label: "Floating outline", visible }]}
      onToolChange={(_, checked) => setVisible(checked)}
    />
  );
}
