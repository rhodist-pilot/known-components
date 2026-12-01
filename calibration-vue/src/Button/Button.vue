<script setup lang="ts">
import { ref } from "vue";

/**
 * A button triggers an action or event. Use it for operations the user performs
 * in place, such as submitting a form, opening a dialog, or confirming a
 * destructive action. For navigation between pages, use a Link instead so the
 * browser's own affordances continue to work.
 */

interface Props {
  /** Visual emphasis of the button. */
  variant?: "primary" | "secondary" | "ghost";
  /** Prevents interaction and dims the button. */
  disabled?: boolean;
  /** Shows a pending indicator and blocks further activation. */
  loading?: boolean;
  /** Accessible name, when the button has no visible text of its own. */
  label?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "primary",
  disabled: false,
  loading: false,
  label: "",
});

const emit = defineEmits<{
  /** Fires when the button is activated by pointer or keyboard. */
  click: [event: MouseEvent];
}>();

defineSlots<{
  /** Button content. */
  default(): unknown;
  /** Rendered before the label. */
  icon(): unknown;
}>();

const pressed = ref(false);

function onClick(event: MouseEvent): void {
  if (props.disabled || props.loading) return;
  pressed.value = true;
  emit("click", event);
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === "Enter" || event.key === " ") pressed.value = true;
}
</script>

<template>
  <button
    type="button"
    :class="['button', { secondary: variant === 'secondary', ghost: variant === 'ghost' }]"
    :disabled="disabled || loading"
    :aria-busy="loading"
    :aria-label="label || undefined"
    :aria-pressed="pressed"
    @click="onClick"
    @keydown="onKeydown"
  >
    <span v-if="loading" class="spinner" aria-hidden="true" />
    <slot name="icon" />
    <slot />
  </button>
</template>

<style scoped>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2, 0.5rem);

  background-color: var(--color-action-primary, #1d4ed8);
  color: var(--color-text-inverse, #ffffff);
  padding-inline-start: var(--space-3, 0.75rem);
  padding-inline-end: var(--space-3, 0.75rem);
  padding-top: var(--space-2, 0.5rem);
  padding-bottom: var(--space-2, 0.5rem);

  font-family: var(--font-family-body, system-ui);
  font-size: var(--font-size-body, 0.875rem);
  font-weight: var(--font-weight-medium, 500);
  line-height: var(--line-height-body, 1.25);

  border-radius: var(--radius-md, 6px);
  border-width: var(--border-width-none, 0);
  box-shadow: var(--elevation-1, 0 1px 2px rgb(0 0 0 / 0.06));

  overflow: hidden;
  text-overflow: ellipsis;
  transition: var(--motion-duration-fast, 120ms);
}

.secondary {
  background-color: var(--color-surface-raised, #f3f4f6);
  color: var(--color-text-primary, #111827);
}

.ghost {
  background-color: var(--color-surface-transparent, rgb(0 0 0 / 0));
  color: var(--color-text-primary, #111827);
}

.spinner {
  inline-size: var(--size-icon-sm, 1rem);
  block-size: var(--size-icon-sm, 1rem);
}

@media (prefers-reduced-motion: reduce) {
  .button {
    transition: none;
  }
}
</style>
