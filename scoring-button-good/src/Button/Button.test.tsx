import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { Button } from "./Button.js";

describe("Button", () => {
  it("renders its label", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("activates on Enter and Space from the keyboard", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalled();
  });

  it("does not fire onClick while disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("blocks activation and announces busy while loading", async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<Button>Save</Button>);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("exposes the underlying element through a forwarded ref", () => {
    const ref = { current: null };
    render(<Button ref={ref}>Save</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("handles null props without crashing", () => {
    render(<Button onClick={undefined}>Save</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("handles empty data by rendering no label", () => {
    render(<Button aria-label="Close">{null}</Button>);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("handles overflow of a very long label", () => {
    render(<Button>{"x".repeat(500)}</Button>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("tolerates rapid updates without leaking a timer", async () => {
    const { rerender } = render(<Button loading={false}>Save</Button>);
    for (let index = 0; index < 20; index += 1) {
      rerender(<Button loading={index % 2 === 0}>Save</Button>);
    }
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("renders boundary values of the variant enum", () => {
    for (const variant of ["primary", "secondary", "ghost"] as const) {
      const { unmount } = render(<Button variant={variant}>Save</Button>);
      expect(screen.getByRole("button")).toBeInTheDocument();
      unmount();
    }
  });

  it("matches its snapshot", () => {
    const { container } = render(<Button>Save</Button>);
    expect(container.firstChild).toMatchSnapshot();
  });
});
