import { test, expect } from "@playwright/test";

test.describe("FitCore Fitness & Yoga Critical Paths", () => {
  test("homepage loads with SEO metadata and structured data", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/FitCore Fitness & Yoga/i);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const jsonLdCount = await page.locator('script[type="application/ld+json"]').count();
    expect(jsonLdCount).toBeGreaterThanOrEqual(2);
  });

  test("navigation links and mobile menu work", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Programs", exact: true }).click();
    await expect(page).toHaveURL(/\/programs/);
    await expect(page.getByRole("heading", { name: /Fitness Programs/i })).toBeVisible();

    await page.setViewportSize({ width: 375, height: 812 });
    await page.getByTestId("mobile-menu-button").click();
    await expect(page.getByTestId("mobile-menu")).toBeVisible();
  });

  test("yoga, membership, and schedule filters work", async ({ page }) => {
    await page.goto("/yoga");
    await expect(page.getByTestId("yoga-card-beginner-yoga")).toBeVisible();

    await page.goto("/membership");
    await expect(page.getByTestId("plan-card-quarterly")).toBeVisible();

    await page.goto("/schedule");
    const initialCount = await page.getByTestId("schedule-item").count();
    await page.getByTestId("filter-yoga").click();
    const filteredCount = await page.getByTestId("schedule-item").count();
    expect(filteredCount).toBeLessThan(initialCount);
    expect(filteredCount).toBeGreaterThan(0);
  });

  test("contact form validates and submits in demo mode", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /submit enquiry/i }).click();
    await expect(page.getByText(/Please enter your full name/i)).toBeVisible();

    await page.getByLabel(/full name/i).fill("Alex Rivera");
    await page.getByLabel(/email address/i).fill("alex@example.com");
    await page.getByLabel(/phone number/i).fill("+1 555 234 5678");
    await page.getByLabel(/subject/i).fill("Membership Enquiry");
    await page.getByLabel(/message/i).fill("Interested in the Quarterly Core membership.");
    await page.getByRole("button", { name: /submit enquiry/i }).click();

    await expect(page.getByTestId("contact-success")).toBeVisible();
  });

  test("dark mode toggle works and persists across reload", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("theme-toggle").click();
    await expect(page.locator("html")).toHaveClass(/dark/);

    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("sitemap.xml, robots.txt, and custom 404 work", async ({ page, request }) => {
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);

    await page.goto("/non-existent-studio-page");
    await expect(page.getByRole("heading", { name: /Page Not Found/i })).toBeVisible();
  });
});
