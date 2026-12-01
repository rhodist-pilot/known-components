<!-- rhodist-ignore — kept so an old page still builds; not part of the system. -->
<script setup lang="ts">
/**
 * The marker here is an HTML comment above everything, which is where an author
 * who does not write Vue every day would put it.
 *
 * Detection finds this file perfectly well — that is the point of the fixture.
 * It is withheld because the file says so, not because anything failed to read
 * it.
 */
defineProps<{ message: string }>();
</script>

<template>
  <div class="retired" role="note">{{ message }}</div>
</template>
