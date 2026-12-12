/** Host-owned writing layout and tool visibility. */
export type WritingMode = "Focus" | "Standard" | "Wide";

export type WritingTool = {
  id: string;
  label: string;
  visible: boolean;
};

export type WritingToolbarProps = {
  mode: WritingMode;
  onModeChange: (mode: WritingMode) => void;
  tools: readonly WritingTool[];
  onToolChange: (id: string, visible: boolean) => void;
};
