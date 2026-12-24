/** Composes the adapted writing workspace with in-memory catalog data. */
import { useState } from "react";
import {
  Button,
  Dialog,
  DocumentMinimap,
  DocumentOutline,
  KnowledgeCanvas,
  LocalGraph,
  MarginNoteEditor,
  MarginNotes,
  PageCardPicker,
  WritingToolbar,
} from "@chulane/ui";
import type { WritingMode } from "@chulane/ui";
import { headings, pages, tools } from "./demo-data";
import { useDemoBlockActions, useDemoNavigation } from "./hooks";
import { WritingDocument } from "./writing-document";

/**
 * Host the knowledge tools and keep the writing surface mounted on layout changes.
 * @returns The interactive knowledge canvas example.
 */
export function KnowledgeCanvasExample() {
  const viewportClassName = "catalog-writing-viewport";
  const [mode, setMode] = useState<WritingMode>("Wide");
  const [hidden, setHidden] = useState<string[]>([]);
  const { viewport, content, geometry, scrollTop, setScrollTop, active, jump } =
    useDemoNavigation();
  const {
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
  } = useDemoBlockActions();
  const wide = mode === "Wide";
  /** Check whether a tool is enabled by the host's preferences.
   * @param id The tool identifier.
   * @returns Whether to show the tool when its layout supports it.
   */
  const visible = (id: string) => !hidden.includes(id);
  let dialogTitle = "Margin notes";
  if (overlay === "page") {
    dialogTitle = "Link a page";
  } else if (overlay === "ai") {
    dialogTitle = "Ask AI about block";
  }
  const blockNotes = notes.filter(({ blockId }) => blockId === "observations");

  const toolbar = (
    <WritingToolbar
      mode={mode}
      onModeChange={setMode}
      tools={tools.map(([id, label]) => ({ id, label, visible: visible(id) }))}
      onToolChange={(id, enabled) =>
        setHidden((previous) =>
          enabled ? previous.filter((item) => item !== id) : [...previous, id],
        )
      }
    />
  );

  return (
    <>
      <KnowledgeCanvas
        toolbar={toolbar}
        minimap={
          wide &&
          visible("minimap") && (
            <DocumentMinimap
              {...geometry}
              viewportTop={scrollTop}
              onScrollTo={(top) => viewport.current?.scrollTo({ top })}
            />
          )
        }
        sectionRail={
          wide &&
          visible("sections") && (
            <DocumentOutline headings={headings} activeId={active} onJump={jump} rail />
          )
        }
        outline={
          mode !== "Focus" &&
          visible("outline") && (
            <DocumentOutline headings={headings} activeId={active} onJump={jump} />
          )
        }
        graph={
          wide &&
          visible("graph") && <LocalGraph title="North ridge fieldwork" pages={linkedPages} />
        }
        notes={
          wide && visible("notes") && <MarginNotes notes={notes} onOpen={openNotes} onJump={jump} />
        }
      >
        <div
          ref={viewport}
          className={viewportClassName}
          data-cu-scroll
          role="region"
          aria-label="Writing document"
          tabIndex={0}
          onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
        >
          <WritingDocument
            contentRef={content}
            gutter={mode !== "Focus" && visible("gutter")}
            hasNotes={blockNotes.length > 0}
            onOpenNotes={() => openNotes(blockNotes[0])}
            onInsert={() => {
              setPageHref("");
              setOverlay("page");
            }}
            onAskAi={() => setOverlay("ai")}
            linkedPages={linkedPages}
          />
        </div>
      </KnowledgeCanvas>
      <Dialog
        title={dialogTitle}
        open={overlay !== undefined}
        onOpenChange={(next) => {
          if (!next) {
            setOverlay(undefined);
          }
        }}
      >
        {overlay === "page" && (
          <PageCardPicker
            pages={pages.filter((page) => !linkedPages.some(({ href }) => href === page.href))}
            value={pageHref}
            onValueChange={setPageHref}
            onInsert={(page) => {
              setLinkedPages([...linkedPages, page]);
              setOverlay(undefined);
            }}
          />
        )}
        {overlay === "notes" && (
          <MarginNoteEditor
            notes={blockNotes}
            draft={draft}
            onDraftChange={setDraft}
            onSave={saveNote}
            onRemove={(id) => {
              setNotes(notes.filter((note) => note.id !== id));
              setOverlay(undefined);
            }}
          />
        )}
        {overlay === "ai" && (
          <Button asChild>
            <a href="/examples/agent-review">Open workspace agent</a>
          </Button>
        )}
      </Dialog>
    </>
  );
}
