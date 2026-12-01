<script setup lang="ts">
// rhodist-ignore — the shared shell every card in this system builds on. It is
// never rendered on its own and has no consumer, so the contract's questions
// have no answers for it.
//
// The marker sits *under* the block tag on purpose. A single-file component's
// natural place for a file-level comment is inside its script, and the tag
// above it is not code in any sense its author would recognise — so the rule
// steps over a block tag and would otherwise be "at the top of the file, except
// in Vue".
import { computed } from "vue";

const props = withDefaults(defineProps<{ padded?: boolean }>(), { padded: true });

const classes = computed(() => ["card-shell", props.padded ? "card-shell--padded" : ""]);
</script>

<template>
  <div :class="classes"><slot /></div>
</template>
