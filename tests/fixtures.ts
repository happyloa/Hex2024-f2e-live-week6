import { test as base, expect } from "@playwright/test";

export const pages = [
  "/",
  "/about",
  "/articles",
  "/articles/private-island-camping",
  "/contact",
  "/login",
  "/member",
  "/plans",
  "/plans/payment",
  "/plans/payment/completed",
  "/register",
];

/** 每個測試結束時，主控台不能有錯誤或警告 */
export const test = base.extend<{ consoleGuard: void }>({
  consoleGuard: [
    async ({ page }, use) => {
      const messages: string[] = [];
      page.on("console", (message) => {
        if (["error", "warning"].includes(message.type()))
          messages.push(message.text());
      });
      page.on("pageerror", (error) => messages.push(error.message));
      await use();
      expect(messages).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
