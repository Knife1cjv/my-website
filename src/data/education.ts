export interface EducationItem {
  date: string
  school: string
  desc: string
  color: string
}

export const education: EducationItem[] = [
  {
    date: '2026 — 2028',
    school: '四川传媒学院 · 计算机科学与技术',
    desc: '主要方向：AI工程，AI产教融合，全栈开发与艺术融合。',
    color: 'var(--blue)',
  },
  {
    date: '2023 — 2026',
    school: '四川航天职业技术学院 · 数字媒体技术',
    desc: '一等学业奖学金。担任计算机社团负责人，进行过三次大型项目开发经验。',
    color: 'var(--pink)',
  },
  {
    date: '-----2023',
    school: '名牌高中 · 数媒艺体培养',
    desc: '对计算机艺术和图形颇有兴趣，曾在高中阶段进行过多次计算机图形和艺术创作。',
    color: 'var(--yellow)',
  },
]
