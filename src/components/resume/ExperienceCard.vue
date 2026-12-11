<template>
  <div class="experience-card">
    <div class="card-header">
      <div class="card-title-row">
        <h3 class="company">{{ job.company }}</h3>
        <span class="duration">{{ job.from }} – {{ job.to }}</span>
      </div>
      <p class="designation">{{ job.title }}</p>
      <p v-if="job.location" class="location">{{ job.location }}</p>
    </div>
    <div class="card-body">
      <ul v-if="job.highlights.length" class="highlights-list">
        <li v-for="highlight in job.highlights" :key="highlight.text" class="highlight-item">
          {{ highlight.text }}
          <ul v-if="highlight.points?.length" class="highlight-points">
            <li v-for="point in highlight.points" :key="point">{{ point }}</li>
          </ul>
        </li>
      </ul>
      <div v-if="job.techStack.length" class="tech-stack">
        <span class="tech-label">Tech Stack:</span>
        <span v-for="tech in job.techStack" :key="tech" class="tech-badge">{{ tech }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Job } from '../../types/resume'

defineProps<{
  job: Job
}>()
</script>

<style scoped>
.experience-card {
  padding: var(--spacing-md);
  border: 1px solid var(--color-border-light);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
  transition: box-shadow 0.15s;
}

.experience-card:hover {
  box-shadow: var(--shadow-sm);
}

.card-header {
  margin-bottom: var(--spacing-sm);
}

.card-title-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xs);
}

.company {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--color-text);
}

.duration {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  white-space: nowrap;
}

.designation {
  font-size: var(--font-size-sm);
  color: var(--color-primary);
  font-weight: 500;
  margin-bottom: var(--spacing-xs);
}

.location {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.card-body {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
}




.highlights-list {
  margin: 0 0 var(--spacing-sm) 1.1rem;
  padding: 0;
  list-style: disc;
  color: var(--color-text-secondary);
}

.highlight-item {
  margin-bottom: var(--spacing-xs);
  line-height: 1.6;
}

.highlight-points {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2px var(--spacing-md);
  margin: var(--spacing-xs) 0 0;
  padding: 0;
  list-style: none;
}

.highlight-points li {
  position: relative;
  padding-left: 1rem;
  color: var(--color-text);
  font-weight: 500;
}

.highlight-points li::before {
  content: '–';
  position: absolute;
  left: 0;
  color: var(--color-primary);
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-xs);
}

.tech-label {
  font-weight: 500;
  color: var(--color-text);
  margin-right: var(--spacing-xs);
}

.tech-badge {
  display: inline-block;
  padding: 2px 8px;
  background-color: var(--color-primary-light);
  color: var(--color-primary);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  font-weight: 500;
}
</style>
