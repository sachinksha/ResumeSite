<template>
  <button class="theme-toggle" :aria-label="`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`" @click="toggle">
    <span v-if="theme === 'light'" aria-hidden="true">&#9790;</span>
    <span v-else aria-hidden="true">&#9728;</span>
  </button>
</template>

<script setup lang="ts">
import { useTheme } from '../../composables/useTheme'

const { theme, toggle } = useTheme()
</script>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-bg-card);
  color: var(--color-text);
  font-size: 1.125rem;
  transition: background-color 0.15s;
}

.theme-toggle:hover {
  background: var(--color-bg-secondary);
}
</style>
