import { describe, it, expect } from "vitest";

describe("Testing Environment", () => {
  it("should provide browser document object", () => {
    expect(typeof document).toBe("object");
  });

  it("should provide browser window object", () => {
    expect(typeof window).toBe("object");
  });
});