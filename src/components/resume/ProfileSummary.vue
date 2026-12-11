<template>
  <div class="profile-summary">
    <ul v-if="points.length" class="profile-points">
      <li v-for="(point, index) in points" :key="index">{{ point }}</li>
    </ul>
    <p v-else-if="introduction" class="introduction-text">{{ introduction }}</p>
    <dl v-if="showMetrics && metrics.length" class="metrics" aria-label="Key results">
      <div v-for="metric in metrics" :key="metric.label" class="metric">
        <dt class="metric-value">{{ metric.value }}</dt>
        <dd class="metric-label">{{ metric.label }}</dd>
      </div>
    </dl>
  </div>
</template>

<script setup lang="ts">
import type { KeyMetric } from '../../types/resume'

defineProps<{
  points: string[]
  introduction: string
  metrics: KeyMetric[]
  showMetrics: boolean
}>()
</script>

<style scoped>
.profile-points {
  margin: 0 0 var(--spacing-md) 1.1rem;
  padding: 0;
  list-style: disc;
  color: var(--color-text-secondary);
  line-height: 1.7;
}

.profile-points li {
  margin-bottom: var(--spacing-xs);
}

.introduction-text {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin-bottom: var(--spacing-md);
}

.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: var(--spacing-sm);
  margin: 0;
}

.metric {
  padding: var(--spacing-sm) var(--spacing-md);
  border-left: 3px solid var(--color-primary);
  background-color: var(--color-primary-light);
  border-radius: var(--radius-sm);
}

.metric-value {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1.2;
}

.metric-label {
  margin: 2px 0 0;
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  line-height: 1.4;
}
</style>
