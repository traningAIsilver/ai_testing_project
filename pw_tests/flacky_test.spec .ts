import { test, expect } from "@playwright/test";
  test("flaky test 1", async ({ page }) => {
    // Arrange:
    const value1 = 1;
    const value2 = 2;
    let expectedSum = 3;
    if (Math.random() < 0.5) {
      expectedSum = 4;
    }
    // Act:
    const sum = value1 + value2;
    await page.waitForTimeout(1000);
    expect(sum).toBe(expectedSum);
  });