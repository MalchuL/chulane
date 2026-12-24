/** Check native document scrolling and draggable overlay thumbs with browser scrollbars enabled. */
import { expect, test } from "@playwright/test";

test.use({
  launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] },
  viewport: { width: 1376, height: 624 },
});

for (const theme of ["Light", "Dark", "Cosmos"]) {
  test(`${theme} keeps scrolling inside the canvas and preserves the sidebar drag target`, async ({
    page,
  }) => {
    await page.goto("/examples/knowledge-canvas");
    await page.getByRole("button", { name: "Color theme" }).click();
    await page.getByRole("menuitemcheckbox", { name: theme, exact: true }).click();
    const root = page.locator("html");
    await expect(root).toHaveAttribute("data-theme", theme.toLowerCase());
    expect.soft(await root.evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(0);
    const context = page.getByRole("complementary", { name: "Document context" });
    expect(await context.evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(0);

    const document = page.getByRole("region", { name: "Writing document" });
    await document.hover();
    await page.mouse.wheel(0, 250);
    await expect.poll(() => document.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
    const gutter = await document.evaluate(
      (el) => Math.round(el.getBoundingClientRect().width) - el.clientWidth,
    );
    expect.soft(gutter).toBeLessThanOrEqual(12);

    await page.goto("/examples/knowledge-workspace");
    const sidebar = page.locator(".cu-sidebar-scroll");
    await sidebar.hover();
    const thumb = sidebar.locator('[data-slot="scroll-area-thumb"]');
    await expect(thumb).toBeVisible();
    const box = (await thumb.boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(10);
    const viewport = sidebar.locator('[data-slot="scroll-area-viewport"]');
    const x = box.x + 1;
    await page.mouse.move(x, box.y + 10);
    await page.mouse.down();
    await page.mouse.move(x, box.y + 70, { steps: 5 });
    await page.mouse.up();
    await expect.poll(() => viewport.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  });
}
