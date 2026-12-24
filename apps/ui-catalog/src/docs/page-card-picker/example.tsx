/** Live PageCardPicker reference example. */
import { useState } from "react";
import { PageCardPicker } from "@chulane/ui";

/**
 * Render sample data through the public component.
 * @returns The catalog preview.
 */
export default function Example() {
  const [value, setValue] = useState("");
  const [inserted, setInserted] = useState("");
  return (
    <>
      <PageCardPicker
        pages={[{ href: "/examples/document-editor", title: "Field notes" }]}
        value={value}
        onValueChange={setValue}
        onInsert={(page) => setInserted(page.title)}
      />
      <output>{inserted}</output>
    </>
  );
}
