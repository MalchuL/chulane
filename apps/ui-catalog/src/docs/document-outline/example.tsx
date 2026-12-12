/** Live DocumentOutline reference example. */
import { useState } from "react";
import { DocumentOutline } from "@chulane/ui";

/**
 * Render sample data through the public component.
 * @returns The catalog preview.
 */
export default function Example() {
  const headings = [
    { id: "field", title: "Field notes", level: 2 },
    { id: "samples", title: "Samples", level: 3 },
  ];
  const [active, setActive] = useState("field");
  return <DocumentOutline headings={headings} activeId={active} onJump={setActive} />;
}
