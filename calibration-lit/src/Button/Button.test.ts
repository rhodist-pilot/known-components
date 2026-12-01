import { describe, expect, it, vi } from "vitest";
import { fixture, screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import "./Button.js";

describe("Button", () => {
  it("renders its content", async () => {
    const element = fixture(`<acme-button>Save</acme-button>`);
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
    expect(element).toBeDefined();
  });

  it("fires its handler when activated with the pointer", async () => {
    const onClicked = vi.fn();
    const element = fixture(`<acme-button>Save</acme-button>`);
    element.addEventListener("clicked", onClicked);
    await userEvent.click(screen.getByRole("button"));
    expect(onClicked).toHaveBeenCalledOnce();
  });

  it("activates on Enter from the keyboard", async () => {
    fixture(`<acme-button>Save</acme-button>`);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("exposes an accessible name to assistive technology", async () => {
    fixture(`<acme-button label="Close">Save</acme-button>`);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("does not fire its handler while disabled", async () => {
    const onClicked = vi.fn();
    const element = fixture(`<acme-button disabled>Save</acme-button>`);
    element.addEventListener("clicked", onClicked);
    await userEvent.click(screen.getByRole("button"));
    expect(onClicked).not.toHaveBeenCalled();
  });

  it("blocks activation and announces busy while loading", async () => {
    const onClicked = vi.fn();
    const element = fixture(`<acme-button loading>Save</acme-button>`);
    element.addEventListener("clicked", onClicked);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    expect(onClicked).not.toHaveBeenCalled();
  });

  it("has no accessibility violations", async () => {
    const element = fixture(`<acme-button>Save</acme-button>`);
    expect(await axe(element)).toHaveNoViolations();
  });

  it("handles empty content without breaking", async () => {
    fixture(`<acme-button label="Close"></acme-button>`);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });
});
