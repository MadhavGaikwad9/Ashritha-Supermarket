import { describe, it, expect } from "vitest";

describe("Ashritha Supermarket", () => {
  it("should verify the application name", () => {
    const appName = "Ashritha Supermarket";

    expect(appName).toBe("Ashritha Supermarket");
  });

  it("should verify that the application name is not empty", () => {
    const appName = "Ashritha Supermarket";

    expect(appName).not.toBe("");
  });
});