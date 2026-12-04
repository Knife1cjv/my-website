export interface EducationItem {
  date: string
  school: string
  desc: string
  color: string
}

export const education: EducationItem[] = [
  {
    date: '2021 — 2024',
    school: '浙江大学 · 设计学（硕士）',
    desc: '研究方向：人机交互与界面工程。主修课程：交互设计方法、前端工程化、可视化叙事。',
    color: 'var(--blue)',
  },
  {
    date: '2017 — 2021',
    school: '某某大学 · 软件工程（本科）',
    desc: 'GPA 3.8 / 4.0，一等学业奖学金。担任前端社团负责人，组织过三场校内技术分享。',
    color: 'var(--pink)',
  },
  {
    date: '2019 · 交换',
    school: '海外交换学期 · 数字媒体设计',
    desc: '为期一学期的交换项目，方向为动态图形与前端可视化。',
    color: 'var(--yellow)',
  },
]
