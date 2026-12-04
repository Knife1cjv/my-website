<script setup lang="ts">
import ContactForm from '../components/ui/ContactForm.vue'
import { profile } from '../data/profile'
</script>

<template>
  <section id="contact" class="section contact" data-section>
    <div class="wrap">
      <div class="contact-panel" v-reveal>
        <div class="contact-l">
          <p class="eyebrow"><span class="sq" />06 / Contact</p>
          <h2>要一起做<br />点什么吗</h2>
          <p class="lead">{{ profile.contactLead }}</p>

          <div class="channels">
            <div v-for="item in profile.channels" :key="item.label">
              <span>{{ item.label }}</span>
              <b>
                <a v-if="item.href" :href="item.href">{{ item.value }}</a>
                <template v-else>{{ item.value }}</template>
              </b>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding-bottom: 76px;
}

.contact-panel {
  position: relative;
  overflow: hidden;
  border: var(--bw) solid var(--ink);
  border-radius: 28px;
  background: linear-gradient(118deg, var(--blue), var(--violet) 46%, var(--pink));
  box-shadow: var(--shadow-lg);
  padding: 56px;
  display: grid;
  grid-template-columns: 1fr 420px;
  gap: 52px;
}
.contact-panel::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(
    circle at 1px 1px,
    rgba(255, 255, 255, 0.26) 1px,
    transparent 0
  );
  background-size: 12px 12px;
  pointer-events: none;
}

.contact-l {
  position: relative;
  z-index: 2;
  color: #fff;
}
.contact-l .eyebrow {
  color: rgba(255, 255, 255, 0.78);
}
.contact-l .eyebrow .sq {
  background: var(--yellow);
  border-color: #fff;
}
.contact-l h2 {
  margin-top: 18px;
  font-size: clamp(30px, 2.6vw, 40px);
  font-weight: 900;
  letter-spacing: -0.02em;
  line-height: 1.28;
}
.lead {
  margin-top: 18px;
  max-width: 440px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 15px;
  line-height: 1.9;
}

.channels {
  margin-top: 30px;
}
.channels div {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 12px 0;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.4);
  font-size: 13.5px;
}
.channels div:last-child {
  border-bottom: 0;
}
.channels span {
  color: rgba(255, 255, 255, 0.75);
}
.channels b {
  font-weight: 700;
}
.channels a {
  text-decoration: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.5);
}
.channels a:hover {
  border-color: #fff;
}

@media (max-width: 1040px) {
  .contact-panel {
    grid-template-columns: 1fr;
    padding: 36px;
  }
}
</style>
