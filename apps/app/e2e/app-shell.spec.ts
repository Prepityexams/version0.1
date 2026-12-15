import { expect, test } from "@playwright/test";

test("shows the Prepity page at phone width", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Prepity");
  await expect(page.getByRole("heading", { name: "Prepity" })).toBeVisible();
  await expect(page.getByText("Exam prep is on its way.")).toBeVisible();
});

test("fits within the viewport at 390 and 360 pixels", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Prepity" })).toBeVisible();

  for (const width of [390, 360]) {
    await page.setViewportSize({ width, height: 844 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width);
  }
});

test("uses a different background in dark mode", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");

  const shell = page.getByTestId("app-shell");
  await expect(shell).toBeVisible();
  const lightBackground = await shell.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );

  await page.emulateMedia({ colorScheme: "dark" });
  await expect(shell).not.toHaveCSS("background-color", lightBackground);
});

test("loads without browser errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Prepity" })).toBeVisible();

  expect(errors).toEqual([]);
});
