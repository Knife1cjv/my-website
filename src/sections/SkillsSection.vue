<script setup lang="ts">
import SectionHead from '../components/ui/SectionHead.vue'
import SkillCard from '../components/ui/SkillCard.vue'
import { skills } from '../data/skills'
</script>

<template>
  <section id="skills" class="section" data-section>
    <div class="wrap">
      <SectionHead
        no="03"
        label="Skills"
        title="技能展示"
        note="分级标注，不使用百分比进度条"
      />

      <div class="skill-grid">
        <SkillCard
          v-for="(group, index) in skills"
          :key="group.title"
          :group="group"
          :style="{ transitionDelay: `${index * 70}ms` }"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.skill-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-top: 46px;
}

@media (max-width: 1040px) {
  .skill-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
