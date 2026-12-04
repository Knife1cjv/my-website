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
  name: '吴坚',
  latin: 'cjv666',
  title: '前端工程师',
  city: '成都',
  timezone: 'GMT+8',

  badge: '2026 · 开放远程合作',

  /** 首屏大标题：前半句 + 渐变强调句 */
  headline: {
    lead: '我叫吴坚',
    accent: '把想法做成界面',
  },
  intro:
    '一名普通本科大学生，3年大专2年本科爱好科技，精通前端开发，熟悉多种编程语言，热爱开源社区，喜欢分享技术经验。',

  /** 填了地址就渲染成图片，留空则显示渐变占位卡 */
  avatar: '',
  /** 简历下载地址，留空时按钮会提示未配置 */
  resumeUrl: '',

  socials: [
    { label: 'GITHUB', href: 'https://github.com/Knife1cjv' },
    { label: 'EMAIL', href: '3106775820@qq.com' },
    // { label: 'WECHAT', href: '#' },
  ] as SocialLink[],

  stats: [
    { value: '3', unit: '年', label: '前端经验' },
    { value: 'n+', unit: '个', label: '个人作业' },
    { value: '1', unit: '个', label: '开源作品' },
  ] as Stat[],

  about: [
    '我是一名在校大学生，专注于前端开发。我喜欢创作一些独立web软件。',
    '这是我个人创作的网站，记录了我在前端开发、开源项目、设计和创作方面的经验和作品。',
  ],

  /** 关于我里被加粗的关键词，会按顺序匹配第一处替换 */
  aboutHighlights: ['前端开发', '独立web软件', '开源项目'],

  facts: [
    { k: '所在城市', v: '成都' },
    { k: '当前身份', v: '大学生' },
    { k: '工作状态', v: '无工作' },
    { k: '响应时间', v: '24 小时' },
  ] as Fact[],

  contactLead: '交个朋友，有什么想法或建议和反馈欢迎各位大佬来骚扰我',

  channels: [
    { label: '邮箱', value: 'hello@yiming.dev', href: '3106775820@qq.com' },
    { label: '微信', value: 'cjv666' },
    { label: 'GitHub', value: 'github.com/Knife1cjv', href: 'https://github.com/Knife1cjv' },
  ] as Channel[],

  /** 表单提交地址（Formspree / EmailJS 等）。留空*/
  formEndpoint: '',

  footerTagline: '把复杂的事做简单，把简单的事做干净。',
}
