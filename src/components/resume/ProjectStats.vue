<template>
  <span v-if="stats" class="project-stats">{{ describeStats(stats) }}</span>
</template>

<script setup lang="ts">
import { describeStats, usePlayStats } from '../../composables/usePlayStats'

const props = defineProps<{
  /** The game's id in game-telemetry; nothing is shown without one. */
  app?: string
}>()

const stats = usePlayStats(() => props.app)
</script>

<style scoped>
.project-stats {
  font-size: var(--font-size-xs);
  color: var(--color-success);
  font-weight: 600;
}
</style>
