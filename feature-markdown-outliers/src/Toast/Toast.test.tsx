import { describe, expect, it } from "vitest";
import { Toast } from "./Toast.js";

describe("Toast", () => {
  it("is a status, so it is announced without taking focus", () => {
    const element = Toast({ children: "Saved." });
    expect(element.props.role).toBe("status");
  });

  it("stays for four seconds unless told otherwise", () => {
    const element = Toast({ children: "Saved." });
    expect(element.props["data-duration"]).toBe(4000);
  });
});
