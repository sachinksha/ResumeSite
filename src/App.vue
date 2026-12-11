<template>
  <div class="app">
    <AppHeader :name="resume.person.name" />
    <main class="page">
      <ResumeLayout :resume="resume" />
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from './components/common/AppHeader.vue'
import ResumeLayout from './components/resume/ResumeLayout.vue'
import { resume } from './data/resume'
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
</style>
