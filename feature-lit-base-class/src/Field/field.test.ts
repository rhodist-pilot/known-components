import { describe, expect, it, vi } from "vitest";
import { fixture, screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import "./field.js";

describe("Field", () => {
  it("renders its label against its input", async () => {
    fixture(`<acme-field label="Email"></acme-field>`);
    expect(screen.getByRole("textbox", { name: "Email" })).toBeInTheDocument();
  });

  it("fires its handler when the value is committed", async () => {
    const onChanged = vi.fn();
    const element = fixture(`<acme-field label="Email"></acme-field>`);
    element.addEventListener("changed", onChanged);
    await userEvent.type(screen.getByRole("textbox"), "a@example.com");
    expect(onChanged).toHaveBeenCalled();
  });

  it("does not accept input while disabled", async () => {
    fixture(`<acme-field label="Email" disabled></acme-field>`);
    await userEvent.type(screen.getByRole("textbox"), "typed");
    expect(screen.getByRole("textbox")).toHaveValue("");
  });

  it("marks the input invalid when it carries a validation message", async () => {
    fixture(`<acme-field label="Email" validation-message="Not an email"></acme-field>`);
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });

  it("exposes its validation message to assistive technology", async () => {
    fixture(`<acme-field label="Email" validation-message="Not an email"></acme-field>`);
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription("Not an email");
  });

  it("has no accessibility violations", async () => {
    const element = fixture(`<acme-field label="Email"></acme-field>`);
    expect(await axe(element)).toHaveNoViolations();
  });
});
