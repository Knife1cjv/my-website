<script setup lang="ts">
import SectionHead from '../components/ui/SectionHead.vue'
import ProjectCard from '../components/ui/ProjectCard.vue'
import { projects } from '../data/projects'
</script>

<template>
  <section id="projects" class="section projects" data-section>
    <div class="wrap">
      <SectionHead
        no="04"
        label="Projects"
        title="项目作品"
        :note="`${projects.length} 个精选 · 更多可邮件索取`"
      />

      <div class="proj-grid">
        <ProjectCard v-for="project in projects" :key="project.no" :project="project" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  background: radial-gradient(680px 340px at 82% -6%, rgba(77, 124, 254, 0.42), transparent 70%),
    radial-gradient(560px 320px at 6% 104%, rgba(255, 110, 169, 0.3), transparent 70%),
    var(--ink);
  color: var(--paper);
}
.projects :deep(.eyebrow) {
  color: rgba(251, 250, 255, 0.62);
}
.projects :deep(.eyebrow .sq) {
  background: var(--mint);
  border-color: var(--paper);
}
.projects :deep(.h2) {
  color: var(--paper);
}
.projects :deep(.sec-note) {
  color: rgba(251, 250, 255, 0.5);
}

.proj-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 26px;
  margin-top: 44px;
}

@media (max-width: 1040px) {
  .proj-grid {
    grid-template-columns: 1fr;
  }
}
</style>
