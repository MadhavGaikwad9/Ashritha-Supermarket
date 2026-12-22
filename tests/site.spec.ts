import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/departments",
  "/experience",
  "/stores",
  "/about",
  "/contact",
  "/privacy",
];

test("primary routes load and do not overflow", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("body")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  }
});

test("store search and empty state work", async ({ page }) => {
  await page.goto("/stores");
  await page.waitForLoadState("networkidle");
  await page.getByLabel("Search by store name or area").fill("Market B");
  await expect(page.getByText("1 store found")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Demo Market B" })).toBeVisible();

  await page.getByLabel("Search by store name or area").fill("not-a-real-store");
  await expect(page.getByRole("heading", { name: "No matching stores" })).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.getByText("2 stores found")).toBeVisible();
});

test("custom 404 and mobile menu are accessible", async ({ page }) => {
  await page.goto("/missing-page");
  await expect(page.getByRole("heading", { name: "Page Not Found" })).toBeVisible();

  await page.goto("/");
  const menuButton = page.getByRole("button", { name: "Open navigation menu" });
  if (await menuButton.isVisible()) {
    await menuButton.click();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Close navigation menu" }),
    ).toHaveAttribute("aria-expanded", "true");
  }
});

test("capture representative desktop and mobile screenshots", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.screenshot({
    path: testInfo.outputPath("ashritha-desktop-home.png"),
    fullPage: true,
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/stores");
  await page.screenshot({
    path: testInfo.outputPath("ashritha-mobile-stores.png"),
    fullPage: true,
  });
});

test("navbar switches cleanly across laptop widths", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/");

  await expect(
    page.getByRole("button", { name: "Open navigation menu" }),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).not.toBeVisible();

  await page.setViewportSize({ width: 1280, height: 768 });
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Open navigation menu" }),
  ).not.toBeVisible();

  await page.setViewportSize({ width: 768, height: 900 });
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).not.toBeVisible();
});
