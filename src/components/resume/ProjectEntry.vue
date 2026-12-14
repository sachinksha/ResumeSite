<template>
  <div class="project-entry">
    <span class="project-name">{{ project.name }}</span>
    <p v-if="project.description" class="project-desc">{{ project.description }}</p>
    <p v-if="stats" class="project-stats">{{ describeStats(stats) }}</p>
    <div class="project-links">
      <a v-if="project.page" :href="`/projects/${project.page}/`" class="project-link details">Screenshots and details</a>
      <a :href="project.link" target="_blank" rel="noopener noreferrer" class="project-link">
        {{ project.link }}
      </a>
      <a v-if="project.source && project.source !== project.link" :href="project.source" target="_blank" rel="noopener noreferrer" class="project-link">
        Source
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Project } from '../../types/resume'
import { describeStats, usePlayStats } from '../../composables/usePlayStats'

const props = defineProps<{
  project: Project
}>()

const stats = usePlayStats(() => props.project.statsApp)
</script>

<style scoped>
.project-entry {
  padding: var(--spacing-xs) 0;
  border-bottom: 1px solid var(--color-border-light);
}

.project-entry:last-child {
  border-bottom: none;
}

.project-name {
  font-weight: 500;
  font-size: var(--font-size-base);
  color: var(--color-text);
}

.project-desc {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-top: var(--spacing-xs);
}

.project-stats {
  font-size: var(--font-size-xs);
  color: var(--color-success);
  font-weight: 600;
  margin-top: 2px;
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  margin-top: var(--spacing-xs);
}

.project-link {
  font-size: var(--font-size-sm);
  text-decoration: none;
}

.project-link.details {
  font-weight: 600;
}
</style>
