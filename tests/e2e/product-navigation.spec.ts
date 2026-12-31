import { expect, test } from "@playwright/test";

for (const path of ["/", "/archive"]) {
  test("skip to product content on " + path, async ({ page }) => {
    await page.goto(path);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "상품 결과 바로가기" })).toBeFocused();
    await page.keyboard.press("Enter");
    const results = page.locator("#product-results");
    await expect(results).toBeFocused();
    await expect.poll(() => results.evaluate(el => {
      const top = el.getBoundingClientRect().top;
      return top >= document.querySelector(".site-header")!.getBoundingClientRect().bottom && top < innerHeight;
    })).toBeTruthy();
  });
}

test("fit, zoom, close and reopen the look", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "상품 이미지 확대 보기" });
  await trigger.click();
  const modal = page.getByRole("dialog", { name: "상품 이미지 확대" });
  const photo = modal.locator("img");
  await expect.poll(() => photo.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await expect.poll(() => photo.evaluate(img =>
    Math.abs(img.clientWidth / img.clientHeight - img.naturalWidth / img.naturalHeight)
  )).toBeLessThan(0.01);
  const width = await photo.evaluate(img => img.clientWidth);
  await modal.getByRole("button", { name: "확대", exact: true }).click();
  await expect(modal.locator("output")).toHaveText("2배");
  await expect.poll(() => photo.evaluate(img => img.clientWidth)).toBeGreaterThan(width * 1.9);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await expect(modal.locator("output")).toHaveText("1배");
  await modal.getByRole("button", { name: "확대 보기 닫기" }).click();
  await expect(modal).toBeHidden();
});

test("weekly shop navigation remains accessible on small screens", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "주요 메뉴" });
  for (const label of ["지난 한 벌", "이용 안내", "이번 주"]) {
    const link = nav.getByRole("link", { name: label });
    await link.click();
    await expect(link).toHaveAttribute("aria-current", "page");
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.getByRole("link", { name: "주문 조회", exact: true }).first().click();
  await expect(page.getByRole("heading", { name: "주문 조회" })).toBeVisible();
});

test("open the matching past look from the weekly shop", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "타이니 트래블러 백" }).click();
  await expect(page).toHaveURL(/archive#tiny-traveler-bag$/);
  await expect(page.locator("#tiny-traveler-bag")).toBeInViewport();
});
