import { expect, test } from "@playwright/test";

interface HealthPayload {
  status: string;
  version?: string;
}

test.describe("API Contract & Boundary Gates", () => {
  test("rejects unauthenticated access to protected resource", async ({ request }) => {
    const apiBase = process.env.API_BASE_URL;
    test.skip(!apiBase, "Set API_BASE_URL to run against a live API target.");

    const response = await request.get(`${apiBase}/v1/admin/audit-logs`);
    expect([401, 403]).toContain(response.status());
  });

  test("validates health contract schema", async ({ request }) => {
    const apiBase = process.env.API_BASE_URL;
    test.skip(!apiBase, "Set API_BASE_URL to run against a live API target.");

    const response = await request.get(`${apiBase}/health`);
    expect(response.ok()).toBe(true);

    const body = (await response.json()) as HealthPayload;
    expect(typeof body.status).toBe("string");
    expect(body.status.length).toBeGreaterThan(0);
  });
});
