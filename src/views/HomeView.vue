<script setup lang="ts">
import HeroSection from '../sections/HeroSection.vue'
import AboutSection from '../sections/AboutSection.vue'
import EducationSection from '../sections/EducationSection.vue'
import SkillsSection from '../sections/SkillsSection.vue'
import ProjectsSection from '../sections/ProjectsSection.vue'
import HobbiesSection from '../sections/HobbiesSection.vue'
import ContactSection from '../sections/ContactSection.vue'
import Ticker from '../components/Ticker.vue'

const tickerItems = [
  'Vue 3',
  'Vite',
  'TypeScript',
  'Design System',
  '纯静态构建',
  '可访问性',
]
</script>

<template>
  <div>
    <HeroSection />
    <Ticker :items="tickerItems" />
    <AboutSection />
    <EducationSection />
    <SkillsSection />
    <ProjectsSection />
    <HobbiesSection />
    <ContactSection />
  </div>
</template>
