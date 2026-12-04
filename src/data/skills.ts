export interface SkillGroup {
  title: string
  items: string[]
  level: string
  accent: string
}

/**
 * 技能用分级标注，不用百分比进度条：
 * 自评的「85%」既无法验证，也经不起追问。
 */
export const skills: SkillGroup[] = [
  {
    title: '语言与框架',
    items: ['Vue 3 · TypeScript', 'Vite · Pinia · Vue Router'],
    level: '熟练',
    accent: 'var(--blue)',
  },
  {
    title: '工程与质量',
    items: ['ESLint · Vitest', 'CI/CD · 性能预算'],
    level: '熟练',
    accent: 'var(--pink)',
  },
  {
    title: '界面与设计',
    items: ['Design Token · 组件库', 'Figma · 交互动效'],
    level: '熟悉',
    accent: 'var(--yellow)',
  },
  {
    title: '协作与表达',
    items: ['技术写作 · 方案拆解', '跨职能沟通'],
    level: '持续练习',
    accent: 'var(--mint)',
  },
]
