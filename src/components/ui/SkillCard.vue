<script setup lang="ts">
import type { SkillGroup } from '../../data/skills'

defineProps<{ group: SkillGroup }>()
</script>

<template>
  <article class="skill" :style="{ '--accent': group.accent }" v-reveal>
    <h4>{{ group.title }}</h4>
    <p>
      <template v-for="(line, index) in group.items" :key="line">
        {{ line }}<br v-if="index < group.items.length - 1" />
      </template>
    </p>
    <span class="lv">{{ group.level }}</span>
  </article>
</template>

<style scoped>
.skill {
  position: relative;
  border: var(--bw) solid var(--ink);
  border-radius: var(--radius);
  background: var(--paper);
  overflow: hidden;
  padding: 24px;
  box-shadow: 4px 4px 0 var(--ink);
  transition: transform 0.25s, box-shadow 0.25s;
}
.skill:hover {
  transform: translate(-3px, -3px);
  box-shadow: 8px 8px 0 var(--ink);
}
/* 顶部色条用每个分组的 accent 变量驱动，不用 nth-child */
.skill::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 8px;
  background: var(--accent);
  border-bottom: var(--bw) solid var(--ink);
}

.skill h4 {
  margin-top: 10px;
  font-size: 15px;
  font-weight: 900;
}
.skill p {
  margin-top: 10px;
  font-size: 12.5px;
  line-height: 1.9;
  color: var(--ink-soft);
}

.lv {
  display: inline-block;
  margin-top: 16px;
  padding: 5px 11px;
  border: 1.5px solid var(--ink);
  border-radius: 999px;
  font: 700 10.5px/1 var(--font-mono);
  letter-spacing: 0.08em;
  background: var(--paper-2);
}
</style>
