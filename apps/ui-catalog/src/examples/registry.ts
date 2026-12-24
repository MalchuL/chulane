/** Composed examples exposed by the catalog router. */
import { Compass, FileText, Map, MessagesSquare } from "lucide-react";
import { KnowledgeWorkspace } from "./knowledge-workspace/knowledge-workspace";
import { DocumentEditor } from "./document-editor/document-editor";
import { AgentReview } from "./agent-review/agent-review";
import { KnowledgeCanvasExample } from "./knowledge-canvas/knowledge-canvas";
export const examples = [
  {
    slug: "knowledge-canvas",
    title: "Knowledge canvas",
    description:
      "Read writing blocks, jump between sections, and manage page links and margin notes.",
    view: KnowledgeCanvasExample,
    icon: Map,
  },
  {
    slug: "knowledge-workspace",
    title: "Knowledge workspace",
    description: "Navigate collections, resize panels and find a command.",
    view: KnowledgeWorkspace,
    icon: Compass,
  },
  {
    slug: "document-editor",
    title: "Document editor",
    description: "Edit a passage, open block actions and review page properties.",
    view: DocumentEditor,
    icon: FileText,
  },
  {
    slug: "agent-review",
    title: "Agent review",
    description: "Compose a request, inspect a diff and approve a change.",
    view: AgentReview,
    icon: MessagesSquare,
  },
];
