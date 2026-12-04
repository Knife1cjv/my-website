/** 站点与个人信息 —— 改这里就能换掉全站文案 */

export interface SocialLink {
  label: string
  href: string
}

export interface Stat {
  value: string
  unit: string
  label: string
}

export interface Fact {
  k: string
  v: string
}

export interface Channel {
  label: string
  value: string
  href?: string
}

export const profile = {
  name: '李一鸣',
  latin: 'YIMING',
  title: '前端工程师',
  city: '杭州',
  timezone: 'GMT+8',

  badge: '2026 · 开放远程合作',

  /** 首屏大标题：前半句 + 渐变强调句 */
  headline: {
    lead: '你好，我是李一鸣',
    accent: '把想法做成界面',
  },
  intro:
    '一名前端工程师，5 年 Web 经验，专注 Vue 生态与设计系统落地。喜欢把复杂的产品逻辑，收敛成简单好用的界面。',

  /** 填了地址就渲染成图片，留空则显示渐变占位卡 */
  avatar: '',
  /** 简历下载地址，留空时按钮会提示未配置 */
  resumeUrl: '',

  socials: [
    { label: 'GITHUB', href: 'https://github.com/' },
    { label: 'EMAIL', href: 'mailto:hello@yiming.dev' },
    { label: 'WECHAT', href: '#' },
    { label: 'ZHIHU', href: '#' },
  ] as SocialLink[],

  stats: [
    { value: '5', unit: '年', label: '前端经验' },
    { value: '12', unit: '个', label: '上线项目' },
    { value: '3', unit: '个', label: '开源作品' },
  ] as Stat[],

  about: [
    '我在一家 B 端 SaaS 公司负责前端架构，从 0 到 1 搭过两套设计系统。日常关心的不是炫技，而是组件边界、可访问性、首屏加载这些不显眼却决定体验的部分。',
    '工作之外写点东西、做开源、拍照片。这个站点是给自己留的一块自留地，也是我一直在维护的一件作品。',
  ],

  /** 关于我里被加粗的关键词，会按顺序匹配第一处替换 */
  aboutHighlights: ['组件边界、可访问性、首屏加载'],

  facts: [
    { k: '所在城市', v: '杭州' },
    { k: '当前身份', v: '高级前端工程师' },
    { k: '工作状态', v: '在职 · 接受咨询' },
    { k: '响应时间', v: '24 小时内' },
  ] as Fact[],

  contactLead: '有项目、合作，或者只是想聊聊界面和工具，都可以直接发邮件。工作日 24 小时内回复。',

  channels: [
    { label: '邮箱', value: 'hello@yiming.dev', href: 'mailto:hello@yiming.dev' },
    { label: '微信', value: 'yiming_li' },
    { label: 'GitHub', value: 'github.com/yiming', href: 'https://github.com/' },
  ] as Channel[],

  /** 表单提交地址（Formspree / EmailJS 等）。留空则只做本地演示 */
  formEndpoint: '',

  footerTagline: '把复杂的事做简单，把简单的事做干净。',
}
