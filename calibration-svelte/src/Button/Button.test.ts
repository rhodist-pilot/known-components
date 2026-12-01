import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import Button from "./Button.svelte";

describe("Button", () => {
  it("renders its content", async () => {
    render(Button, { props: { children: "Save" } });
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("fires its handler when activated with the pointer", async () => {
    const onclick = vi.fn();
    render(Button, { props: { children: "Save", onclick } });
    await userEvent.click(screen.getByRole("button"));
    expect(onclick).toHaveBeenCalledOnce();
  });

  it("activates on Enter from the keyboard", async () => {
    render(Button, { props: { children: "Save" } });
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("exposes an accessible name to assistive technology", async () => {
    render(Button, { props: { label: "Close", children: "Save" } });
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("does not fire its handler while disabled", async () => {
    const onclick = vi.fn();
    render(Button, { props: { disabled: true, onclick, children: "Save" } });
    await userEvent.click(screen.getByRole("button"));
    expect(onclick).not.toHaveBeenCalled();
  });

  it("blocks activation and announces busy while loading", async () => {
    const onclick = vi.fn();
    render(Button, { props: { loading: true, onclick, children: "Save" } });
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    expect(onclick).not.toHaveBeenCalled();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(Button, { props: { children: "Save" } });
    expect(await axe(container)).toHaveNoViolations();
  });

  it("handles empty content without breaking", async () => {
    render(Button, { props: { label: "Close" } });
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });
});
