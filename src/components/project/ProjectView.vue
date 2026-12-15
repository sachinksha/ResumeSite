<template>
  <article class="project">
    <nav class="crumbs no-print"><a href="/">CV</a> / <a href="/projects/">Projects</a> / {{ project.name }}</nav>

    <header class="project-head">
      <h1>{{ project.name }}</h1>
      <p class="tagline">{{ project.tagline }}</p>
      <p v-if="stats" class="stats">{{ describeStats(stats) }}</p>
      <div class="actions">
        <a v-if="project.links.live" :href="project.links.live" class="button primary" target="_blank" rel="noopener">{{ project.kind === 'game' ? 'Play now' : project.kind === 'website' ? 'Visit the site' : 'Open it' }}</a>
        <a v-if="project.links.store" :href="project.links.store" class="button" target="_blank" rel="noopener">Get the app</a>
        <a v-if="project.links.source" :href="project.links.source" class="button" target="_blank" rel="noopener">Source code</a>
      </div>
    </header>

    <div class="shots" :class="{ 'has-phone': project.screenshots.some((s) => s.phone) }">
      <figure v-for="shot in project.screenshots" :key="shot.src" :class="{ phone: shot.phone }">
        <a :href="shot.src" target="_blank" rel="noopener"><img :src="shot.src" :alt="shot.alt" loading="lazy" decoding="async" /></a>
        <figcaption v-if="shot.caption">{{ shot.caption }}</figcaption>
      </figure>
    </div>

    <section>
      <p v-for="(para, i) in project.summary" :key="i" class="summary">{{ para }}</p>
    </section>

    <section>
      <h2>Features</h2>
      <ul>
        <li v-for="item in project.features" :key="item">{{ item }}</li>
      </ul>
    </section>

    <section>
      <h2>How it's built</h2>
      <ul>
        <li v-for="item in project.engineering" :key="item">{{ item }}</li>
      </ul>
      <TagList :items="project.tech" />
    </section>

    <section v-if="showSupport" class="support no-print" aria-labelledby="support-title">
      <h2 id="support-title">Support the developer</h2>
      <p>{{ project.name }} is free. If you find it useful, you can chip in towards keeping it running and building more. It's entirely optional and doesn't unlock anything.</p>
      <div class="support-ways">
        <a :href="SUPPORT.kofi" class="button primary" target="_blank" rel="noopener">Support on Ko-fi</a>
        <details>
          <summary>From India: UPI</summary>
          <img :src="SUPPORT.upiQr" :alt="`UPI QR code for ${SUPPORT.upiId}`" width="160" height="160" loading="lazy" />
          <p><code>{{ SUPPORT.upiId }}</code></p>
        </details>
      </div>
      <p class="support-note">Payments go straight to me through Ko-fi or your UPI app; this site never sees your card or bank details.</p>
    </section>

    <footer class="credit">
      <p>{{ project.licence ? `${project.role} ${project.licence}.` : project.role }}</p>
      <p><a href="/">Sachin Kiran Shah</a>: frontend engineering lead. <a href="/projects/">More projects</a></p>
    </footer>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ProjectPage } from '../../types/project'
import { describeStats, usePlayStats } from '../../composables/usePlayStats'
import TagList from '../resume/TagList.vue'
import { SUPPORT } from '../../data/support'

const props = defineProps<{ project: ProjectPage }>()
const showSupport = computed(() => props.project.support !== false && props.project.kind !== 'website')
const stats = usePlayStats(() => props.project.statsApp)
</script>

<style scoped>
.project { max-width: var(--max-width-content); margin: 0 auto; }
.crumbs { font-size: var(--font-size-sm); color: var(--color-text-muted); margin-bottom: var(--spacing-md); }
.crumbs a { text-decoration: none; }
h1 { font-size: var(--font-size-3xl); line-height: 1.2; }
.tagline { font-size: var(--font-size-lg); color: var(--color-text-secondary); margin-top: var(--spacing-xs); }
.stats { font-size: var(--font-size-sm); color: var(--color-success); font-weight: 600; margin-top: var(--spacing-xs); }
.actions { display: flex; flex-wrap: wrap; gap: var(--spacing-sm); margin-top: var(--spacing-md); }
.button {
  display: inline-block; padding: var(--spacing-sm) var(--spacing-md); border-radius: var(--radius-md);
  border: 1px solid var(--color-border); text-decoration: none; font-weight: 600; color: var(--color-text);
}
.button:hover { border-color: var(--color-primary); }
.button.primary { background: var(--color-primary); border-color: var(--color-primary); color: var(--color-text-on-primary); }
.button.primary:hover { background: var(--color-primary-hover); }

.shots { display: grid; gap: var(--spacing-md); margin: var(--spacing-xl) 0; }
/* With a phone shot: the first desktop shot and the phone side by side, the rest full width below. */
.shots.has-phone { grid-template-columns: minmax(0, 3fr) minmax(0, 1fr); align-items: start; }
.shots.has-phone figure:not(.phone):not(:first-child) { grid-column: 1 / -1; }
figure { margin: 0; }
img { display: block; width: 100%; height: auto; border-radius: var(--radius-md); border: 1px solid var(--color-border); box-shadow: var(--shadow-md); }
figcaption { font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-top: var(--spacing-xs); }
@media (max-width: 640px) {
  .shots.has-phone { grid-template-columns: 1fr; }
  figure.phone { max-width: 260px; }
}

section { margin-top: var(--spacing-xl); }
h2 { font-size: var(--font-size-xl); margin-bottom: var(--spacing-sm); }
.summary + .summary { margin-top: var(--spacing-sm); }
ul { list-style: disc; padding-left: 1.4rem; margin-bottom: var(--spacing-md); }
li { margin: var(--spacing-xs) 0; }
.support-ways { display: flex; flex-wrap: wrap; align-items: start; gap: var(--spacing-md); margin: var(--spacing-sm) 0; }
.support-ways summary { cursor: pointer; padding: var(--spacing-sm) 0; font-weight: 600; }
.support-ways img { width: 160px; height: 160px; margin-top: var(--spacing-xs); background: #fff; box-shadow: none; }
.support-note { font-size: var(--font-size-sm); color: var(--color-text-secondary); }
.credit { margin-top: var(--spacing-2xl); padding-top: var(--spacing-md); border-top: 1px solid var(--color-border); font-size: var(--font-size-sm); color: var(--color-text-secondary); }
.credit p + p { margin-top: var(--spacing-xs); }
</style>
