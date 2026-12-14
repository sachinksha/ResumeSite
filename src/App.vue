<template>
  <div class="app">
    <AppHeader :name="resume.person.name" />
    <main class="page">
      <ProjectView v-if="route.kind === 'project'" :project="route.project" />
      <ProjectList v-else-if="route.kind === 'projects'" />
      <div v-else-if="route.kind === 'missing'" class="missing">
        <h1>Page not found</h1>
        <p>There's no project at this address. <a href="/projects/">See all projects</a> or <a href="/">go to the CV</a>.</p>
      </div>
      <ResumeLayout v-else :resume="resume" />
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from './components/common/AppHeader.vue'
import ResumeLayout from './components/resume/ResumeLayout.vue'
import ProjectList from './components/project/ProjectList.vue'
import ProjectView from './components/project/ProjectView.vue'
import { resume } from './data/resume'
import { resolveRoute } from './route'

// A small site: every page is a full load, so the route is read once from the address.
const route = resolveRoute(window.location.pathname)
if (route.kind === 'project') document.title = `${route.project.name} | Sachin Kiran Shah`
else if (route.kind === 'projects') document.title = 'Projects | Sachin Kiran Shah'
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.page {
  padding: var(--spacing-lg) var(--spacing-md);
}

.missing { max-width: var(--max-width-content); margin: 0 auto; }
</style>
