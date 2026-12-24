/** Live DocumentMinimap reference example. */
import { useState } from "react";
import { DocumentMinimap } from "@chulane/ui";

/**
 * Render sample data through the public component.
 * @returns The catalog preview.
 */
export default function Example() {
  const rows = [
    { id: "field", top: 30, height: 8, width: 0.6, kind: "heading" },
    { id: "chart", top: 290, height: 90, width: 1, kind: "image" },
  ] as const;
  const [top, setTop] = useState(0);
  return (
    <DocumentMinimap
      rows={rows}
      height={700}
      viewportHeight={240}
      viewportTop={top}
      onScrollTo={setTop}
    />
  );
}
