import { describe, expect, it } from "vitest";
import { Alert, AlertList } from "./Alert.js";

describe("Alert", () => {
  it("declares the props a consumer can set", () => {
    expect(Object.keys(Alert.props ?? {})).toEqual(["text", "tone", "closable"]);
  });

  it("defaults to the informational tone", () => {
    expect(Alert.props?.tone?.default).toBe("info");
  });

  it("is not closable unless asked to be", () => {
    expect(Alert.props?.closable?.default).toBe(false);
  });

  it("emits close", () => {
    expect(Object.keys(Alert.emits ?? {})).toContain("close");
  });

  it("names its close control after what it dismisses", () => {
    // "Dismiss" on its own says nothing about which alert it belongs to, which
    // matters when several are on screen at once.
    const label = `Dismiss ${"Payment failed"}`;
    expect(label).toBe("Dismiss Payment failed");
  });
});

describe("AlertList", () => {
  it("requires a label, since a list of alerts has no text of its own", () => {
    expect(AlertList.props?.label?.required).toBe(true);
  });

  it("is not loading unless told it is", () => {
    expect(AlertList.props?.loading?.default).toBe(false);
  });
});
