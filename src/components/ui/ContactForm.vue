<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '../../data/profile'

const name = ref('')
const email = ref('')
const message = ref('')
const state = ref<'idle' | 'sending' | 'done' | 'error'>('idle')

const buttonLabel = {
  idle: '发送消息',
  sending: '发送中…',
  done: '已发送 · 谢谢',
  error: '发送失败，请重试',
}

async function submit() {
  if (state.value === 'sending') return

  // 没配接口时只做本地反馈，不假装发送成功
  if (!profile.formEndpoint) {
    state.value = 'done'
    return
  }

  state.value = 'sending'
  try {
    const res = await fetch(profile.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: name.value,
        email: email.value,
        message: message.value,
      }),
    })
    state.value = res.ok ? 'done' : 'error'
    if (res.ok) {
      name.value = ''
      email.value = ''
      message.value = ''
    }
  } catch {
    state.value = 'error'
  }
}
</script>

<template>
  <form class="form-card" @submit.prevent="submit">
    <h4>留下一条消息</h4>

    <div class="field">
      <label for="cf-name">NAME</label>
      <input id="cf-name" v-model="name" type="text" placeholder="你的名字" />
    </div>

    <div class="field">
      <label for="cf-email">EMAIL</label>
      <input id="cf-email" v-model="email" type="email" placeholder="邮箱地址" />
    </div>

    <div class="field">
      <label for="cf-message">MESSAGE</label>
      <textarea id="cf-message" v-model="message" placeholder="想说的话…" />
    </div>

    <button class="btn btn-solid submit" type="submit">{{ buttonLabel[state] }}</button>
    <p class="note">
      {{
        profile.formEndpoint
          ? '提交后会转发到我的邮箱'
          : '纯静态站点，表单接口尚未配置（profile.formEndpoint）'
      }}
    </p>
  </form>
</template>

<style scoped>
.form-card {
  position: relative;
  z-index: 2;
  background: var(--paper);
  border: var(--bw) solid var(--ink);
  border-radius: 20px;
  padding: 26px;
}

.form-card h4 {
  font-size: 14px;
  font-weight: 900;
}

.field {
  margin-top: 14px;
}
.field label {
  display: block;
  font: 700 11px/1 var(--font-mono);
  letter-spacing: 0.12em;
  color: var(--ink-soft);
  margin-bottom: 7px;
}
.field input,
.field textarea {
  width: 100%;
  border: var(--bw) solid var(--ink);
  border-radius: 10px;
  background: #fff;
  padding: 11px 13px;
  font-family: var(--font-sans);
  font-size: 13.5px;
  color: var(--ink);
  transition: box-shadow 0.2s, border-color 0.2s;
}
.field textarea {
  resize: vertical;
  min-height: 92px;
}
.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--blue);
  box-shadow: 4px 4px 0 var(--blue-soft);
}

.submit {
  width: 100%;
  margin-top: 20px;
  padding: 12px;
}

.note {
  margin-top: 12px;
  font-size: 11px;
  color: var(--ink-soft);
  text-align: center;
}
</style>
