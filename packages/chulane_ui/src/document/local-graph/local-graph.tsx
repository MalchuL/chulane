/** Shows the current page and the host-provided neighboring pages. */
import type { LocalGraphProps } from "./types.js";

/**
 * Display a local graph as a root label connected to readable page links.
 * @param props The root title, related pages and optional host routing handler.
 * @returns A named region with native links to related pages.
 */
export function LocalGraph({ title, pages, onLinkClick }: LocalGraphProps) {
  const panelClassName = "cu-knowledge-panel";
  const graphClassName = "cu-knowledge-graph";
  return (
    <section className={panelClassName} aria-label="Local graph">
      <h2>Local graph</h2>
      <div className={graphClassName}>
        <strong>{title}</strong>
        {pages.length ? (
          <ul role="list">
            {pages.map(({ href, title: pageTitle }) => (
              <li key={href}>
                <a href={href} onClick={(event) => onLinkClick?.(event, href)}>
                  {pageTitle}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p>Linked pages appear here.</p>
        )}
      </div>
    </section>
  );
}
