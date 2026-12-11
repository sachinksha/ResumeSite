<template>
  <dl class="skill-groups">
    <div v-for="group in groups" :key="group.group" class="skill-group">
      <dt class="group-name">{{ group.group }}</dt>
      <dd class="group-items">
        <span v-for="item in group.items" :key="item" class="tech-badge">{{ item }}</span>
      </dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
import type { SkillGroup } from '../../types/resume'

defineProps<{
  groups: SkillGroup[]
}>()
</script>

<style scoped>
.skill-groups {
  display: grid;
  gap: var(--spacing-sm);
  margin: 0;
}

.skill-group {
  display: grid;
  grid-template-columns: 11rem 1fr;
  gap: var(--spacing-sm);
  align-items: baseline;
}

.group-name {
  font-weight: 600;
  font-size: var(--font-size-sm);
  color: var(--color-text);
}

.group-items {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  margin: 0;
}

.tech-badge {
  padding: 2px 8px;
  background-color: var(--color-primary-light);
  color: var(--color-primary);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  font-weight: 500;
}

@media (max-width: 640px) {
  .skill-group {
    grid-template-columns: 1fr;
    gap: var(--spacing-xs);
  }
}
</style>
