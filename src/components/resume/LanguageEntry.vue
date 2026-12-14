<template>
  <div class="language-entry">
    <span class="lang-name">{{ language.name }}</span>
    <span class="lang-level" :aria-label="language.proficiency">
      <span v-for="i in 3" :key="i" class="dot" :class="{ on: i <= level }" aria-hidden="true" />
      <span class="lang-proficiency">{{ language.proficiency }}</span>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Language } from '../../types/resume'

const props = defineProps<{
  language: Language
}>()

// Three dots: fluent, working, or anything else (e.g. "JLPT N5") as a beginner.
const level = computed(() => {
  const p = props.language.proficiency.toLowerCase()
  return p.includes('fluent') || p.includes('native') ? 3 : p.includes('working') ? 2 : 1
})
</script>

<style scoped>
.language-entry {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  background: var(--color-bg-secondary);
}

.lang-name {
  font-weight: 600;
  color: var(--color-text);
}

.lang-level {
  display: flex;
  align-items: center;
  gap: 4px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-border);
}

.dot.on {
  background: var(--color-primary);
}

.lang-proficiency {
  margin-left: 4px;
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
}
</style>
