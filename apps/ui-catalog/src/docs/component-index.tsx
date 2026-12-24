/** The component family directory and workspace example entry point. */
import {
  BookOpen,
  MessagesSquare,
  ArrowUpRight,
  ChevronRight,
  Component,
  Compass,
  PanelLeft,
  LayoutGrid,
  FileText,
  SquareTerminal,
} from "lucide-react";
import { Button } from "@chulane/ui";
import { registry } from "./registry";
const families = [
  "Foundation",
  "Navigation",
  "Workspace",
  "Library",
  "Document",
  "Commands",
  "Agent",
];
const glyphs = [
  Component,
  Compass,
  PanelLeft,
  LayoutGrid,
  FileText,
  SquareTerminal,
  MessagesSquare,
];
/**
 * Link to the composed workspace and group public components by their catalog family.
 * @returns The catalog landing page.
 */
export function ComponentIndex() {
  const crumbClassName = "catalog-crumb";
  const leadClassName = "catalog-lead";
  const featureClassName = "catalog-feature";
  const cardsClassName = "catalog-cards";
  return (
    <>
      <div className={crumbClassName}>
        <BookOpen /> Documentation
      </div>
      <h1>Component library</h1>
      <p className={leadClassName}>
        Explore Chulane’s React components, try their keyboard controls and copy a working example.
      </p>
      <div className={featureClassName}>
        <div>
          <h2>Knowledge workspace</h2>
          <p>Browse the field notebooks and review edits with the workspace agent.</p>
          <Button asChild>
            <a href="/examples/knowledge-workspace">
              Open interactive example <ArrowUpRight aria-hidden />
            </a>
          </Button>
        </div>
        <img src="/north-ridge.webp" alt="" />
      </div>
      <h2>Browse by component family</h2>
      <div className={cardsClassName}>
        {families.map((family, i) => {
          const Icon = glyphs[i];
          const items = registry.filter((x) => x.family === family);
          return (
            <div key={family}>
              <h3>
                <Icon aria-hidden /> {family}
              </h3>
              {items.map((x) => (
                <a href={"/components/" + x.slug} key={x.slug}>
                  {x.name}
                  <ChevronRight />
                </a>
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}
