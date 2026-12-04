<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import PostListItem from '../components/ui/PostListItem.vue'
import { listPosts, pinnedPost } from '../data/posts'

const route = useRoute()
const PAGE_SIZE = 3

const page = computed(() => {
  const raw = Number(route.query.page ?? 1)
  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 1
})

const totalPages = computed(() => Math.max(1, Math.ceil(listPosts.length / PAGE_SIZE)))

const pagePosts = computed(() =>
  listPosts.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE),
)
</script>

<template>
  <div class="blog">
    <header class="blog-head">
      <div class="wrap">
        <p class="eyebrow" v-reveal><span class="sq" />Blog / 全部文章</p>
        <h1 v-reveal>写作</h1>
        <p class="lead" v-reveal="80">
          关于界面、工程，和一些还没想清楚的问题。目前
          {{ listPosts.length + (pinnedPost ? 1 : 0) }} 篇，每月更新一到两篇。
        </p>
      </div>
    </header>

    <section v-if="pinnedPost && page === 1" class="featured">
      <div class="wrap">
        <RouterLink class="feat" :to="`/blog/${pinnedPost.slug}`" v-reveal>
          <div class="feat-cover" :style="{ background: pinnedPost.cover }" />
          <div class="feat-body">
            <p class="meta">
              置顶 · {{ pinnedPost.date }} · {{ pinnedPost.minutes }} 分钟阅读
            </p>
            <h2>{{ pinnedPost.title }}</h2>
            <p class="summary">{{ pinnedPost.summary }}</p>
            <span class="more">阅读全文 →</span>
          </div>
        </RouterLink>
      </div>
    </section>

    <section class="list">
      <div class="wrap">
        <PostListItem v-for="post in pagePosts" :key="post.slug" :post="post" />

        <nav v-if="totalPages > 1" class="pager">
          <RouterLink
            v-if="page > 1"
            class="pg-step"
            :to="{ path: '/blog', query: { page: page - 1 } }"
          >
            上一页
          </RouterLink>
          <span v-else class="pg-step disabled">上一页</span>

          <div class="pg-nums">
            <RouterLink
              v-for="n in totalPages"
              :key="n"
              class="pg-num"
              :class="{ active: n === page }"
              :to="{ path: '/blog', query: { page: n } }"
            >
              {{ n }}
            </RouterLink>
          </div>

          <RouterLink
            v-if="page < totalPages"
            class="pg-step"
            :to="{ path: '/blog', query: { page: page + 1 } }"
          >
            下一页
          </RouterLink>
          <span v-else class="pg-step disabled">下一页</span>
        </nav>
      </div>
    </section>
  </div>
</template>

<style scoped>
.blog-head {
  padding: 72px 0 0;
}
.blog-head h1 {
  margin-top: 16px;
  font-size: clamp(34px, 3.4vw, 44px);
  font-weight: 900;
  letter-spacing: -0.03em;
}
.lead {
  margin-top: 16px;
  max-width: 620px;
  font-size: 15px;
  line-height: 1.9;
  color: var(--ink-soft);
}

.featured {
  padding: 48px 0 56px;
}
.feat {
  display: grid;
  grid-template-columns: 568px 1fr;
  gap: 48px;
  align-items: center;
  text-decoration: none;
  color: inherit;
}
.feat-cover {
  position: relative;
  aspect-ratio: 16 / 9;
  border: var(--bw) solid var(--ink);
  border-radius: 20px;
  box-shadow: var(--shadow);
  overflow: hidden;
  transition: transform 0.3s;
}
.feat-cover::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(
    circle at 1px 1px,
    rgba(255, 255, 255, 0.34) 1px,
    transparent 0
  );
  background-size: 10px 10px;
}
.feat:hover .feat-cover {
  transform: translate(-3px, -3px);
  box-shadow: 10px 10px 0 var(--ink);
}

.meta {
  font: 400 12px/1.6 var(--font-mono);
  color: #9aa3b2;
}
.feat-body h2 {
  margin-top: 16px;
  font-size: 27px;
  font-weight: 900;
  line-height: 1.4;
  letter-spacing: -0.02em;
  transition: color 0.2s;
}
.feat:hover .feat-body h2 {
  color: var(--blue);
}
.summary {
  margin-top: 14px;
  font-size: 14.5px;
  line-height: 1.9;
  color: var(--ink-soft);
}
.more {
  display: inline-block;
  margin-top: 20px;
  font-size: 14px;
  font-weight: 700;
  border-bottom: 2px solid var(--ink);
  padding-bottom: 3px;
}

.list {
  padding-bottom: 96px;
}
.list :deep(.row:first-child) {
  border-top: 1px solid rgba(23, 22, 40, 0.1);
}

.pager {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 40px;
}
.pg-step {
  font-size: 13px;
  color: var(--ink-soft);
  text-decoration: none;
  border-bottom: 2px solid transparent;
  padding-bottom: 2px;
}
.pg-step:hover {
  color: var(--ink);
  border-color: var(--pink);
}
.pg-step.disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.pg-nums {
  display: flex;
  gap: 8px;
}
.pg-num {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: var(--bw) solid var(--ink);
  border-radius: 10px;
  font: 700 13px/1 var(--font-mono);
  text-decoration: none;
  background: var(--paper);
  transition: transform 0.15s, box-shadow 0.15s, background 0.15s;
}
.pg-num:hover {
  transform: translate(-1px, -1px);
  box-shadow: 3px 3px 0 var(--ink);
}
.pg-num.active {
  background: var(--ink);
  color: var(--paper);
}

@media (max-width: 1040px) {
  .feat {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
