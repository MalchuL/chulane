/** Presents headings as an outline or compact section markers. */
import { Button } from "../../foundation/button/button.js";
import { IconButton } from "../../foundation/icon-button/icon-button.js";
import type { DocumentOutlineProps } from "./types.js";

/**
 * Render a named heading target for every document heading.
 * @param props The headings, current target, jump command and optional rail presentation.
 * @returns Outline navigation, or no rail when there are no targets.
 */
export function DocumentOutline({
  headings,
  activeId,
  onJump,
  rail = false,
}: DocumentOutlineProps) {
  if (rail && !headings.length) {
    return null;
  }
  const railClassName = "cu-knowledge-rail";
  const outlineClassName = "cu-knowledge-panel cu-knowledge-outline";
  const markerClassName = "cu-knowledge-marker";
  return (
    <nav
      className={rail ? railClassName : outlineClassName}
      aria-label={rail ? "Section rail" : "Document outline"}
    >
      {!rail && <h2>Outline</h2>}
      {!headings.length && <p>Headings appear here as you write.</p>}
      {headings.map(({ id, title, level }) => {
        const current = id === activeId ? "location" : undefined;
        if (rail) {
          return (
            <IconButton key={id} label={title} aria-current={current} onClick={() => onJump(id)}>
              <span className={markerClassName} aria-hidden />
            </IconButton>
          );
        }
        return (
          <Button
            key={id}
            variant="ghost"
            aria-current={current}
            style={{
              paddingInlineStart: `calc(var(--ui-sm) + ${Math.max(0, level - 1)} * var(--ui-sm))`,
            }}
            onClick={() => onJump(id)}
          >
            {title}
          </Button>
        );
      })}
    </nav>
  );
}
