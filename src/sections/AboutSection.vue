<script setup lang="ts">
import { computed } from 'vue'
import SectionHead from '../components/ui/SectionHead.vue'
import { profile } from '../data/profile'

/** 把关键短语加粗（数据里指定，避免在模板里写死 <strong>） */
const paragraphs = computed(() =>
  profile.about.map((text) => {
    let html = text
    profile.aboutHighlights.forEach((phrase) => {
      html = html.replace(phrase, `<strong>${phrase}</strong>`)
    })
    return html
  }),
)
</script>

<template>
  <section id="about" class="section" data-section>
    <div class="wrap">
      <SectionHead no="01" label="About" title="关于我" />

      <div class="about-grid">
        <div v-reveal>
          <p v-for="(text, index) in paragraphs" :key="index" class="about-p" v-html="text" />

          <div class="stats">
            <div v-for="stat in profile.stats" :key="stat.label" class="stat">
              <b>{{ stat.value }}<span>{{ stat.unit }}</span></b>
              <small>{{ stat.label }}</small>
            </div>
          </div>
        </div>

        <aside class="facts" v-reveal="120">
          <h4>快速事实</h4>
          <dl>
            <div v-for="fact in profile.facts" :key="fact.k" class="row">
              <dt>{{ fact.k }}</dt>
              <dd>{{ fact.v }}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 1.32fr 0.68fr;
  gap: 60px;
  margin-top: 44px;
}

.about-p {
  color: var(--ink-soft);
  font-size: 15.5px;
  line-height: 2;
}
.about-p + .about-p {
  margin-top: 18px;
}
.about-p :deep(strong) {
  color: var(--ink);
  font-weight: 700;
}

.stats {
  display: flex;
  margin-top: 40px;
}
.stat {
  padding: 0 34px;
  border-left: var(--bw) solid var(--ink);
}
.stat:first-child {
  padding-left: 0;
  border-left: 0;
}
.stat b {
  display: block;
  font-size: 42px;
  font-weight: 900;
  letter-spacing: -0.04em;
  line-height: 1.1;
}
.stat b span {
  font-size: 20px;
}
.stat:nth-child(1) b {
  color: var(--blue);
}
.stat:nth-child(2) b {
  color: var(--pink);
}
.stat:nth-child(3) b {
  color: var(--green);
}
.stat small {
  font-size: 12px;
  color: var(--ink-soft);
}

.facts {
  border: var(--bw) solid var(--ink);
  border-radius: var(--radius);
  background: var(--paper);
  box-shadow: var(--shadow);
  padding: 26px;
  height: fit-content;
}
.facts h4 {
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding-bottom: 14px;
  border-bottom: var(--bw) solid var(--ink);
  margin-bottom: 8px;
}
.facts .row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px dashed rgba(23, 22, 40, 0.22);
  font-size: 13px;
}
.facts .row:last-child {
  border-bottom: 0;
}
.facts dt {
  color: var(--ink-soft);
}
.facts dd {
  font-weight: 700;
}

@media (max-width: 1040px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
</style>
