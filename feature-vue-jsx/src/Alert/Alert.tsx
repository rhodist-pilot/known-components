import { computed, defineComponent } from "vue";
import type { PropType } from "vue";
import { bindRender } from "../util/render.js";

export type AlertTone = "info" | "success" | "warning" | "danger";

/**
 * An alert tells the reader something happened that they did not ask about.
 *
 * Written in JSX rather than as a single-file component, which is what a Vue
 * library does once its markup depends on more branching than a template reads
 * well with. The markup is in the `.tsx`, and `setup` hands its render function
 * to `bindRender` rather than returning it, because it has a method to expose
 * as well.
 */
export const Alert = defineComponent({
  name: "AcmeAlert",

  props: {
    /** What the alert says. Rendered when no default slot is given. */
    text: {
      type: String,
      required: true,
    },
    /** Which meaning the alert carries, which decides its colour. */
    tone: {
      type: String as PropType<AlertTone>,
      default: "info",
    },
    /** Whether the reader can dismiss the alert. */
    closable: {
      type: Boolean,
      default: false,
    },
  },

  emits: {
    /** The reader dismissed the alert. */
    close: () => true,
  },

  setup(props, { emit, slots }) {
    const isUrgent = computed(() => props.tone === "danger" || props.tone === "warning");

    function close(): void {
      emit("close");
    }

    bindRender(() => (
      <div
        class={["acme-alert", `acme-alert--${props.tone}`]}
        role="alert"
        aria-live={isUrgent.value ? "assertive" : "polite"}
      >
        <span class="acme-alert__text">{slots.default?.() ?? props.text}</span>
        {props.closable ? (
          <button
            type="button"
            class="acme-alert__close"
            aria-label={`Dismiss ${props.text}`}
            onClick={close}
            onKeydown={close}
          >
            Dismiss
          </button>
        ) : null}
      </div>
    ));

    return { close };
  },
});

/**
 * A list of alerts, which renders differently while it is loading.
 *
 * Its render function returns more than once, which is ordinary for a component
 * with more than one render state and is the shape that made taking the first
 * return the walk reached the wrong answer.
 */
export const AlertList = defineComponent({
  name: "AcmeAlertList",

  props: {
    /** Accessible name for the set, since a list of alerts has no text of its own. */
    label: {
      type: String,
      required: true,
    },
    /** Whether the alerts are still being fetched. */
    loading: {
      type: Boolean,
      default: false,
    },
  },

  setup(props, { slots }) {
    return () => {
      if (props.loading) {
        return (
          <p class="acme-alert-list__loading" aria-busy="true">
            Loading
          </p>
        );
      }

      return (
        <ul class="acme-alert-list" role="list" aria-label={props.label}>
          {slots.default?.()}
        </ul>
      );
    };
  },
});
