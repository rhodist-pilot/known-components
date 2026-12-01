import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import { AcmeTabs } from "./index.js";
import { TabList, TabPanel, Tabs } from "./Tabs.js";

describe("Tabs", () => {
  it("carries its parts, so AcmeTabs.TabList resolves", () => {
    expect(AcmeTabs.TabList).toBe(TabList);
    expect(AcmeTabs.TabPanel).toBe(TabPanel);
  });

  it("renders whatever a consumer composes inside it", () => {
    const wrapper = mount(Tabs, {
      props: { label: "Sections" },
      slots: { default: "<span class='marker' />" },
    });
    expect(wrapper.find(".marker").exists()).toBe(true);
  });

  it("gives the list a tablist role and an accessible name", () => {
    const wrapper = mount(TabList, { props: { label: "Sections" } });
    expect(wrapper.attributes("role")).toBe("tablist");
    expect(wrapper.attributes("aria-label")).toBe("Sections");
  });

  it("gives a panel a tabpanel role and the id its tab points at", () => {
    const wrapper = mount(TabPanel, { props: { id: "billing" } });
    expect(wrapper.attributes("role")).toBe("tabpanel");
    expect(wrapper.attributes("id")).toBe("billing");
  });

  it("renders an empty list rather than failing when nothing is composed", () => {
    const wrapper = mount(TabList, { props: { label: "Sections" } });
    expect(wrapper.text()).toBe("");
  });
});
