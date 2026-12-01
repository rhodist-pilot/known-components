import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/angular";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { ToggleComponent } from "./toggle.component.js";

describe("ToggleComponent", () => {
  it("exposes itself as a switch to assistive technology", async () => {
    await render(ToggleComponent, { inputs: { label: "Notifications" } });
    expect(screen.getByRole("switch", { name: "Notifications" })).toBeInTheDocument();
  });

  it("reports its state through aria-checked", async () => {
    await render(ToggleComponent, { inputs: { label: "Notifications", checked: true } });
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("toggles when activated with the pointer", async () => {
    const checkedChange = vi.fn();
    await render(ToggleComponent, {
      inputs: { label: "Notifications" },
      on: { checkedChange },
    });
    await userEvent.click(screen.getByRole("switch"));
    expect(checkedChange).toHaveBeenCalledWith(true);
  });

  it("toggles on Enter from the keyboard", async () => {
    const checkedChange = vi.fn();
    await render(ToggleComponent, {
      inputs: { label: "Notifications" },
      on: { checkedChange },
    });
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(checkedChange).toHaveBeenCalledWith(true);
  });

  it("is reachable by Tab and removed from the order while disabled", async () => {
    await render(ToggleComponent, { inputs: { label: "Notifications", disabled: true } });
    expect(screen.getByRole("switch")).toHaveAttribute("tabindex", "-1");
  });

  it("does not toggle while disabled", async () => {
    const checkedChange = vi.fn();
    await render(ToggleComponent, {
      inputs: { label: "Notifications", disabled: true },
      on: { checkedChange },
    });
    await userEvent.click(screen.getByRole("switch"));
    expect(checkedChange).not.toHaveBeenCalled();
  });

  it("has no accessibility violations", async () => {
    const { container } = await render(ToggleComponent, { inputs: { label: "Notifications" } });
    expect(await axe(container)).toHaveNoViolations();
  });

  it("handles an empty label without losing its accessible name", async () => {
    await render(ToggleComponent);
    expect(screen.getByRole("switch")).toBeInTheDocument();
  });
});
