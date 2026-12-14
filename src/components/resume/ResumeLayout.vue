<template>
  <div id="resume-content" class="resume-layout">
    <ResumeHeader :person="resume.person" />

    <ResumeSection title="Professional Profile" :visible="resume.profile.length > 0">
      <ProfileSummary :points="resume.profile" :metrics="resume.keyMetrics" />
    </ResumeSection>

    <ResumeSection title="Areas of Expertise" :visible="resume.expertise.length > 0">
      <TagList :items="resume.expertise" />
    </ResumeSection>

    <ResumeSection title="Technical Proficiencies" :visible="resume.technicalSkills.length > 0">
      <SkillGroups :groups="resume.technicalSkills" />
    </ResumeSection>

    <ResumeSection title="Professional Experience" :visible="resume.experience.length > 0">
      <ol class="timeline">
        <li v-for="job in resume.experience" :key="job.company" class="timeline-item">
          <ExperienceCard :job="job" />
        </li>
      </ol>
    </ResumeSection>

    <ResumeSection title="Side Projects" :visible="resume.projects.length > 0" href="/projects/" link-text="All projects">
      <SideProjects :projects="resume.projects" />
    </ResumeSection>

    <ResumeSection title="Education" :visible="resume.education.length > 0">
      <EducationEntry v-for="edu in resume.education" :key="edu.degree" :education="edu" />
    </ResumeSection>

    <ResumeSection title="Languages" :visible="resume.languages.length > 0">
      <div class="languages-list">
        <LanguageEntry v-for="lang in resume.languages" :key="lang.name" :language="lang" />
      </div>
    </ResumeSection>

    <ResumeSection title="Other Interests" :visible="resume.interests.length > 0">
      <div class="interests-list">
        <InterestEntry v-for="interest in resume.interests" :key="interest.name" :interest="interest" />
      </div>
    </ResumeSection>

    <ResumeSection title="Personal Details" :visible="resume.personalDetails.length > 0">
      <div class="details-grid">
        <div v-for="detail in resume.personalDetails" :key="detail.label" class="detail-row">
          <span class="detail-label">{{ detail.label }}</span>
          <span class="detail-value">{{ detail.value }}</span>
        </div>
      </div>
    </ResumeSection>

    <footer class="resume-footer">
      <p class="last-updated">Last updated: {{ lastUpdated }}</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Resume } from '../../types/resume'
import ResumeHeader from './ResumeHeader.vue'
import ResumeSection from './ResumeSection.vue'
import ProfileSummary from './ProfileSummary.vue'
import TagList from './TagList.vue'
import SkillGroups from './SkillGroups.vue'
import ExperienceCard from './ExperienceCard.vue'
import EducationEntry from './EducationEntry.vue'
import LanguageEntry from './LanguageEntry.vue'
import SideProjects from './SideProjects.vue'
import InterestEntry from './InterestEntry.vue'

const props = defineProps<{
  resume: Resume
}>()

const lastUpdated = computed(() =>
  new Date(props.resume.lastUpdated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
)
</script>

<style scoped>
.resume-layout {
  max-width: var(--max-width-content);
  margin: 0 auto;
  padding: var(--spacing-lg);
  background-color: var(--color-bg-card);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.resume-footer {
  margin-top: var(--spacing-xl);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--color-border-light);
}

.last-updated {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  text-align: center;
}

.languages-list,
.interests-list {
  display: grid;
  gap: var(--spacing-sm);
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
}

.interests-list {
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}

/* Experience as a timeline: a rail down the left with a dot per job. */
.timeline {
  list-style: none;
  margin: 0;
  padding: 0 0 0 var(--spacing-lg);
  border-left: 2px solid var(--color-primary-light);
}

.timeline-item {
  position: relative;
}

.timeline-item::before {
  content: "";
  position: absolute;
  left: calc(-1 * var(--spacing-lg) - 7px);
  top: 18px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-bg-card);
  border: 2px solid var(--color-primary);
}

.timeline-item:first-child::before {
  background: var(--color-primary);
}

@media (max-width: 600px) {
  .timeline { padding-left: var(--spacing-md); }
  .timeline-item::before { left: calc(-1 * var(--spacing-md) - 7px); }
}


.details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--spacing-sm);
}

.detail-row {
  display: flex;
  gap: var(--spacing-xs);
}

.detail-label {
  font-weight: 600;
  color: var(--color-text);
  white-space: nowrap;
}

.detail-value {
  color: var(--color-text-secondary);
}
</style>
