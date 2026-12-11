<template>
  <div class="resume-header">
    <div v-if="person.photo" class="photo">
      <img :src="person.photo" :alt="person.name" />
    </div>
    <div class="header-main">
      <h1 class="name">{{ person.name }}</h1>
      <p class="designation">{{ person.headline }}</p>
      <p v-if="metaLine" class="header-meta-line">{{ metaLine }}</p>
      <p class="subtitle">{{ [person.education, person.experience].filter(Boolean).join(' | ') }}</p>
      <a v-if="person.cvDocument" :href="person.cvDocument" class="cv-download no-print" download>Download CV (PDF)</a>
    </div>
    <div class="header-contact">
      <a :href="`mailto:${person.contact.email}`" class="contact-link">{{ person.contact.email }}</a>
      <span class="contact-item">{{ person.contact.phone }}</span>
      <a :href="person.contact.linkedIn" target="_blank" rel="noopener noreferrer" class="contact-link">{{ person.contact.linkedIn }}</a>
      <a :href="person.contact.github" target="_blank" rel="noopener noreferrer" class="contact-link">{{ person.contact.github }}</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Person } from '../../types/resume'

const props = defineProps<{
  person: Person
}>()

/** "Mysuru, India | Indian National | Open to Relocate to …" */
const metaLine = computed(() => [props.person.location, props.person.nationality, props.person.relocation].filter(Boolean).join(' | '))
</script>

<style scoped>
.resume-header {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-lg);
  padding: var(--spacing-xl) 0;
  border-bottom: 2px solid var(--color-primary);
  margin-bottom: var(--spacing-lg);
}

.photo {
  flex-shrink: 0;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--color-border);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.photo img {
  width: 100%;
  height: 100%;
  image-rendering: auto;
}

.header-main {
  flex: 1;
}

.name {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: var(--spacing-xs);
}

.designation {
  font-size: var(--font-size-lg);
  color: var(--color-primary);
  font-weight: 500;
  margin-bottom: var(--spacing-xs);
}

.header-meta-line {
  font-size: var(--font-size-sm);
  color: var(--color-text);
  margin-bottom: var(--spacing-xs);
}

.cv-download {
  display: inline-block;
  margin-top: var(--spacing-xs);
  padding: 6px 14px;
  background-color: var(--color-primary);
  color: var(--color-text-on-primary);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-sm);
  font-weight: 600;
  text-decoration: none;
}

.cv-download:hover {
  background-color: var(--color-primary-hover);
}

.subtitle {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-sm);
}



.header-contact {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  flex-shrink: 0;
  text-align: right;
}

.contact-item {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.contact-link {
  font-size: var(--font-size-sm);
  color: var(--color-primary);
  text-decoration: none;
}

.contact-link:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .resume-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .header-contact {
    text-align: center;
  }
}
</style>
