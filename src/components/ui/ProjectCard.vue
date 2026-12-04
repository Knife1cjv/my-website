<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '../../data/projects'

const props = defineProps<{ project: Project }>()

const isLink = computed(() => Boolean(props.project.href && props.project.href !== '#'))
const tag = computed(() => (isLink.value ? 'a' : 'article'))
const linkAttrs = computed(() =>
  isLink.value ? { href: props.project.href, target: '_blank', rel: 'noopener' } : {},
)
</script>

<template>
  <component :is="tag" class="p-card" v-bind="linkAttrs" v-reveal>
    <div class="p-cover" :style="{ background: project.cover }">
      <img v-if="project.image" :src="project.image" :alt="project.title" />
      <span class="p-num">{{ project.no }}</span>
    </div>
    <div class="p-body">
      <h3>{{ project.title }}</h3>
      <p>{{ project.desc }}</p>
      <div class="p-tags">
        <span v-for="item in project.tags" :key="item">{{ item }}</span>
      </div>
    </div>
  </component>
</template>

<style scoped>
.p-card {
  display: block;
  text-decoration: none;
  color: inherit;
  border: 1.5px solid rgba(251, 250, 255, 0.18);
  border-radius: 20px;
  background: #201e33;
  overflow: hidden;
  transition: transform 0.3s, border-color 0.3s;
}
a.p-card:hover {
  transform: translateY(-6px);
  border-color: var(--pink);
}

.p-cover {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}
.p-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.p-cover::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(
    circle at 1px 1px,
    rgba(255, 255, 255, 0.3) 1px,
    transparent 0
  );
  background-size: 9px 9px;
}

.p-num {
  position: absolute;
  right: 20px;
  bottom: 8px;
  z-index: 2;
  font: 900 62px/1 var(--font-mono);
  letter-spacing: -0.04em;
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.62);
}

.p-body {
  padding: 22px 24px 26px;
}
.p-body h3 {
  font-size: 19px;
  font-weight: 900;
  letter-spacing: -0.01em;
}
.p-body p {
  margin-top: 9px;
  font-size: 13.5px;
  line-height: 1.85;
  color: rgba(251, 250, 255, 0.62);
}

.p-tags {
  display: flex;
  gap: 8px;
  margin-top: 16px;
  flex-wrap: wrap;
}
.p-tags span {
  font: 700 10.5px/1 var(--font-mono);
  letter-spacing: 0.06em;
  padding: 6px 10px;
  border: 1px solid rgba(251, 250, 255, 0.24);
  border-radius: 999px;
  color: rgba(251, 250, 255, 0.8);
}
</style>
