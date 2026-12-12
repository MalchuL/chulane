/** Display an editorial aside with an optional title and an idea icon. */
import { Lightbulb } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "../../../components/ui/alert.js";
import type { CalloutBlockProps } from "./types.js";

/**
 * Display an editorial aside with an optional title and an idea icon.
 * @param props Editorial title and content rendered by the host.
 * @returns A callout in the document flow.
 */
export function CalloutBlock({ title, children }: CalloutBlockProps) {
  const className = "cu-writing-callout";
  return (
    <Alert className={className} role="note">
      <Lightbulb aria-hidden />
      {title && <AlertTitle>{title}</AlertTitle>}
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
}
