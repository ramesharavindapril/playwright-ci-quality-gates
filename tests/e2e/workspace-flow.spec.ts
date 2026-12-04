import { expect, test } from "@playwright/test";
import { TodoWorkspacePage } from "../../src/pages/TodoWorkspacePage.js";

test.describe("Core user workflow @smoke", () => {
  test("creates and persists items across reload", async ({ page }) => {
    const workspace = new TodoWorkspacePage(page);
    await workspace.goto();

    await workspace.addItem("Validate OpenAPI schema");
    await workspace.addItem("Run cross-browser matrix");

    await expect(workspace.todoItems).toHaveCount(2);
    await page.reload();
    await expect(workspace.todoItems).toHaveCount(2);
  });
});
