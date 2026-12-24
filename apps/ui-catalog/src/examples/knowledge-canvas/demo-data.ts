/** Sample content, heading targets and panel preferences for the writing demo. */
import type { DocumentHeading, KnowledgePageLink, MarginNote } from "@chulane/ui";

export const headings: readonly DocumentHeading[] = [
  { id: "observations", title: "Observations", level: 2 },
  { id: "connections", title: "Connections", level: 2 },
  { id: "next-visit", title: "Next visit", level: 2 },
];

export const pages: readonly KnowledgePageLink[] = [
  { href: "/examples/document-editor", title: "Field notes" },
  { href: "/examples/knowledge-workspace", title: "Research workspace" },
];

export const initialNotes: readonly MarginNote[] = [
  {
    id: "ridge",
    blockId: "observations",
    kind: "Comment",
    text: "Compare the two visits before drawing conclusions.",
  },
];

export const tools = [
  ["minimap", "Document minimap"],
  ["sections", "Section rail"],
  ["gutter", "Block gutter"],
  ["outline", "Floating outline"],
  ["graph", "Local graph"],
  ["notes", "Margin notes"],
] as const;
