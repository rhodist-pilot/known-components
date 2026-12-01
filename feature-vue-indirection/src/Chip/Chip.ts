import { defineComponent, h } from "vue";
import type { PropType } from "vue";

export type ChipTone = "neutral" | "info" | "success" | "danger";

/**
 * The chip's props, declared apart from the component that uses them.
 *
 * A shared bag rather than an inline literal is how a Vue library lets several
 * components agree on an interface — `Chip` and `ChipGroup` both take `tone`,
 * and writing it twice is how the two drift apart.
 */
export const chipProps = {
  /** Text the chip displays. */
  label: {
    type: String,
    required: true,
  },
  /** Which meaning the chip carries, which decides its colour. */
  tone: {
    type: String as PropType<ChipTone>,
    default: "neutral",
  },
  /** Whether the chip can be dismissed by the reader. */
  dismissible: {
    type: Boolean,
    default: false,
  },
};

/** The group's props: the chips' shared tone, plus a name for the set. */
export const chipGroupProps = {
  /** Accessible name for the set of chips. */
  label: {
    type: String,
    required: true,
  },
  /** Applied to every chip in the group unless the chip overrides it. */
  tone: {
    type: String as PropType<ChipTone>,
    default: "neutral",
  },
};

/**
 * A chip labels something with a short, dismissible tag.
 *
 * Declared as a render function in a `.ts` file rather than as a single-file
 * component, which is what a library does once a component's markup is decided
 * by its props rather than written out.
 */
export const Chip = defineComponent({
  name: "AcmeChip",
  props: chipProps,
  emits: {
    /** The reader dismissed the chip. */
    dismiss: () => true,
  },
  setup(props, { emit, slots }) {
    return () =>
      h("span", { class: ["acme-chip", `acme-chip--${props.tone}`] }, [
        slots.default?.() ?? props.label,
        props.dismissible
          ? h(
              "button",
              {
                type: "button",
                class: "acme-chip__dismiss",
                "aria-label": `Dismiss ${props.label}`,
                onClick: () => emit("dismiss"),
              },
              "×",
            )
          : null,
      ]);
  },
});

/**
 * A labelled set of chips.
 *
 * Exported from the same module as `Chip`, which is the case that matters: a
 * file holding two components has to be read twice and give two answers.
 */
export const ChipGroup = defineComponent({
  name: "AcmeChipGroup",
  props: chipGroupProps,
  setup(props, { slots }) {
    return () =>
      h("div", { class: "acme-chip-group", role: "group", "aria-label": props.label }, [
        slots.default?.(),
      ]);
  },
});
