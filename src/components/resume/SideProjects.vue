<template>
  <div class="side-projects">
    <ul class="featured">
      <li v-for="p in featured" :key="p.name">
        <a :href="`/projects/${p.page}/`" class="feature-card">
          <img v-if="p.cover" :src="p.cover" alt="" loading="lazy" decoding="async" class="no-print" />
          <span class="feature-body">
            <span class="feature-name">{{ p.name }}</span>
            <span class="feature-tagline">{{ p.tagline }}</span>
            <ProjectStats :app="p.statsApp" />
            <span class="feature-more">Screenshots and details →</span>
          </span>
        </a>
      </li>
      <li v-for="p in others" :key="p.name" class="compact-card">
        <span class="compact-name">{{ p.name }}</span>
        <span class="compact-desc">{{ p.description }}</span>
        <span class="compact-links">
          <a :href="p.link" target="_blank" rel="noopener noreferrer">{{ shortUrl(p.link) }}</a>
          <a v-if="p.source && p.source !== p.link" :href="p.source" target="_blank" rel="noopener noreferrer">Source</a>
        </span>
      </li>
    </ul>

    <template v-if="clients.length">
      <h3 class="sub-title">Websites for clients</h3>
      <ul class="compact clients">
        <li v-for="p in clients" :key="p.name" class="compact-card">
          <span class="compact-name">{{ p.name }}</span>
          <span class="compact-desc">{{ p.description }}</span>
          <span class="compact-links">
            <a :href="p.link" target="_blank" rel="noopener noreferrer">{{ shortUrl(p.link) }}</a>
            <a v-if="p.page && projectById(p.page)" :href="`/projects/${p.page}/`">Screenshots and details</a>
          </span>
        </li>
      </ul>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '../../types/resume'
import { projectById } from '../../data/projects'
import ProjectStats from './ProjectStats.vue'

const props = defineProps<{
  projects: Project[]
}>()

// Projects with a page get a picture card that opens it; the tagline and cover come from that page.
const featured = computed(() =>
  props.projects
    .filter((p) => p.page && projectById(p.page) && !p.client)
    .map((p) => {
      const page = projectById(p.page!)!
      return {
        name: page.name,
        page: p.page!,
        tagline: page.tagline,
        cover: page.screenshots.find((s) => !s.phone)?.src,
        statsApp: p.statsApp,
      }
    }),
)
const others = computed(() => props.projects.filter((p) => !(p.page && projectById(p.page)) && !p.client))
const clients = computed(() => props.projects.filter((p) => p.client))

const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
</script>

<style scoped>
ul { list-style: none; padding: 0; margin: 0; }

.featured {
  display: grid;
  gap: var(--spacing-md);
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
}

.feature-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-bg-card);
  color: var(--color-text);
  text-decoration: none;
  transition: transform 0.15s, box-shadow 0.15s, border-color 0.15s;
}

.feature-card:hover,
.feature-card:focus-visible {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.feature-card img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
  border-bottom: 1px solid var(--color-border-light);
  background: var(--color-bg-secondary);
}

.feature-body {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md) var(--spacing-md);
  flex: 1;
}

.feature-name { font-weight: 600; font-size: var(--font-size-lg); }
.feature-tagline { font-size: var(--font-size-sm); color: var(--color-text-secondary); }
.feature-more { margin-top: auto; padding-top: var(--spacing-xs); font-size: var(--font-size-sm); font-weight: 600; color: var(--color-primary); }

.compact {
  display: grid;
  gap: var(--spacing-sm);
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  margin-top: var(--spacing-md);
}

.compact-card {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  background: var(--color-bg-secondary);
  border-left: 3px solid var(--color-primary);
}

.clients .compact-card { border-left-color: var(--color-success); }

.compact-name { font-weight: 600; }
.compact-desc { font-size: var(--font-size-sm); color: var(--color-text-secondary); }
.compact-links { display: flex; flex-wrap: wrap; gap: var(--spacing-md); margin-top: 2px; font-size: var(--font-size-sm); }
.compact-links a { text-decoration: none; }

/* Phones: a small picture beside the text, so seven cards don't make a long scroll. */
@media (max-width: 600px) {
  .feature-card { flex-direction: row; }
  .feature-card img { width: 38%; aspect-ratio: auto; height: auto; min-height: 100%; border-bottom: none; border-right: 1px solid var(--color-border-light); }
  .feature-body { padding: var(--spacing-sm); }
  .feature-name { font-size: var(--font-size-base); }
  .feature-more { font-size: var(--font-size-xs); }
}

.sub-title {
  margin-top: var(--spacing-lg);
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--color-text-secondary);
}
</style>
