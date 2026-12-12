/** Keeps the writing surface mounted while adjacent tools change. */
import type { KnowledgeCanvasProps } from "./types.js";

/**
 * Lay out editing, navigation and context with responsive tool columns.
 * @param props The mounted editor, toolbar and currently enabled tools.
 * @returns The writing layout. The host controls the editor and panel visibility preferences.
 */
export function KnowledgeCanvas({
  toolbar,
  children,
  minimap,
  sectionRail,
  outline,
  graph,
  notes,
}: KnowledgeCanvasProps) {
  const canvasClassName = "cu-knowledge";
  const layoutClassName = "cu-knowledge-layout";
  const navigationClassName = "cu-knowledge-navigation";
  const editorClassName = "cu-knowledge-editor";
  const contextClassName = "cu-knowledge-context";
  return (
    <div className={canvasClassName}>
      {toolbar}
      <div className={layoutClassName}>
        {(minimap || sectionRail) && (
          <aside className={navigationClassName} aria-label="Document navigation">
            {minimap}
            {sectionRail}
          </aside>
        )}
        <div className={editorClassName}>{children}</div>
        {(outline || graph || notes) && (
          <aside className={contextClassName} aria-label="Document context">
            {outline}
            {graph}
            {notes}
          </aside>
        )}
      </div>
    </div>
  );
}
