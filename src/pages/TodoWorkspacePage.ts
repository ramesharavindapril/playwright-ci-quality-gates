import { expect, type Locator, type Page } from "@playwright/test";

export class TodoWorkspacePage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByPlaceholder("What needs to be done?");
    this.todoItems = page.getByTestId("todo-item");
  }

  async goto(): Promise<void> {
    await this.page.goto("/");
    await expect(this.newTodoInput).toBeVisible();
  }

  async addItem(title: string): Promise<void> {
    await this.newTodoInput.fill(title);
    await this.newTodoInput.press("Enter");
  }
}
