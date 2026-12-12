/** Render the source diagram as an ordered flow of labeled steps. */
import { ArrowRight } from "lucide-react";
import type { DiagramBlockProps } from "./types.js";

/**
 * Render the source diagram as an ordered flow of labeled steps.
 * @param props Steps in document order, parsed by the host.
 * @returns A flow diagram that wraps within the available width.
 */
export function DiagramBlock({ steps }: DiagramBlockProps) {
  const className = "cu-writing-diagram";
  return (
    <ol className={className} role="list" aria-label="Diagram">
      {steps.map((step, index) => (
        <li key={index}>
          {index > 0 && <ArrowRight aria-hidden />}
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}
