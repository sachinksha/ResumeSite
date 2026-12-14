<template>
  <div class="project-list">
    <nav class="crumbs no-print"><a href="/">CV</a> / Projects</nav>
    <h1>Projects</h1>
    <p class="intro">Things I've designed and built outside work. Each page has screenshots, what it does and how it's made.</p>
    <ul class="cards">
      <li v-for="p in projects" :key="p.id">
        <a :href="`/projects/${p.id}/`" class="card">
          <img v-if="cover(p)" :src="cover(p)" alt="" loading="lazy" decoding="async" />
          <span class="name">{{ p.name }}</span>
          <span class="tagline">{{ p.tagline }}</span>
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { ProjectPage } from '../../types/project'
import { projects } from '../../data/projects'

const cover = (p: ProjectPage) => p.screenshots.find((s) => !s.phone)?.src
</script>

<style scoped>
.project-list { max-width: var(--max-width-content); margin: 0 auto; }
.crumbs { font-size: var(--font-size-sm); color: var(--color-text-muted); margin-bottom: var(--spacing-md); }
.crumbs a { text-decoration: none; }
h1 { font-size: var(--font-size-3xl); }
.intro { color: var(--color-text-secondary); margin-top: var(--spacing-xs); }
.cards { list-style: none; padding: 0; margin-top: var(--spacing-lg); display: grid; gap: var(--spacing-lg); grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
.card { display: flex; flex-direction: column; gap: var(--spacing-xs); height: 100%; padding: var(--spacing-sm); border: 1px solid var(--color-border); border-radius: var(--radius-lg); background: var(--color-bg-card); text-decoration: none; color: var(--color-text); }
.card:hover { border-color: var(--color-primary); box-shadow: var(--shadow-md); }
.card img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; border-radius: var(--radius-md); }
.name { font-weight: 600; font-size: var(--font-size-lg); }
.tagline { font-size: var(--font-size-sm); color: var(--color-text-secondary); }
</style>
