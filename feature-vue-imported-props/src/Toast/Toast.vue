<template>
  <div :class="['toast', `toast--${tone}`]" role="status" aria-live="polite">
    <p class="toast__message">{{ message }}</p>
    <slot name="action" />
    <button
      v-if="dismissible"
      type="button"
      class="toast__dismiss"
      aria-label="Dismiss notification"
      @click="emit('dismiss')"
    >
      ×
    </button>
  </div>
</template>

<script lang="ts" setup>
import { onMounted } from "vue";
import type { ToastProps } from "./toast";

const props = withDefaults(defineProps<ToastProps>(), {
  tone: "info",
  duration: 5000,
  dismissible: true,
});

const emit = defineEmits<{ dismiss: []; expire: [] }>();

onMounted(() => {
  if (props.duration > 0) setTimeout(() => emit("expire"), props.duration);
});
</script>

<style scoped>
.toast {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text);
}

.toast--success {
  background: var(--color-success-surface);
  color: var(--color-success-text);
}

.toast--danger {
  background: var(--color-danger-surface);
  color: var(--color-danger-text);
}

.toast__dismiss {
  margin-inline-start: auto;
  background: none;
  border: none;
  color: inherit;
}
</style>
