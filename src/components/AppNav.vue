<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { profile } from '../data/profile'

const route = useRoute()
const active = ref('')
const scrolled = ref(false)

const anchors = [
  { id: 'about', label: '关于我' },
  { id: 'education', label: '教育' },
  { id: 'skills', label: '技能' },
  { id: 'projects', label: '项目' },
  { id: 'hobbies', label: '兴趣' },
  { id: 'contact', label: '联系' },
]

let observer: IntersectionObserver | null = null

function teardown() {
  observer?.disconnect()
  observer = null
}

/** 监听首页各区块，取视口中线附近的那个作为高亮项 */
function setupObserver() {
  teardown()
  if (route.path !== '/') {
    active.value = ''
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) active.value = entry.target.id
      })
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
  )
  document.querySelectorAll('section[data-section]').forEach((el) => observer?.observe(el))
}

function onScroll() {
  scrolled.value = window.scrollY > 8
}

onMounted(async () => {
  window.addEventListener('scroll', onScroll, { passive: true })
  await nextTick()
  setupObserver()
  // 首屏懒加载的视图可能晚一帧挂载，兜底再跑一次
  window.setTimeout(setupObserver, 180)
})

watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    setupObserver()
  },
)

onBeforeUnmount(() => {
  teardown()
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="nav" :class="{ scrolled }">
    <div class="wrap nav-in">
      <RouterLink class="brand" to="/">
        <span class="brand-mark" />
        <span>
          <span class="brand-name">{{ profile.name }}</span>
          <span class="brand-role"> / {{ profile.latin }}</span>
        </span>
      </RouterLink>

      <nav class="nav-links">
        <RouterLink
          v-for="item in anchors"
          :key="item.id"
          :to="{ path: '/', hash: `#${item.id}` }"
          :class="{ active: route.path === '/' && active === item.id }"
        >
          {{ item.label }}
        </RouterLink>
        <RouterLink to="/blog" :class="{ active: route.path.startsWith('/blog') }">博客</RouterLink>
      </nav>

      <a v-if="profile.resumeUrl" class="btn" :href="profile.resumeUrl" target="_blank" rel="noopener">
        下载简历
      </a>
      <RouterLink v-else class="btn" :to="{ path: '/', hash: '#contact' }">下载简历</RouterLink>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(251, 250, 255, 0.86);
  backdrop-filter: blur(14px) saturate(160%);
  border-bottom: var(--bw) solid var(--ink);
  transition: box-shadow 0.3s;
}
.nav.scrolled {
  box-shadow: 0 8px 24px -16px rgba(23, 22, 40, 0.5);
}

.nav-in {
  height: var(--nav-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--ink);
}
.brand-mark {
  width: 30px;
  height: 30px;
  border: var(--bw) solid var(--ink);
  border-radius: 9px;
  background: linear-gradient(135deg, var(--blue), var(--violet) 50%, var(--pink));
  transform: rotate(-8deg);
  transition: transform 0.3s;
}
.brand:hover .brand-mark {
  transform: rotate(6deg) scale(1.06);
}
.brand-name {
  font-weight: 900;
  font-size: 15px;
  letter-spacing: -0.01em;
}
.brand-role {
  font: 400 12px/1 var(--font-mono);
  color: var(--ink-soft);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 26px;
}
.nav-links a {
  position: relative;
  color: var(--ink);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  padding: 6px 0;
}
.nav-links a::after {
  content: "";
  position: absolute;
  left: 0;
  right: 100%;
  bottom: 0;
  height: 3px;
  background: var(--pink);
  transition: right 0.28s cubic-bezier(0.3, 0.8, 0.3, 1);
}
.nav-links a:hover::after,
.nav-links a.active::after {
  right: 0;
}

@media (max-width: 1040px) {
  .nav-links {
    display: none;
  }
}
</style>
