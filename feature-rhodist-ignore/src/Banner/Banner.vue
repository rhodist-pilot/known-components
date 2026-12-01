<script setup lang="ts">
/**
 * A banner carries one message about the page as a whole, at the top of it.
 *
 * This file is detected, and it is the control: the marker is only a marker
 * where an author would write one.
 */
import { computed } from "vue";

type BannerTone = "info" | "warning";

const props = withDefaults(
  defineProps<{
    /** Which tone the banner carries. */
    tone?: BannerTone;
    /** The message, which is the whole of what a banner says. */
    message: string;
    /** Whether the reader can dismiss it. */
    dismissible?: boolean;
  }>(),
  { tone: "info", dismissible: false },
);

const emit = defineEmits<{
  /** Raised when the reader dismisses the banner. */
  (event: "dismiss"): void;
}>();

const classes = computed(() => ["banner", `banner--${props.tone}`]);

// A marker below the leading region is prose, not a declaration: this comment
// says the word rhodist-ignore and this component is still compiled. That is
// the boundary the rule draws, and it is why the check stops at the first line
// of code rather than searching the file.
const label = computed(() => (props.tone === "warning" ? "Warning" : "Information"));
</script>

<template>
  <div :class="classes" role="status" :aria-label="label">
    <p class="banner__message">{{ message }}</p>
    <button
      v-if="dismissible"
      class="banner__dismiss"
      type="button"
      aria-label="Dismiss"
      @click="emit('dismiss')"
    >
      ×
    </button>
  </div>
</template>
