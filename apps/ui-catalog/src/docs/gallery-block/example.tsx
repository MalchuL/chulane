/** Live GalleryBlock reference example. */
import { GalleryBlock, DocumentImage } from "@chulane/ui";

/**
 * Render sample data through the public component.
 * @returns The catalog preview.
 */
export default function Example() {
  return (
    <GalleryBlock>
      <DocumentImage src="/field-study.svg" alt="Elevation profile" caption="North ridge" />
    </GalleryBlock>
  );
}
