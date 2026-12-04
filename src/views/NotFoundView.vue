<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="nf wrap">
    <p class="eyebrow"><span class="sq" />Error / 404</p>
    <h1>这一页还没画</h1>
    <p class="desc">地址可能写错了，或者这个页面从来就没存在过。</p>
    <div class="actions">
      <RouterLink class="btn btn-solid" to="/">回到首页</RouterLink>
      <RouterLink class="btn" to="/blog">看文章</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.nf {
  padding: 140px 0 160px;
}
.nf h1 {
  margin-top: 18px;
  font-size: clamp(36px, 4vw, 52px);
  font-weight: 900;
  letter-spacing: -0.03em;
}
.desc {
  margin-top: 16px;
  color: var(--ink-soft);
}
.actions {
  display: flex;
  gap: 14px;
  margin-top: 34px;
}
</style>
