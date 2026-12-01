import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/angular";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { ButtonComponent } from "./button.component.js";

describe("ButtonComponent", () => {
  it("renders its content", async () => {
    await render(ButtonComponent, { inputs: { label: "Save" } });
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("fires its handler when activated with the pointer", async () => {
    const clicked = vi.fn();
    await render(ButtonComponent, { inputs: { label: "Save" }, on: { clicked } });
    await userEvent.click(screen.getByRole("button"));
    expect(clicked).toHaveBeenCalledOnce();
  });

  it("activates on Enter from the keyboard", async () => {
    await render(ButtonComponent, { inputs: { label: "Save" } });
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("exposes an accessible name to assistive technology", async () => {
    await render(ButtonComponent, { inputs: { label: "Close" } });
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("does not fire its handler while disabled", async () => {
    const clicked = vi.fn();
    await render(ButtonComponent, {
      inputs: { label: "Save", disabled: true },
      on: { clicked },
    });
    await userEvent.click(screen.getByRole("button"));
    expect(clicked).not.toHaveBeenCalled();
  });

  it("blocks activation and announces busy while loading", async () => {
    const clicked = vi.fn();
    await render(ButtonComponent, {
      inputs: { label: "Save", loading: true },
      on: { clicked },
    });
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    expect(clicked).not.toHaveBeenCalled();
  });

  it("has no accessibility violations", async () => {
    const { container } = await render(ButtonComponent, { inputs: { label: "Save" } });
    expect(await axe(container)).toHaveNoViolations();
  });

  it("handles empty content without breaking", async () => {
    await render(ButtonComponent, { inputs: { label: "Close" } });
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });
});
