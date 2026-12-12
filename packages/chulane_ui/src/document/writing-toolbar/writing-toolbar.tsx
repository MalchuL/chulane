/** Selects a writing layout and configures optional writing tools. */
import { PanelsTopLeft } from "lucide-react";
import { Checkbox } from "../../foundation/checkbox/checkbox.js";
import { IconButton } from "../../foundation/icon-button/icon-button.js";
import { Popover } from "../../foundation/popover/popover.js";
import { SegmentedControl } from "../../foundation/segmented-control/segmented-control.js";
import type { WritingMode, WritingToolbarProps } from "./types.js";

const modes = ["Focus", "Standard", "Wide"] as const satisfies readonly WritingMode[];

/**
 * Render layout and panel controls without owning preferences.
 * @param props The current layout, host-defined tools and change callbacks.
 * @returns A segmented mode selector and a panel preferences popover.
 */
export function WritingToolbar({ mode, onModeChange, tools, onToolChange }: WritingToolbarProps) {
  const className = "cu-writing-toolbar";
  return (
    <div className={className}>
      <SegmentedControl
        label="Writing layout"
        value={mode}
        options={modes}
        onValueChange={(value) => {
          const next = modes.find((candidate) => candidate === value);
          if (next) {
            onModeChange(next);
          }
        }}
      />
      {tools.length > 0 && (
        <Popover
          label="Writing panels"
          trigger={
            <IconButton label="Panels">
              <PanelsTopLeft aria-hidden />
            </IconButton>
          }
        >
          {tools.map(({ id, label, visible }) => (
            <Checkbox
              key={id}
              label={label}
              checked={visible}
              onCheckedChange={(checked) => onToolChange(id, checked === true)}
            />
          ))}
        </Popover>
      )}
    </div>
  );
}
