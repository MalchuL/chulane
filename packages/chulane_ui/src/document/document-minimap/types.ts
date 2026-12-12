/** Document geometry expressed in the coordinate space owned by the host. */
export type DocumentMinimapRow = {
  id: string;
  top: number;
  height: number;
  /** Fraction of the writing area occupied horizontally, in the range 0 to 1. */
  width: number;
  kind: "text" | "heading" | "image";
};

export type DocumentMinimapProps = {
  rows: readonly DocumentMinimapRow[];
  height: number;
  viewportTop: number;
  viewportHeight: number;
  onScrollTo: (position: number) => void;
};
