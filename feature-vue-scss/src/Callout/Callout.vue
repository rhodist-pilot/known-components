<script setup lang="ts">
/**
 * A callout draws a reader's attention to something beside the main flow,
 * without taking over the page the way a dialog does.
 */
import { computed } from "vue";

type CalloutTone = "info" | "warning";

const props = withDefaults(
  defineProps<{
    /** Which tone the callout carries. */
    tone?: CalloutTone;
    /** The heading, which names what the callout is about. */
    title: string;
    /** Whether the reader can collapse it. */
    collapsible?: boolean;
  }>(),
  { tone: "info", collapsible: false },
);

const classes = computed(() => ["callout", `callout--${props.tone}`]);
</script>

<template>
  <aside :class="classes" role="note" :aria-label="title">
    <p class="callout__title">{{ title }}</p>
    <div class="callout__body"><slot /></div>
    <button v-if="collapsible" class="callout__toggle" type="button" aria-label="Collapse">
      &minus;
    </button>
  </aside>
</template>

<style scoped lang="scss">
// Spacing, colour and type all come from the same variable file the rest of
// the system uses. None of this is a literal, and a CSS parser reads none of
// it — the parse ends on this comment.
@use "../styles/variables" as *;

.callout {
  display: flex;
  flex-direction: column;
  gap: $space-2;
  padding: $space-3;
  border-radius: $radius-md;
  border-inline-start-width: 4px;
  border-inline-start-style: solid;
  // The one value a theme can still move after the stylesheet has shipped.
  border-color: var(--callout-accent);
  background: $color-surface;
  color: $color-text;

  &--warning {
    background: $color-warning-surface;
    color: $color-warning-text;
  }

  &__title {
    margin: 0;
    font-size: $font-size-sm;
    font-weight: $font-weight-bold;
  }

  &__toggle {
    align-self: flex-end;
    background: none;
    border: none;
    color: inherit;
  }
}
</style>
