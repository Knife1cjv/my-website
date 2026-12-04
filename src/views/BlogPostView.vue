<script setup lang="ts">
import { computed, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { findPost, neighbours } from '../data/posts'

const props = defineProps<{ slug: string }>()

const post = computed(() => findPost(props.slug))
const nav = computed(() => neighbours(props.slug))

watch(
  post,
  (value) => {
    document.title = value ? `${value.title} · 李一鸣` : '文章未找到 · 李一鸣'
  },
  { immediate: true },
)
</script>

<template>
  <article v-if="post" class="post">
    <header class="post-head">
      <div class="wrap">
        <RouterLink class="back" to="/blog">← 返回文章列表</RouterLink>
        <p class="meta">{{ post.date }} · {{ post.category }} · {{ post.minutes }} 分钟阅读</p>
        <h1>{{ post.title }}</h1>
      </div>
    </header>

    <div class="wrap cover-wrap">
      <div class="cover" :style="{ background: post.cover }" />
    </div>

    <div class="wrap body-wrap">
      <div class="body prose" v-html="post.html" />

      <nav v-if="nav.prev || nav.next" class="neighbours">
        <RouterLink v-if="nav.prev" :to="`/blog/${nav.prev.slug}`" class="nb">
          <span>上一篇</span>{{ nav.prev.title }}
        </RouterLink>
        <span v-else />
        <RouterLink v-if="nav.next" :to="`/blog/${nav.next.slug}`" class="nb next">
          <span>下一篇</span>{{ nav.next.title }}
        </RouterLink>
      </nav>
    </div>
  </article>

  <div v-else class="missing wrap">
    <p class="eyebrow"><span class="sq" />404</p>
    <h1>这篇文章不见了</h1>
    <p>可能是链接过期，或者标题改过。回列表看看其他文章吧。</p>
    <RouterLink class="btn btn-solid" to="/blog">回到文章列表</RouterLink>
  </div>
</template>

<style scoped>
.post-head {
  padding: 64px 0 32px;
}
.back {
  display: inline-block;
  font: 700 12px/1 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--ink-soft);
  text-decoration: none;
  border-bottom: 1px solid rgba(90, 90, 114, 0.35);
  padding-bottom: 4px;
}
.back:hover {
  color: var(--ink);
}

.meta {
  margin-top: 26px;
  font: 400 12px/1.6 var(--font-mono);
  color: #9aa3b2;
}
.post-head h1 {
  margin-top: 16px;
  font-size: clamp(30px, 3.2vw, 42px);
  font-weight: 900;
  line-height: 1.36;
  letter-spacing: -0.03em;
  max-width: 900px;
}

.cover-wrap {
  padding-top: 16px;
}
.cover {
  position: relative;
  height: 400px;
  border: var(--bw) solid var(--ink);
  border-radius: 20px;
  box-shadow: var(--shadow);
  overflow: hidden;
}
.cover::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(
    circle at 1px 1px,
    rgba(255, 255, 255, 0.34) 1px,
    transparent 0
  );
  background-size: 12px 12px;
}

.body-wrap {
  padding: 52px 0 88px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.body {
  width: min(760px, 100%);
}

.neighbours {
  width: min(760px, 100%);
  display: flex;
  justify-content: space-between;
  gap: 40px;
  margin-top: 56px;
  padding-top: 28px;
  border-top: var(--bw) solid var(--ink);
}
.nb {
  font-size: 13.5px;
  color: var(--ink-soft);
  text-decoration: none;
  max-width: 46%;
  transition: color 0.2s;
}
.nb span {
  display: block;
  font: 700 11px/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: #9aa3b2;
  margin-bottom: 8px;
}
.nb:hover {
  color: var(--ink);
}
.nb.next {
  text-align: right;
}

.missing {
  padding: 120px 0 140px;
  text-align: center;
}
.missing .eyebrow {
  justify-content: center;
}
.missing h1 {
  margin-top: 18px;
  font-size: 34px;
  font-weight: 900;
  letter-spacing: -0.02em;
}
.missing p {
  margin: 14px 0 30px;
  color: var(--ink-soft);
}
</style>
