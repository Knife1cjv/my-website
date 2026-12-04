<script setup lang="ts">
import type { EducationItem } from '../../data/education'

defineProps<{
  item: EducationItem
  last?: boolean
}>()
</script>

<template>
  <div class="edu-item" :class="{ last }" v-reveal>
    <div class="edu-date">{{ item.date }}</div>
    <div class="edu-dot-cell">
      <span class="edu-dot" :style="{ background: item.color }" />
    </div>
    <div>
      <h3 class="edu-title">{{ item.school }}</h3>
      <p class="edu-desc">{{ item.desc }}</p>
    </div>
  </div>
</template>

<style scoped>
.edu-item {
  display: grid;
  grid-template-columns: 150px 30px 1fr;
  position: relative;
  padding-bottom: 40px;
}
.edu-item.last {
  padding-bottom: 0;
}

/* 虚线时间轴 */
.edu-item::before {
  content: "";
  position: absolute;
  left: 156px;
  top: 26px;
  bottom: 0;
  width: 2px;
  background: repeating-linear-gradient(
    to bottom,
    var(--ink) 0 5px,
    transparent 5px 11px
  );
  opacity: 0.35;
}
.edu-item.last::before {
  display: none;
}

.edu-date {
  font: 700 12.5px/1 var(--font-mono);
  color: var(--ink-soft);
  padding-top: 7px;
}

/* 行内元素不响应宽高，必须显式 block */
.edu-dot {
  display: block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: var(--bw) solid var(--ink);
  margin-top: 4px;
}

.edu-title {
  font-size: 19px;
  font-weight: 900;
  letter-spacing: -0.01em;
}
.edu-desc {
  margin-top: 8px;
  font-size: 14px;
  color: var(--ink-soft);
  line-height: 1.85;
}

@media (max-width: 1040px) {
  .edu-item {
    grid-template-columns: 110px 26px 1fr;
  }
  .edu-item::before {
    left: 116px;
  }
}
</style>
