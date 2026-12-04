<script setup lang="ts">
import SectionHead from '../components/ui/SectionHead.vue'
import HobbyCard from '../components/ui/HobbyCard.vue'
import { hobbies } from '../data/hobbies'
</script>

<template>
  <section id="hobbies" class="section" data-section>
    <div class="wrap">
      <SectionHead
        no="05"
        label="Beyond Code"
        title="兴趣爱好"
        note="配图位置预留，后续换成自己拍的胶片"
      />

      <div class="hobby-grid">
        <HobbyCard v-for="hobby in hobbies" :key="hobby.title" :hobby="hobby" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hobby-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-top: 46px;
}

@media (max-width: 1040px) {
  .hobby-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
