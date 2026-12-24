/** Live ToggleBlock reference example. */
import { useState } from "react";
import { ToggleBlock } from "@chulane/ui";

/**
 * Render sample data through the public component.
 * @returns The catalog preview.
 */
export default function Example() {
  const [expanded, setExpanded] = useState(false);
  return (
    <ToggleBlock title="Further reading" expanded={expanded} onExpandedChange={setExpanded}>
      Compare the two observations.
    </ToggleBlock>
  );
}
