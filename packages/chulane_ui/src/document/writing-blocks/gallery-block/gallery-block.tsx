/** Lay out image figures with wrapping inside the document. */
import type { GalleryBlockProps } from "./types.js";

/**
 * Lay out image figures with wrapping inside the document.
 * @param props Host-provided figures, usually DocumentImage instances.
 * @returns A gallery in reading order.
 */
export function GalleryBlock({ children }: GalleryBlockProps) {
  const className = "cu-writing-gallery";
  return (
    <div className={className} role="group" aria-label="Gallery">
      {children}
    </div>
  );
}
