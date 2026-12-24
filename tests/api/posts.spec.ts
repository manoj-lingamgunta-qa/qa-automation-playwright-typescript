import { test, expect } from "@playwright/test";

test.describe("JSONPlaceholder posts API", () => {
  test("GET returns a post with expected contract fields", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toMatchObject({
      userId: 1,
      id: 1
    });
    expect(typeof body.title).toBe("string");
    expect(typeof body.body).toBe("string");
  });

  test("POST accepts a new post payload", async ({ request }) => {
    const payload = {
      title: "QA automation portfolio",
      body: "Demonstration API test created with Playwright",
      userId: 1
    };

    const response = await request.post("https://jsonplaceholder.typicode.com/posts", {
      data: payload
    });
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toMatchObject(payload);
    expect(body.id).toBeTruthy();
  });

  test("unknown post returns not found", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/999999");
    expect(response.status()).toBe(404);
  });
});