import { describe, expect, it } from "vitest";
import { Chip, ChipGroup } from "./Chip.js";

describe("Chip", () => {
  it("declares the props it was given through the shared bag", () => {
    expect(Object.keys(Chip.props ?? {})).toEqual(["label", "tone", "dismissible"]);
  });

  it("defaults to the neutral tone", () => {
    expect(Chip.props?.tone?.default).toBe("neutral");
  });

  it("is not dismissible unless asked to be", () => {
    expect(Chip.props?.dismissible?.default).toBe(false);
  });

  it("emits dismiss", () => {
    expect(Object.keys(Chip.emits ?? {})).toContain("dismiss");
  });
});

describe("ChipGroup", () => {
  it("takes its own props rather than the chip's", () => {
    expect(Object.keys(ChipGroup.props ?? {})).toEqual(["label", "tone"]);
  });

  it("requires a label, since a group of chips has no text of its own", () => {
    expect(ChipGroup.props?.label?.required).toBe(true);
  });
});
