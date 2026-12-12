/** Arrange nested block stacks in columns that wrap as width shrinks. */
import type { ColumnsBlockProps } from "./types.js";

/**
 * Arrange nested block stacks in columns that wrap as width shrinks.
 * @param props Column contents supplied in document order.
 * @returns A responsive group of columns.
 */
export function ColumnsBlock({ children }: ColumnsBlockProps) {
  const className = "cu-writing-columns";
  return <div className={className}>{children}</div>;
}
