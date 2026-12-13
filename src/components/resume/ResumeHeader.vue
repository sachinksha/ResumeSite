<template>
  <div class="resume-header">
    <div v-if="person.photo" class="photo">
      <img :src="person.photo" :alt="person.name" />
    </div>
    <div class="header-main">
      <h1 class="name">{{ person.name }}</h1>
      <p v-if="search.open" class="open-to-work">
        <span class="dot" aria-hidden="true"></span>{{ search.status }} · {{ search.availability }}
      </p>
      <p class="designation">{{ person.headline }}</p>
      <p v-if="search.open" class="pitch">{{ search.pitch }}</p>
      <p v-if="metaLine" class="header-meta-line">{{ metaLine }}</p>
      <p class="subtitle">{{ [person.education, person.experience].filter(Boolean).join(' | ') }}</p>
      <div class="actions no-print">
        <a v-if="search.open" :href="mailtoLink" class="get-in-touch">Get in touch</a>
        <a v-if="person.cvDocument" :href="person.cvDocument" class="cv-download" :class="{ secondary: search.open }" download>Download CV (PDF)</a>
      </div>
    </div>
    <div class="header-contact">
      <a :href="`mailto:${person.contact.email}`" class="contact-link">{{ person.contact.email }}</a>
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
const search = computed(() => props.person.jobSearch)
const mailtoLink = computed(() => `mailto:${props.person.contact.email}?subject=${encodeURIComponent(search.value.emailSubject)}`)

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

.open-to-work {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  margin-bottom: var(--spacing-xs);
  border: 1px solid var(--color-success);
  border-radius: 999px;
  color: var(--color-success);
  font-size: var(--font-size-sm);
  font-weight: 600;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--color-success);
}

.pitch {
  font-size: var(--font-size-base);
  color: var(--color-text);
  font-weight: 500;
  margin-bottom: var(--spacing-xs);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-xs);
}

.get-in-touch {
  display: inline-block;
  padding: 6px 14px;
  background-color: var(--color-success);
  color: #ffffff;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-sm);
  font-weight: 600;
  text-decoration: none;
}

[data-theme='dark'] .get-in-touch {
  color: #202124;
}

.get-in-touch:hover {
  filter: brightness(1.1);
}

.cv-download.secondary {
  background-color: transparent;
  color: var(--color-primary);
  border: 1px solid var(--color-primary);
}

.cv-download.secondary:hover {
  background-color: var(--color-primary-light);
}

.cv-download {
  display: inline-block;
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

  .actions {
    justify-content: center;
  }
}

/* On paper: a plain line, no pill. */
@media print {
  .open-to-work {
    border: none;
    padding: 0;
    color: #000;
    font-weight: 600;
  }

  .dot {
    display: none;
  }

  .pitch {
    color: #000;
  }
}
</style>
