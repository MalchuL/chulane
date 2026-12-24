/** Selects a host-provided page to insert as a linked card. */
import { useId } from "react";
import { NativeSelect, NativeSelectOption } from "../../components/ui/native-select.js";
import { Button } from "../../foundation/button/button.js";
import type { PageCardPickerProps } from "./types.js";

/**
 * Offer one directory entry, identified by its href, as the next page card.
 * @param props Available pages, selected href, and host insertion command.
 * @returns The picker form for use inside a dialog or panel.
 */
export function PageCardPicker({ pages, value, onValueChange, onInsert }: PageCardPickerProps) {
  const className = "cu-writing-form";
  const fieldId = useId();
  const selected = pages.find((page) => page.href === value);
  return (
    <form
      className={className}
      onSubmit={(event) => {
        event.preventDefault();
        if (selected) {
          onInsert(selected);
        }
      }}
    >
      <label htmlFor={fieldId}>Page</label>
      <NativeSelect
        id={fieldId}
        required
        value={selected?.href ?? ""}
        onChange={(event) => onValueChange(event.currentTarget.value)}
      >
        <NativeSelectOption value="">Choose a page…</NativeSelectOption>
        {pages.map(({ href, title }) => (
          <NativeSelectOption key={href} value={href}>
            {title}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      <Button type="submit" disabled={!selected}>
        Insert page card
      </Button>
    </form>
  );
}
