/** Shows host-supplied document geometry and requests movement in its viewport. */
import type { DocumentMinimapProps } from "./types.js";

/**
 * Render a compressed document preview with a native vertical range control.
 * @param props Measured document geometry, visible window and host scrolling callback.
 * @returns An accessible document minimap.
 */
export function DocumentMinimap({
  rows,
  height,
  viewportTop,
  viewportHeight,
  onScrollTo,
}: DocumentMinimapProps) {
  const className = "cu-knowledge-minimap";
  const rowClassName = "cu-minimap-row";
  const viewportClassName = "cu-minimap-viewport";
  const total = Math.max(1, height);
  const max = Math.max(0, height - viewportHeight);
  const offset = Math.max(0, Math.min(max, viewportTop));
  return (
    <div className={className}>
      {rows.map(({ id, top, height: rowHeight, width, kind }) => (
        <span
          key={id}
          aria-hidden
          className={rowClassName}
          data-kind={kind}
          style={{
            top: `${(top / total) * 100}%`,
            height: `${(rowHeight / total) * 100}%`,
            width: `${width * 84}%`,
          }}
        />
      ))}
      <span
        aria-hidden
        className={viewportClassName}
        style={{
          top: `${(offset / total) * 100}%`,
          height: `${Math.min(1, viewportHeight / total) * 100}%`,
        }}
      />
      <input
        type="range"
        aria-label="Document minimap"
        min={0}
        max={max}
        step="any"
        value={offset}
        disabled={max === 0}
        onChange={(event) => onScrollTo(event.currentTarget.valueAsNumber)}
      />
    </div>
  );
}
