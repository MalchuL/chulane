/** Reads the demo document geometry used by the minimap and heading navigation. */
import { useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import type {
  DocumentMinimapRow,
  KnowledgePageLink,
  MarginNote,
  MarginNoteDraft,
} from "@chulane/ui";

import { initialNotes, pages } from "./demo-data";

const emptyGeometry: { rows: DocumentMinimapRow[]; height: number; viewportHeight: number } = {
  rows: [],
  height: 0,
  viewportHeight: 0,
};

/**
 * Re-measure top-level document rows after the demo editor or its content changes size.
 * @param viewport Ref to the editor's scroll viewport.
 * @param content Ref to the direct parent of the measured blocks.
 * @returns Minimap rows and the scrollable and visible heights.
 */
function useDemoGeometry(
  viewport: RefObject<HTMLDivElement | null>,
  content: RefObject<HTMLDivElement | null>,
) {
  const [geometry, setGeometry] = useState(emptyGeometry);
  useLayoutEffect(() => {
    const scroller = viewport.current;
    const blocks = content.current;
    if (!scroller || !blocks) {
      return;
    }
    /**
     * Read geometry relative to the scroll viewport.
     * @returns No value after replacing the current measurements.
     */
    const measure = () => {
      const origin = scroller.getBoundingClientRect().top - scroller.scrollTop;
      const contentWidth = Math.max(1, blocks.getBoundingClientRect().width);
      const rows: DocumentMinimapRow[] = Array.from(blocks.children, (element, index) => {
        const row = element.getBoundingClientRect();
        let kind: DocumentMinimapRow["kind"] = "text";
        if (element.matches("h2")) {
          kind = "heading";
        } else if (element.querySelector("img")) {
          kind = "image";
        }
        return {
          id: element.id || String(index),
          top: row.top - origin,
          height: kind === "image" ? row.height : Math.min(row.height, 9),
          width: kind === "heading" ? 0.48 : Math.min(1, row.width / contentWidth),
          kind,
        };
      });
      setGeometry({ rows, height: scroller.scrollHeight, viewportHeight: scroller.clientHeight });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    observer.observe(blocks);
    measure();
    return () => observer.disconnect();
  }, [viewport, content]);
  return geometry;
}

/**
 * Track scrolling, measured rows and an explicitly selected heading when the viewport clamps a jump.
 * @returns Refs and callbacks for the demo writing viewport.
 */
export function useDemoNavigation() {
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const geometry = useDemoGeometry(viewport, content);
  const [scrollTop, setScrollTop] = useState(0);
  const [selection, setSelection] = useState<{ id: string; top: number }>();
  const currentHeading = geometry.rows
    .filter((row) => row.kind === "heading" && row.top <= scrollTop + 80)
    .at(-1);
  const active =
    selection?.top === scrollTop ? selection.id : (currentHeading?.id ?? "observations");

  /**
   * Scroll to a heading or annotation, keeping the requested target active at the document end.
   * @param id The element ID in the demo document.
   * @returns No value after updating the viewport.
   */
  function jump(id: string) {
    const target = content.current?.querySelector("#" + CSS.escape(id));
    const scroller = viewport.current;
    if (!target || !scroller) {
      return;
    }
    scroller.scrollBy({
      top: target.getBoundingClientRect().top - scroller.getBoundingClientRect().top,
    });
    setSelection({ id, top: scroller.scrollTop });
    setScrollTop(scroller.scrollTop);
  }

  return { viewport, content, geometry, scrollTop, setScrollTop, active, jump };
}

/**
 * Own the sample block's page links and margin notes in local React state.
 * @returns Demo data and the operations supplied to the writing tools.
 */
export function useDemoBlockActions() {
  const [notes, setNotes] = useState(initialNotes);
  const [draft, setDraft] = useState<MarginNoteDraft>({ kind: "Note", text: "" });
  const [overlay, setOverlay] = useState<"notes" | "page" | "ai">();
  const [pageHref, setPageHref] = useState("");
  const [linkedPages, setLinkedPages] = useState<KnowledgePageLink[]>([pages[0]]);

  /** Open an existing note or initialize a new draft for the sample block.
   * @param note The annotation to edit, if one is selected.
   * @returns No value after opening the note editor.
   */
  function openNotes(note?: MarginNote) {
    setDraft(note ?? { kind: "Note", text: "" });
    setOverlay("notes");
  }

  /** Save the draft to the local sample document and close the editor.
   * @returns No value after updating the notes.
   */
  function saveNote() {
    const note = {
      ...draft,
      text: draft.text.trim(),
      id: draft.id ?? crypto.randomUUID(),
      blockId: "observations",
    };
    setNotes((previous) =>
      draft.id ? previous.map((item) => (item.id === draft.id ? note : item)) : [...previous, note],
    );
    setOverlay(undefined);
  }

  return {
    notes,
    setNotes,
    draft,
    setDraft,
    overlay,
    setOverlay,
    pageHref,
    setPageHref,
    linkedPages,
    setLinkedPages,
    openNotes,
    saveNote,
  };
}
