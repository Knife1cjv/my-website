<script setup lang="ts">
import SectionHead from '../components/ui/SectionHead.vue'
import TimelineItem from '../components/ui/TimelineItem.vue'
import { education } from '../data/education'
</script>

<template>
  <section id="education" class="section edu" data-section>
    <div class="wrap">
      <SectionHead no="02" label="Education" title="教育经历" />

      <div class="edu-list">
        <TimelineItem
          v-for="(item, index) in education"
          :key="item.school"
          :item="item"
          :last="index === education.length - 1"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.edu {
  background: var(--blue-soft);
  border-block: var(--bw) solid var(--ink);
}
.edu-list {
  margin-top: 46px;
}
</style>
