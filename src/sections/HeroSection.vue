<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { profile } from '../data/profile'
</script>

<template>
  <section class="hero" id="top">
    <span class="blob blob-a" />
    <span class="blob blob-b" />

    <div class="wrap hero-grid">
      <div class="hero-copy">
        <span class="badge"><i />{{ profile.badge }}</span>

        <h1>
          {{ profile.headline.lead }}<br />
          <span class="grad">{{ profile.headline.accent }}</span>。
        </h1>

        <p class="hero-sub">{{ profile.intro }}</p>

        <div class="hero-cta">
          <a class="btn btn-solid btn-lg" href="#projects">查看项目作品</a>
          <a
            v-if="profile.resumeUrl"
            class="btn btn-lg"
            :href="profile.resumeUrl"
            target="_blank"
            rel="noopener"
          >
            下载 PDF 简历
          </a>
          <RouterLink v-else class="btn btn-lg" :to="{ path: '/', hash: '#contact' }">
            下载 PDF 简历
          </RouterLink>
        </div>

        <div class="hero-social">
          <a
            v-for="item in profile.socials"
            :key="item.label"
            :href="item.href"
            target="_blank"
            rel="noopener"
          >
            {{ item.label }}
          </a>
        </div>
      </div>
      <!-- 照片模块 html -->
      <!-- <div class="portrait">
        <div class="portrait-frame halftone">
          <img v-if="profile.avatar" :src="profile.avatar" :alt="profile.name" />
          <span v-else class="portrait-label">PORTRAIT 3:4</span>
        </div>
        <span class="tape" />
        <span class="sticker s1">VUE 3</span>
        <span class="sticker s2">5 YRS</span>
        <span class="sticker s3">{{ profile.city }} · {{ profile.timezone }}</span>
      </div> -->
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding: 84px 0 96px;
}
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(
    circle at 1px 1px,
    rgba(23, 22, 40, 0.16) 1px,
    transparent 0
  );
  background-size: 22px 22px;
  mask-image: radial-gradient(120% 90% at 50% 30%, #000 30%, transparent 78%);
  -webkit-mask-image: radial-gradient(120% 90% at 50% 30%, #000 30%, transparent 78%);
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  opacity: 0.5;
  pointer-events: none;
}
.blob-a {
  width: 520px;
  height: 520px;
  right: -120px;
  top: -140px;
  background: var(--pink);
}
.blob-b {
  width: 460px;
  height: 460px;
  left: -160px;
  top: 180px;
  background: var(--blue);
  opacity: 0.38;
}

.hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 64px;
  align-items: center;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  border: var(--bw) solid var(--ink);
  border-radius: 999px;
  background: var(--yellow);
  padding: 7px 15px;
  font-size: 12.5px;
  font-weight: 700;
  box-shadow: 3px 3px 0 var(--ink);
}
.badge i {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ink);
  animation: pulse 2.4s infinite;
}
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.35;
    transform: scale(0.8);
  }
}

.hero h1 {
  margin-top: 26px;
  font-size: clamp(38px, 4.1vw, 58px);
  font-weight: 900;
  line-height: 1.18;
  letter-spacing: -0.03em;
}

.grad {
  background: linear-gradient(100deg, var(--blue), var(--violet) 48%, var(--pink));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-sub {
  margin-top: 22px;
  max-width: 520px;
  color: var(--ink-soft);
  font-size: 16.5px;
  line-height: 1.9;
}

.hero-cta {
  display: flex;
  gap: 14px;
  margin-top: 34px;
  flex-wrap: wrap;
}

.hero-social {
  display: flex;
  gap: 18px;
  margin-top: 30px;
  font: 700 12.5px/1 var(--font-mono);
  letter-spacing: 0.06em;
}
.hero-social a {
  color: var(--ink-soft);
  text-decoration: none;
  padding-bottom: 3px;
  border-bottom: 2px solid transparent;
  transition: color 0.2s, border-color 0.2s;
}
.hero-social a:hover {
  color: var(--ink);
  border-color: var(--pink);
}

/* 形象照卡堆 */
.portrait {
  position: relative;
  justify-self: center;
  width: min(100%, 372px);
}

.portrait-frame {
  position: relative;
  aspect-ratio: 3 / 4;
  border: var(--bw) solid var(--ink);
  border-radius: 26px;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  background: linear-gradient(150deg, var(--blue), var(--violet) 48%, var(--pink));
}
.portrait-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.portrait-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(
    circle at 1px 1px,
    rgba(255, 255, 255, 0.42) 1px,
    transparent 0
  );
  background-size: 11px 11px;
}

.portrait-label {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  z-index: 2;
  font: 700 12px/1 var(--font-mono);
  letter-spacing: 0.2em;
  color: #fff;
  opacity: 0.9;
}

.tape {
  position: absolute;
  top: -13px;
  left: 50%;
  transform: translateX(-50%) rotate(-3deg);
  width: 124px;
  height: 28px;
  background: var(--paper);
  border: var(--bw) solid var(--ink);
  z-index: 3;
}

/* 贴纸必须挂在 overflow:hidden 的相框外层，否则会被裁掉 */
.sticker {
  position: absolute;
  z-index: 4;
  font: 700 11.5px/1 var(--font-mono);
  letter-spacing: 0.1em;
  padding: 8px 14px;
  border: var(--bw) solid var(--ink);
  border-radius: 999px;
  box-shadow: 4px 4px 0 var(--ink);
  white-space: nowrap;
}
.s1 {
  top: 26px;
  left: -22px;
  background: var(--mint);
  transform: rotate(-8deg);
}
.s2 {
  bottom: 60px;
  right: -26px;
  background: var(--yellow);
  transform: rotate(7deg);
}
.s3 {
  bottom: -14px;
  left: 24px;
  background: var(--ink);
  color: var(--paper);
  transform: rotate(-2deg);
}

@media (max-width: 1040px) {
  .hero {
    padding: 56px 0 64px;
  }
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 48px;
  }
  .portrait {
    justify-self: start;
  }
}
</style>
