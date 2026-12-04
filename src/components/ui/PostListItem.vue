<script setup lang="ts">
import type { Post } from '../../data/posts'

defineProps<{ post: Post }>()
</script>

<template>
  <RouterLink class="row" :to="`/blog/${post.slug}`" v-reveal>
    <span class="date">{{ post.date }}</span>
    <span class="title">{{ post.title }}</span>
    <span class="cat">{{ post.category }}</span>
  </RouterLink>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: 110px 1fr auto;
  align-items: baseline;
  gap: 32px;
  padding: 30px 0;
  text-decoration: none;
  color: inherit;
  border-bottom: 1px solid rgba(23, 22, 40, 0.1);
  transition: background 0.2s, padding 0.2s;
}
.row:hover {
  background: rgba(77, 124, 254, 0.04);
}

.date {
  font: 400 12.5px/1.6 var(--font-mono);
  color: #a6aebb;
}

.title {
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.01em;
  transition: color 0.2s;
}
.row:hover .title {
  color: var(--blue);
}

.cat {
  font-size: 12px;
  color: var(--ink-soft);
  white-space: nowrap;
}
</style>
