/** Renders catalog navigation and demos and connects the header to the shared theme preference. */
import { ActionMenu, Dialog, IconButton, ScrollArea, useTheme } from "@chulane/ui";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  BookOpenText,
  LayoutGrid,
  Monitor,
  Moon,
  PanelLeft,
  Sun,
} from "lucide-react";
import { registry } from "./docs/registry";
import { ComponentPage } from "./docs/component-page";
import { examples } from "./examples/registry";
import { Directory } from "./docs/directory";
import { ComponentIndex } from "./docs/component-index";

const themeOptions = [
  { id: "system", label: "System", icon: Monitor },
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
] as const;

/**
 * Show the saved preference and let the catalog update it through the shared theme hook.
 * @returns The header button and its checked appearance menu.
 */
function ColorThemeMenu() {
  const theme = useTheme();
  const current = themeOptions.find(({ id }) => id === theme.preference) ?? themeOptions[0];
  const label = "Color theme";

  return (
    <ActionMenu
      label={label}
      trigger={
        <IconButton label={label} size="sm">
          <current.icon data-icon="inline-start" aria-hidden />
          <span>{current.label}</span>
          <ChevronDown data-icon="inline-end" aria-hidden />
        </IconButton>
      }
      items={themeOptions.map((option) => ({
        ...option,
        checked: option.id === theme.preference,
        onSelect: () => theme.setPreference(option.id),
      }))}
    />
  );
}

/**
 * Render the catalog route and switch to a directory dialog when the header is narrow.
 * @returns The catalog shell and the selected route.
 */
export function Catalog() {
  const surfaceCatalogClassName = "cu-surface catalog";
  const widthProbeClassName = "catalog-width-probe";
  const skipLinkClassName = "skip-link";
  const headerClassName = "catalog-header";
  const brandClassName = "catalog-brand";
  const headerNavClassName = "catalog-header-nav";
  const spacerClassName = "cu-spacer";
  const mobileClassName = "catalog-mobile";
  const layoutClassName = "catalog-layout";
  const navClassName = "catalog-nav";
  const mainClassName = "catalog-main";
  const titleClassName = "catalog-example-title";
  const workspaceClassName = "catalog-workspace-demo";
  const agentClassName = "catalog-agent-preview";
  const compositionClassName = "catalog-composition";
  const leadClassName = "catalog-lead";
  const cardsClassName = "catalog-cards";
  const probe = useRef<HTMLSpanElement>(null);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const node = probe.current;
    if (!node) {
      return;
    }
    const observer = new ResizeObserver(() =>
      setNarrow(document.documentElement.clientWidth <= node.offsetWidth),
    );
    observer.observe(document.documentElement);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const path = location.pathname.replace(/\/$/, "");
  const [, section = "components", slug] = path.split("/");
  const item = registry.find((i) => i.slug === slug);
  const example = section === "examples" && examples.find((e) => e.slug === slug);
  const [query, setQuery] = useState("");
  const [nav, setNav] = useState(false);
  const navigation = <Directory query={query} setQuery={setQuery} activeSlug={item?.slug} />;
  let content;
  if (section === "examples") {
    if (example) {
      let frame = compositionClassName;
      if (example.slug === "knowledge-workspace") {
        frame = workspaceClassName;
      } else if (example.slug === "agent-review") {
        frame = agentClassName;
      }
      content = (
        <article className={frame} aria-label={example.description}>
          <example.view />
        </article>
      );
    } else {
      content = (
        <>
          <h1>Examples</h1>
          <p className={leadClassName}>
            See how the components work together in a local knowledge workspace.
          </p>
          <div className={cardsClassName}>
            {examples.map((e) => (
              <a key={e.slug} href={"/examples/" + e.slug}>
                <ArrowUpRight aria-hidden />
                <h2>
                  <e.icon aria-hidden /> {e.title}
                </h2>
                <p>{e.description}</p>
              </a>
            ))}
          </div>
        </>
      );
    }
  } else {
    if (item) {
      content = <ComponentPage item={item} />;
    } else {
      if (slug) {
        content = (
          <>
            <h1>Page not found</h1>
            <a href="/components">Browse components</a>
          </>
        );
      } else {
        content = <ComponentIndex />;
      }
    }
  }
  return (
    <div className={surfaceCatalogClassName} data-narrow={narrow}>
      <span ref={probe} className={widthProbeClassName} />
      <a className={skipLinkClassName} href="#content">
        Skip to content
      </a>
      <header className={headerClassName}>
        <a className={brandClassName} href="/components" aria-label="Chulane UI">
          <BookOpenText aria-hidden />
          {(!example || !narrow) && (
            <>
              Chulane <span>UI</span>
            </>
          )}
        </a>
        <div className={headerNavClassName}>
          <a aria-current={section !== "examples" ? "page" : undefined} href="/components">
            <BookOpen />
            Components
          </a>
          <a aria-current={section === "examples" ? "page" : undefined} href="/examples">
            <LayoutGrid />
            Examples
          </a>
        </div>
        {example && (
          <h1 className={titleClassName}>
            <ChevronRight aria-hidden />
            {example.title}
          </h1>
        )}
        <span className={spacerClassName} />
        <ColorThemeMenu />
        <span className={mobileClassName}>
          <Dialog
            title="Browse components"
            open={nav}
            onOpenChange={setNav}
            trigger={
              <IconButton label="Open directory">
                <PanelLeft />
              </IconButton>
            }
          >
            {navigation}
          </Dialog>
        </span>
      </header>
      <div className={layoutClassName} data-example={!!example}>
        {!example && (
          <ScrollArea className={navClassName}>
            <aside>{navigation}</aside>
          </ScrollArea>
        )}
        <main id="content" className={mainClassName}>
          {content}
        </main>
      </div>
    </div>
  );
}
