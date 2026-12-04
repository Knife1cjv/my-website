<script setup lang="ts">
import { profile } from '../data/profile'

const year = new Date().getFullYear()

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="footer">
    <div class="wrap">
      <div class="f-top">
        <div>
          <div class="f-brand">{{ profile.name }} / {{ profile.latin }}</div>
          <p class="f-tag">{{ profile.footerTagline }}</p>
        </div>
        <button class="f-top-btn" type="button" @click="toTop">回到顶部 ↑</button>
      </div>

      <div class="f-div" />

      <div class="f-bot">
        <span>Copyright {{ year }} {{ profile.name }} · 保留所有权利</span>
        <span>Vite + Vue 3 · 纯静态构建</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--ink);
  color: var(--paper);
  padding: 52px 0 30px;
}

.f-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 32px;
}

.f-brand {
  font-size: 17px;
  font-weight: 900;
}

.f-tag {
  margin-top: 8px;
  font-size: 13px;
  color: rgba(251, 250, 255, 0.56);
}

.f-top-btn {
  background: none;
  border: 0;
  cursor: pointer;
  color: var(--yellow);
  font: 700 12px/1 var(--font-mono);
  letter-spacing: 0.14em;
  padding: 0 0 5px;
  border-bottom: 2px solid rgba(255, 216, 77, 0.5);
  transition: border-color 0.2s, color 0.2s;
}
.f-top-btn:hover {
  border-color: var(--yellow);
}

.f-div {
  height: 2px;
  background: rgba(251, 250, 255, 0.16);
  margin: 34px 0 22px;
}

.f-bot {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  font: 400 12px/1.7 var(--font-mono);
  color: rgba(251, 250, 255, 0.5);
}
</style>
