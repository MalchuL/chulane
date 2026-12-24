/** Live DiagramBlock reference example. */
import { DiagramBlock } from "@chulane/ui";

/**
 * Render sample data through the public component.
 * @returns The catalog preview.
 */
export default function Example() {
  return <DiagramBlock steps={["Observation", "Comparison", "Hypothesis"]} />;
}
