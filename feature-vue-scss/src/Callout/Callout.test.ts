import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import Callout from "./Callout.vue";

describe("Callout", () => {
  it("names itself with its title", () => {
    const wrapper = mount(Callout, { props: { title: "Before you start" } });
    expect(wrapper.attributes("aria-label")).toBe("Before you start");
    expect(wrapper.attributes("role")).toBe("note");
  });

  it("carries the info tone by default", () => {
    const wrapper = mount(Callout, { props: { title: "Note" } });
    expect(wrapper.classes()).toContain("callout--info");
  });

  it("carries the warning tone when asked", () => {
    const wrapper = mount(Callout, { props: { title: "Careful", tone: "warning" } });
    expect(wrapper.classes()).toContain("callout--warning");
  });

  it("offers no collapse control unless it is collapsible", () => {
    const wrapper = mount(Callout, { props: { title: "Note" } });
    expect(wrapper.find(".callout__toggle").exists()).toBe(false);
  });

  it("offers one when it is", () => {
    const wrapper = mount(Callout, { props: { title: "Note", collapsible: true } });
    expect(wrapper.find(".callout__toggle").attributes("aria-label")).toBe("Collapse");
  });

  it("renders an empty body rather than failing when nothing is slotted", () => {
    const wrapper = mount(Callout, { props: { title: "Note" } });
    expect(wrapper.find(".callout__body").text()).toBe("");
  });
});
