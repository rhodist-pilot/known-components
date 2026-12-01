import { describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import Toast from "./Toast.vue";

describe("Toast", () => {
  it("announces itself politely rather than interrupting", () => {
    const wrapper = mount(Toast, { props: { message: "Saved." } });
    expect(wrapper.attributes("role")).toBe("status");
    expect(wrapper.attributes("aria-live")).toBe("polite");
  });

  it("renders the message it was given", () => {
    const wrapper = mount(Toast, { props: { message: "Invitation sent." } });
    expect(wrapper.text()).toContain("Invitation sent.");
  });

  it("carries the tone as a modifier class", () => {
    const wrapper = mount(Toast, { props: { message: "Gone.", tone: "danger" } });
    expect(wrapper.classes()).toContain("toast--danger");
  });

  it("gives the dismiss button an accessible name", () => {
    const wrapper = mount(Toast, { props: { message: "Saved." } });
    expect(wrapper.get("button").attributes("aria-label")).toBe("Dismiss notification");
  });

  it("emits dismiss when the button is activated", async () => {
    const wrapper = mount(Toast, { props: { message: "Saved." } });
    await wrapper.get("button").trigger("click");
    expect(wrapper.emitted("dismiss")).toHaveLength(1);
  });

  it("offers no dismiss button when it is not dismissible", () => {
    const wrapper = mount(Toast, { props: { message: "Saved.", dismissible: false } });
    expect(wrapper.find("button").exists()).toBe(false);
  });

  it("expires after its duration", () => {
    vi.useFakeTimers();
    const wrapper = mount(Toast, { props: { message: "Saved.", duration: 1000 } });
    vi.advanceTimersByTime(1000);
    expect(wrapper.emitted("expire")).toHaveLength(1);
    vi.useRealTimers();
  });

  it("never expires when the duration is zero", () => {
    // The empty case, and the one that matters for a reader who needs longer
    // than the timer allows.
    vi.useFakeTimers();
    const wrapper = mount(Toast, { props: { message: "Saved.", duration: 0 } });
    vi.advanceTimersByTime(60_000);
    expect(wrapper.emitted("expire")).toBeUndefined();
    vi.useRealTimers();
  });

  it("handles an empty message without collapsing", () => {
    const wrapper = mount(Toast, { props: { message: "" } });
    expect(wrapper.find(".toast__message").exists()).toBe(true);
  });

  it("renders the action slot when one is given", () => {
    const wrapper = mount(Toast, {
      props: { message: "Draft discarded." },
      slots: { action: "<button>Undo</button>" },
    });
    expect(wrapper.text()).toContain("Undo");
  });
});
