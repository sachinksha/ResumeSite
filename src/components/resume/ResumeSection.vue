<template>
  <section v-if="visible" class="resume-section">
    <h2 class="section-title">
      <a v-if="href" :href="href" class="title-link">{{ title }}</a>
      <template v-else>{{ title }}</template>
      <a v-if="href && linkText" :href="href" class="title-more no-print">{{ linkText }} →</a>
    </h2>
    <div class="section-body">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  visible: boolean
  /** Makes the title a link, e.g. to the full projects page. */
  href?: string
  /** Shown at the right of the title, e.g. "All projects". */
  linkText?: string
}>()
</script>

<style scoped>
.resume-section {
  margin-bottom: var(--spacing-xl);
}

.section-title {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--spacing-md);
}

.title-link {
  color: inherit;
  text-decoration: none;
}

.title-link:hover {
  color: var(--color-primary);
}

.title-more {
  font-size: var(--font-size-sm);
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.section-body {
  padding-top: var(--spacing-sm);
}
</style>
