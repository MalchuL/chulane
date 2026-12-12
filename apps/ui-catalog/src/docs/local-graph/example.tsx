/** Live LocalGraph reference example. */
import { LocalGraph } from "@chulane/ui";

/**
 * Render sample data through the public component.
 * @returns The catalog preview.
 */
export default function Example() {
  return (
    <LocalGraph
      title="Field notes"
      pages={[{ title: "Research workspace", href: "/examples/knowledge-workspace" }]}
    />
  );
}
