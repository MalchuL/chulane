/** Verifies that the workspace main content fills its pane in compact and docked layouts. */
import { expect, test } from "@playwright/test";

test("Split view stacks narrow panes without losing the open draft", async ({ page }) => {
  await page.goto("/examples/knowledge-workspace");
  await page.getByRole("button", { name: "Split view", exact: true }).click();
  const draft = page.getByRole("textbox", { name: "Document body" });
  await draft.fill("The valley was still in shadow.");
  const panes = page.locator(".cu-split > [data-slot=scroll-area]");
  await expect(panes).toHaveCount(2);
  await page.setViewportSize({ width: 320, height: 844 });
  await expect(page.getByRole("button", { name: "Open agent", exact: true })).toBeVisible();
  const top = (await panes.first().boundingBox())!;
  const bottom = (await panes.last().boundingBox())!;
  expect(bottom.y).toBeGreaterThanOrEqual(top.y + top.height);
  expect(bottom.width).toBeGreaterThanOrEqual(260);
  await expect(draft).toHaveValue("The valley was still in shadow.");
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.getByRole("button", { name: "Toggle agent", exact: true })).toBeVisible();
  const left = (await panes.first().boundingBox())!;
  const right = (await panes.last().boundingBox())!;
  expect(right.x).toBeGreaterThanOrEqual(left.x + left.width);
  await expect(draft).toHaveValue("The valley was still in shadow.");
});

for (const width of [1024, 1440]) {
  test(`Workspace main pane fills its height at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/examples/knowledge-workspace");

    const compact = width === 1024;
    const agentToggle = compact ? "Open agent" : "Toggle agent";
    await expect(page.getByRole("button", { name: agentToggle, exact: true })).toBeVisible();

    const body = page.locator(".cu-shell-body");
    const pane = body.locator(".cu-shell-main");
    const content = pane.locator('[data-slot="scroll-area-viewport"] > div > .cu-panel');
    await expect(content).toBeVisible();
    await expect
      .poll(async () => {
        const [bodyBox, paneBox, contentBox] = await Promise.all([
          body.boundingBox(),
          pane.boundingBox(),
          content.boundingBox(),
        ]);
        if (!bodyBox || !paneBox || !contentBox) {
          return Infinity;
        }
        return Math.max(
          Math.abs(paneBox.height - bodyBox.height),
          Math.abs(contentBox.height - paneBox.height),
        );
      })
      .toBeLessThanOrEqual(1);
  });
}
