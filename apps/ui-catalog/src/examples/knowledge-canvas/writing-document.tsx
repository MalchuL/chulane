/** Sample reading surface composed from individually reusable writing blocks. */
import { useState } from "react";
import type { Ref } from "react";
import {
  CalloutBlock,
  ColumnsBlock,
  DiagramBlock,
  DividerBlock,
  DocumentImage,
  DocumentSurface,
  GalleryBlock,
  PageCardBlock,
  QuoteBlock,
  SummaryBlock,
  ToggleBlock,
  WritingGutter,
} from "@chulane/ui";
import type { KnowledgePageLink } from "@chulane/ui";

type WritingDocumentProps = {
  contentRef: Ref<HTMLDivElement>;
  gutter: boolean;
  hasNotes: boolean;
  onOpenNotes: () => void;
  onInsert: () => void;
  onAskAi: () => void;
  linkedPages: readonly KnowledgePageLink[];
};

/**
 * Render the sample page and let the demo host open tools for its first block.
 * @param props Geometry ref, gutter actions and inserted page links.
 * @returns Writing blocks inside the shared document surface.
 */
export function WritingDocument({
  contentRef,
  gutter,
  hasNotes,
  onOpenNotes,
  onInsert,
  onAskAi,
  linkedPages,
}: WritingDocumentProps) {
  const fieldworkClassName = "catalog-fieldwork";
  const [expanded, setExpanded] = useState(false);
  return (
    <DocumentSurface heading="North ridge fieldwork">
      <div ref={contentRef} className={fieldworkClassName}>
        <p>
          We reached the saddle just as the sun cleared the eastern peaks. The valley was still full
          of mist, but the first patches of frost had already melted on the south slope.
        </p>
        <GalleryBlock>
          <DocumentImage
            src="/north-ridge.webp"
            alt="Sunrise over the forested valley below the north ridge"
            caption="Looking east from the saddle"
          />
          <DocumentImage
            src="/field-study.svg"
            alt="Elevation profile of the north ridge"
            caption="Elevation along the trail"
          />
        </GalleryBlock>
        <h2 id="observations">Observations</h2>
        {gutter && (
          <WritingGutter
            hasNotes={hasNotes}
            onOpenNotes={onOpenNotes}
            onInsert={onInsert}
            onAskAi={onAskAi}
          />
        )}
        <CalloutBlock title="On the next survey">
          Record the light and the prevailing wind at the same point on each visit.
        </CalloutBlock>
        {linkedPages.map((page) => (
          <PageCardBlock key={page.href} {...page} />
        ))}
        <QuoteBlock attribution="Field notebook">At dusk the ridge fell silent.</QuoteBlock>
        <DividerBlock />
        <h2 id="connections">Connections</h2>
        <DiagramBlock steps={["Field observation", "Site comparison", "Working hypothesis"]} />
        <ColumnsBlock>
          <div>
            <h3>North slope</h3>
            <p>Wind exposure increased above the tree line.</p>
          </div>
          <div>
            <h3>South slope</h3>
            <p>The sheltered slope held its warmth into the evening.</p>
          </div>
        </ColumnsBlock>
        <SummaryBlock>Wind exposure may account for the differences between samples.</SummaryBlock>
        <DividerBlock />
        <h2 id="next-visit">Next visit</h2>
        <ToggleBlock title="Further reading" expanded={expanded} onExpandedChange={setExpanded}>
          <p>Compare the morning and evening observations.</p>
        </ToggleBlock>
      </div>
    </DocumentSurface>
  );
}
