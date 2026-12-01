import { describe, expect, it } from "vitest";
import { Banner } from "./Banner.js";

describe("Banner", () => {
  it("is a region so a screen reader can navigate to it", () => {
    const element = Banner({ children: "Maintenance tonight." });
    expect(element.props.role).toBe("region");
  });

  it("announces that it is busy while it is waiting", () => {
    const element = Banner({ children: "Applying.", loading: true });
    expect(element.props["aria-busy"]).toBe(true);
  });

  it("offers no dismiss control unless it is asked for one", () => {
    const element = Banner({ children: "Read-only." });
    expect(element.props.children[1]).toBeNull();
  });

  it("names the dismiss control, because a multiplication sign is not a name", () => {
    const element = Banner({ children: "Trial ending.", dismissible: true });
    expect(element.props.children[1].props["aria-label"]).toBe("Dismiss");
  });
});
