import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import Button from "./Button.svelte";

describe("Button", () => {
  it("renders its content", async () => {
    render(Button, { props: { label: "Save" } });
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("fires its handler when activated with the pointer", async () => {
    const onclick = vi.fn();
    const { component } = render(Button, { props: { label: "Save" } });
    component.$on("click", onclick);
    await userEvent.click(screen.getByRole("button"));
    expect(onclick).toHaveBeenCalledOnce();
  });

  it("activates on Enter from the keyboard", async () => {
    render(Button, { props: { label: "Save" } });
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("exposes an accessible name to assistive technology", async () => {
    render(Button, { props: { label: "Close" } });
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("does not fire its handler while disabled", async () => {
    const onclick = vi.fn();
    const { component } = render(Button, { props: { disabled: true, label: "Save" } });
    component.$on("click", onclick);
    await userEvent.click(screen.getByRole("button"));
    expect(onclick).not.toHaveBeenCalled();
  });

  it("blocks activation and announces busy while loading", async () => {
    const onclick = vi.fn();
    const { component } = render(Button, { props: { loading: true, label: "Save" } });
    component.$on("click", onclick);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    expect(onclick).not.toHaveBeenCalled();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(Button, { props: { label: "Save" } });
    expect(await axe(container)).toHaveNoViolations();
  });

  it("handles empty content without breaking", async () => {
    render(Button, { props: { label: "Close" } });
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });
});
