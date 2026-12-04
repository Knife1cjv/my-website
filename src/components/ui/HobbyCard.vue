<script setup lang="ts">
import type { Hobby } from '../../data/hobbies'

defineProps<{ hobby: Hobby }>()
</script>

<template>
  <article class="hobby" v-reveal>
    <div class="hobby-cover" :style="{ background: hobby.cover }">
      <img v-if="hobby.image" :src="hobby.image" :alt="hobby.title" />
    </div>
    <h4>{{ hobby.title }}</h4>
    <p>{{ hobby.desc }}</p>
  </article>
</template>

<style scoped>
.hobby-cover {
  position: relative;
  aspect-ratio: 4 / 3;
  border: var(--bw) solid var(--ink);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 4px 4px 0 var(--ink);
  transition: transform 0.3s;
}
.hobby-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hobby:hover .hobby-cover {
  transform: rotate(-1.6deg) scale(1.02);
}
.hobby-cover::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(
    circle at 1px 1px,
    rgba(23, 22, 40, 0.22) 1px,
    transparent 0
  );
  background-size: 8px 8px;
}

.hobby h4 {
  margin-top: 14px;
  font-size: 15px;
  font-weight: 900;
}
.hobby p {
  margin-top: 6px;
  font-size: 12.5px;
  color: var(--ink-soft);
  line-height: 1.8;
}
</style>
