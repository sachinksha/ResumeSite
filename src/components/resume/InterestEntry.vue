<template>
  <div class="interest-entry" :class="{ plain: !interest.description }">
    <span class="interest-name">{{ interest.name }}</span>
    <span v-if="interest.description" class="interest-desc">{{ interest.description }}</span>
  </div>
</template>

<script setup lang="ts">
import type { Interest } from '../../types/resume'

defineProps<{
  interest: Interest
}>()
</script>

<style scoped>
.interest-entry {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  background: var(--color-bg-secondary);
  border-top: 3px solid var(--color-primary-light);
}

.interest-name {
  font-weight: 600;
  color: var(--color-text);
}

.interest-desc {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}
</style>
