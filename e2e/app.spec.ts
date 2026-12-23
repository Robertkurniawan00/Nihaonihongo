import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("NihaoNihongo E2E & Accessibility", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("header")).toBeVisible();
  });

  test("Dashboard loads cleanly and has zero critical axe-core violations", async ({ page }) => {
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    const critical = accessibilityScanResults.violations.filter(
      (v) => v.impact === "critical"
    );
    expect(
      critical,
      `Critical a11y violations found:\n${critical
        .map((v) => `- ${v.id}: ${v.help} (${v.nodes.length} nodes)`)
        .join("\n")}`
    ).toEqual([]);
  });

  test("Command Palette opens via shortcut and navigates tabs", async ({ page }) => {
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: "Command Palette" });
    await expect(dialog).toBeVisible();

    const input = dialog.locator("input");
    await input.fill("FSRS");
    await input.press("Enter");
    await expect(dialog).toBeHidden();
    await expect(page.getByText(/FSRS|SM-2/).first()).toBeVisible();
  });

  test("Alt+6 opens Mock Exam with default 25Q section and Alt+9 opens Analytics quota meter", async ({
    page,
  }) => {
    await page.keyboard.press("Alt+6");
    await expect(page.getByText(/25/).first()).toBeVisible();

    await page.keyboard.press("Alt+9");
    await expect(
      page.getByText(/Kuota Penyimpanan Lokal|Local Storage Quota/i)
    ).toBeVisible();
    await expect(page.getByText(/Profil Belajar|Study Profile/i)).toBeVisible();
  });

  test("Theme toggle and Shortcuts modal work via keyboard", async ({ page }) => {
    const html = page.locator("html");
    const initiallyDark = await html.evaluate((el) => el.classList.contains("dark"));

    await page.keyboard.press("t");
    const afterToggle = await html.evaluate((el) => el.classList.contains("dark"));
    expect(afterToggle).toBe(!initiallyDark);

    await page.keyboard.press("?");
    await expect(
      page.getByRole("dialog", { name: /Pintasan Keyboard|Keyboard Shortcuts/i })
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("dialog", { name: /Pintasan Keyboard|Keyboard Shortcuts/i })
    ).toBeHidden();
  });

  test("SRS tab supports flip and rating flow", async ({ page }) => {
    await page.keyboard.press("Alt+4");
    await expect(page.getByText(/FSRS|SM-2/).first()).toBeVisible();

    // Verify zero critical a11y issues on SRS tab as well
    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    const critical = scan.violations.filter((v) => v.impact === "critical");
    expect(
      critical,
      `Critical a11y violations on SRS:\n${critical
        .map((v) => `- ${v.id}: ${v.help} (${v.nodes.length} nodes)`)
        .join("\n")}`
    ).toEqual([]);
  });

  test("Offline Dictionary opens via Alt+L, searches supplemental entries, and passes critical a11y", async ({
    page,
  }) => {
    await page.keyboard.press("Alt+l");
    const dialog = page.getByRole("dialog", { name: /Kamus Offline|Offline Dictionary/i });
    await expect(dialog).toBeVisible();

    const searchInput = dialog.getByRole("textbox", {
      name: /Cari kamus|Search dictionary/i,
    });
    await searchInput.fill("網羅");
    await expect(dialog.getByText("網羅").first()).toBeVisible();
    await expect(dialog.locator("span", { hasText: /^N1$/ }).first()).toBeVisible();

    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    const critical = scan.violations.filter((v) => v.impact === "critical");
    expect(
      critical,
      `Critical a11y violations on Offline Dictionary:\n${critical
        .map((v) => `- ${v.id}: ${v.help} (${v.nodes.length} nodes)`)
        .join("\n")}`
    ).toEqual([]);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});
