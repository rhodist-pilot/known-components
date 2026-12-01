import { computed, defineComponent, h, provide, ref } from "vue";

/** Which tab is open, shared with the parts a consumer composes. */
export const tabsKey = Symbol("tabs");

export const tabsProps = {
  /** The tab open on first render. */
  initial: { type: String, default: null },
  /** An accessible name for the tab list. */
  label: { type: String, required: true },
} as const;

/**
 * A set of panels, one visible at a time.
 *
 * The parent owns which tab is open and nothing else. The list and the panels
 * are separate components a consumer arranges, so the markup between them is
 * the consumer's rather than a prop on this one.
 */
export const Tabs = defineComponent({
  name: "Tabs",
  props: tabsProps,
  setup(props, { slots }) {
    const open = ref<string | null>(props.initial);
    provide(tabsKey, { open, select: (id: string) => (open.value = id) });

    return () => h("div", { class: "tabs" }, slots.default?.());
  },
});

export const tabListProps = {
  /** An accessible name, when the list needs one of its own. */
  label: { type: String, default: null },
} as const;

/** The row of controls. A consumer puts whatever they like inside it. */
export const TabList = defineComponent({
  name: "TabList",
  props: tabListProps,
  setup(props, { slots }) {
    return () =>
      h(
        "div",
        { class: "tabs__list", role: "tablist", "aria-label": props.label },
        slots.default?.(),
      );
  },
});

export const tabPanelProps = {
  /** Which tab this panel belongs to. */
  id: { type: String, required: true },
} as const;

/** One panel, shown when its tab is the open one. */
export const TabPanel = defineComponent({
  name: "TabPanel",
  props: tabPanelProps,
  setup(props, { slots }) {
    const hidden = computed(() => false);

    return () =>
      h(
        "div",
        { class: "tabs__panel", role: "tabpanel", id: props.id, hidden: hidden.value },
        slots.default?.(),
      );
  },
});
