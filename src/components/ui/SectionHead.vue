<script setup lang="ts">
defineProps<{
  no: string
  label: string
  title: string
  note?: string
}>()
</script>

<template>
  <div class="sec-head" v-reveal>
    <div>
      <p class="eyebrow"><span class="sq" />{{ no }} / {{ label }}</p>
      <h2 class="h2">{{ title }}</h2>
    </div>
    <p v-if="note" class="sec-note">{{ note }}</p>
  </div>
</template>

<style scoped>
.sec-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
}
.sec-head h2 {
  margin-top: 16px;
}
.sec-note {
  font-size: 13px;
  color: var(--ink-soft);
  padding-bottom: 4px;
}
</style>
