import { describe, expect, it, vi } from "vitest";
import { fixture, screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import "./Toggle.js";

describe("Toggle", () => {
  it("is a switch to assistive technology", async () => {
    fixture(`<acme-toggle label="Notifications"></acme-toggle>`);
    expect(screen.getByRole("switch", { name: "Notifications" })).toBeInTheDocument();
  });

  it("switches on when activated with the pointer", async () => {
    const element = fixture(`<acme-toggle label="Notifications"></acme-toggle>`);
    await userEvent.click(element);
    expect(element).toHaveAttribute("checked");
  });

  it("switches on from the keyboard", async () => {
    const element = fixture(`<acme-toggle label="Notifications"></acme-toggle>`);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(element).toHaveAttribute("checked");
  });

  it("announces its state", async () => {
    fixture(`<acme-toggle checked label="Notifications"></acme-toggle>`);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("raises its event when the setting changes", async () => {
    const onChanged = vi.fn();
    const element = fixture(`<acme-toggle label="Notifications"></acme-toggle>`);
    element.addEventListener("changed", onChanged);
    await userEvent.click(element);
    expect(onChanged).toHaveBeenCalledOnce();
  });

  it("does not switch while disabled", async () => {
    const onChanged = vi.fn();
    const element = fixture(`<acme-toggle disabled label="Notifications"></acme-toggle>`);
    element.addEventListener("changed", onChanged);
    await userEvent.click(element);
    expect(onChanged).not.toHaveBeenCalled();
  });

  it("has no accessibility violations", async () => {
    const element = fixture(`<acme-toggle label="Notifications"></acme-toggle>`);
    expect(await axe(element)).toHaveNoViolations();
  });

  it("lets a consumer override the role it declared", async () => {
    // What `ElementInternals` buys over writing attributes: the component sets
    // a default rather than a value it keeps rewriting.
    const element = fixture(`<acme-toggle role="checkbox" label="Notifications"></acme-toggle>`);
    expect(element.getAttribute("role")).toBe("checkbox");
  });
});
