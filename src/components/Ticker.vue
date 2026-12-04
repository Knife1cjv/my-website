<script setup lang="ts">
defineProps<{
  items: string[]
}>()
</script>

<template>
  <div class="ticker" aria-hidden="true">
    <div class="ticker-track">
      <template v-for="round in 2" :key="round">
        <template v-for="(item, index) in items" :key="`${round}-${index}`">
          <span>{{ item }}</span>
          <i>✦</i>
        </template>
      </template>
    </div>
  </div>
</template>

<style scoped>
.ticker {
  background: var(--ink);
  color: var(--paper);
  border-block: var(--bw) solid var(--ink);
  transform: rotate(-1.1deg);
  margin: 4px -30px 8px;
  overflow: hidden;
}

.ticker-track {
  display: flex;
  align-items: center;
  gap: 30px;
  width: max-content;
  padding: 14px 0;
  animation: slide 28s linear infinite;
  font: 700 13px/1 var(--font-mono);
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.ticker-track span {
  white-space: nowrap;
}
.ticker-track i {
  color: var(--pink);
  font-style: normal;
}

@keyframes slide {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ticker-track {
    animation: none;
  }
}
</style>
