/** Exercises the portable Rivto writing components through the built catalog. */
import { expect, test } from "@playwright/test";

test("writing blocks and navigation respond to keyboard and host state", async ({ page }) => {
  await page.goto("/examples/knowledge-canvas");
  await expect(page.getByRole("heading", { name: "Knowledge canvas", exact: true })).toBeVisible();
  const toggle = page.getByRole("button", { name: "Further reading", exact: true });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.focus();
  await toggle.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("Compare the morning and evening observations.")).toBeVisible();

  const outline = page.getByRole("navigation", { name: "Document outline" });
  await outline.getByRole("button", { name: "Connections" }).click();
  await expect(outline.getByRole("button", { name: "Connections" })).toHaveAttribute(
    "aria-current",
    "location",
  );
  await page.getByRole("button", { name: "Panels", exact: true }).click();
  await page.getByRole("checkbox", { name: "Floating outline" }).click();
  await expect(outline).toHaveCount(0);
  await page.keyboard.press("Escape");
  await page.getByRole("radio", { name: "Focus", exact: true }).click();
  await expect(page.getByRole("region", { name: "Margin notes" })).toHaveCount(0);
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
});

test("page-card and margin-note forms update the writing workspace", async ({ page }) => {
  await page.goto("/examples/knowledge-canvas");
  await page.getByRole("button", { name: "Insert block below" }).click();
  const picker = page.getByRole("dialog", { name: "Link a page" });
  const insert = picker.getByRole("button", { name: "Insert page card" });
  await expect(insert).toBeDisabled();
  await picker
    .getByRole("combobox", { name: "Page", exact: true })
    .selectOption({ label: "Research workspace" });
  await insert.click();
  const document = page
    .getByRole("article")
    .filter({ has: page.getByRole("heading", { name: "North ridge fieldwork" }) })
    .last();
  await expect(document.getByRole("link", { name: "Research workspace" })).toBeVisible();
  await expect(
    page
      .getByRole("region", { name: "Local graph" })
      .getByRole("link", { name: "Research workspace" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Edit margin notes", exact: true }).click();
  const editor = page.getByRole("dialog", { name: "Margin notes" });
  await editor.getByRole("button", { name: "New note" }).click();
  await editor.getByRole("textbox", { name: "Note", exact: true }).fill("Return after dusk.");
  await editor.getByRole("button", { name: "Save note" }).click();
  const notes = page.getByRole("region", { name: "Margin notes" });
  const edit = notes.getByRole("button", { name: "Edit note: Return after dusk." });
  await edit.click();
  await editor.getByRole("button", { name: "Remove note" }).click();
  await expect(edit).toHaveCount(0);
});

test("the minimap moves the viewport and the canvas fits narrow screens", async ({ page }) => {
  await page.goto("/examples/knowledge-canvas");
  const minimap = page.getByRole("slider", { name: "Document minimap" });
  const viewport = page.getByRole("region", { name: "Writing document" });
  await minimap.focus();
  await minimap.press("End");
  await expect.poll(() => viewport.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  await minimap.press("Home");
  await expect.poll(() => viewport.evaluate((element) => element.scrollTop)).toBe(0);
  await page.setViewportSize({ width: 360, height: 800 });
  await expect(page.getByRole("heading", { name: "North ridge fieldwork" })).toBeVisible();
  await expect(minimap).toBeHidden();
  await expect(page.getByRole("region", { name: "Margin notes" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await viewport.focus();
  await viewport.press("PageDown");
  await expect.poll(() => viewport.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
});

test("the section rail shows outlined dots and fills the selected dot", async ({ page }) => {
  await page.goto("/examples/knowledge-canvas");
  const rail = page.getByRole("navigation", { name: "Section rail" });
  const minimap = page.locator(".cu-knowledge-minimap");
  await expect(rail).toBeVisible();
  await expect(minimap).toBeVisible();
  const railBounds = (await rail.boundingBox())!;
  const minimapBounds = (await minimap.boundingBox())!;
  expect(railBounds.x).toBeGreaterThan(minimapBounds.x + minimapBounds.width);
  expect(railBounds.y).toBeCloseTo(minimapBounds.y, 0);
  const observations = rail.getByRole("button", { name: "Observations" });
  const connections = rail.getByRole("button", { name: "Connections" });
  const dot = connections.locator(".cu-knowledge-marker");
  await expect(rail).toHaveCSS("background-image", /linear-gradient/);
  await expect(dot).toHaveCSS("width", "7px");
  await expect(dot).toHaveCSS("height", "7px");
  await expect(dot).toHaveCSS("border-radius", "50%");
  const accent = await dot.evaluate((element) => getComputedStyle(element).borderTopColor);
  const idle = await dot.evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(idle).not.toBe(accent);
  await expect(observations.locator(".cu-knowledge-marker")).toHaveCSS("background-color", accent);
  await connections.hover();
  await expect(dot).toHaveCSS("background-color", accent);
  await connections.press("Enter");
  await page.mouse.move(0, 0);
  await expect(connections).toHaveAttribute("aria-current", "location");
  await expect(dot).toHaveCSS("background-color", accent);
  await expect(observations.locator(".cu-knowledge-marker")).toHaveCSS("background-color", idle);
});

test("the Ask AI gutter icon uses the workspace accent in both themes", async ({ page }) => {
  for (const [colorScheme, accent] of [
    ["light", "rgb(23, 104, 79)"],
    ["dark", "rgb(140, 219, 184)"],
  ] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto("/examples/knowledge-canvas");
    await expect(page.locator("html")).toHaveAttribute("data-theme", colorScheme);
    const button = page.getByRole("button", { name: "Ask AI about block", exact: true });
    await expect(button.locator("svg")).toHaveCSS("color", accent);
    await button.hover();
    await expect(button.locator("svg")).toHaveCSS("color", accent);
  }
});

test("the Ask AI dialog shows a readable action link in both themes", async ({ page }) => {
  for (const [colorScheme, foreground] of [
    ["light", "rgb(255, 255, 255)"],
    ["dark", "rgb(16, 43, 33)"],
  ] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto("/examples/knowledge-canvas");
    await expect(page.locator("html")).toHaveAttribute("data-theme", colorScheme);
    await page.getByRole("button", { name: "Ask AI about block", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Ask AI about block", exact: true });
    const action = dialog.getByRole("link", { name: "Open workspace agent", exact: true });
    await expect(action).toHaveCSS("color", foreground);
    await action.hover();
    await expect(action).toHaveCSS("color", foreground);
    await action.press("Enter");
    await expect(page).toHaveURL(/\/examples\/agent-review$/);
  }
});

test("modal dismissal restores the gutter trigger without reopening its tooltip", async ({
  page,
}) => {
  await page.goto("/examples/knowledge-canvas");
  const trigger = page.getByRole("button", { name: "Ask AI about block", exact: true });
  const tooltip = page.getByRole("tooltip", { name: "Ask AI about block", exact: true });
  await trigger.hover();
  await expect(tooltip).toBeAttached();
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Ask AI about block", exact: true });
  await expect(dialog).toBeVisible();
  await expect(tooltip).toHaveCount(0);

  await dialog.getByRole("button", { name: "Close", exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(tooltip).toHaveCount(0);
  await expect(trigger).toHaveAttribute("data-state", "closed");

  await page.keyboard.press("Enter");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(tooltip).toHaveCount(0);

  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();
  await expect(tooltip).toBeAttached();
});

test("the margin-note selector uses compact outlined choices", async ({ page }) => {
  await page.goto("/examples/knowledge-canvas");
  await page.getByRole("button", { name: "Edit margin notes", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Margin notes", exact: true });
  const selected = dialog.getByRole("button", { pressed: true });
  await expect(selected).toHaveCSS("min-height", "24px");
  await expect(selected).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(selected).toHaveCSS("border-top-color", "rgb(23, 104, 79)");
  const newNote = dialog.getByRole("button", { name: "New note", exact: true });
  const selectionBounds = (await selected.boundingBox())!;
  const newNoteBounds = (await newNote.boundingBox())!;
  expect(newNoteBounds.x).toBeGreaterThan(selectionBounds.x + selectionBounds.width);
  expect(newNoteBounds.y).toBeCloseTo(selectionBounds.y, 0);
  await newNote.click();
  await expect(selected).toHaveCount(0);
  await expect(dialog.getByRole("textbox", { name: "Note", exact: true })).toHaveValue("");
});
