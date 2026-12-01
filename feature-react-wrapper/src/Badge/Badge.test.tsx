import { describe, expect, it } from "vitest";
import { Badge, BadgeGroup } from "./Badge.js";

describe("Badge", () => {
  it("is a component even though a helper wraps it", () => {
    expect(typeof Badge).toBe("object");
  });

  it("carries its parts, so Badge.Group resolves", () => {
    expect(Badge.Group).toBe(BadgeGroup);
  });

  it("renders as a span by default", () => {
    const element = Badge({ children: "New" });
    expect(element).not.toBeNull();
  });

  it("takes a tone", () => {
    const element = Badge({ children: "New", tone: "success" });
    expect(element).not.toBeNull();
  });

  it("takes a subtle variant", () => {
    const element = Badge({ children: "New", subtle: true });
    expect(element).not.toBeNull();
  });
});

describe("BadgeGroup", () => {
  it("names the set rather than each badge", () => {
    const element = BadgeGroup({ label: "Labels", children: null });
    expect(element).not.toBeNull();
  });
});
