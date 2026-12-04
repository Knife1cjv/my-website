export interface Project {
  no: string
  title: string
  desc: string
  tags: string[]
  /** 封面用渐变占位；换成真实截图时把 cover 换成 image 字段即可 */
  cover: string
  image?: string
  href?: string
}

export const projects: Project[] = [
  {
    no: '01',
    title: '「青野」数据分析控制台',
    desc: '把 12 个分散报表合并成一屏可读的运营看板，平均取数时间从 20 分钟压到 1 分钟。',
    tags: ['Vue 3', 'ECharts', '设计系统'],
    cover: 'linear-gradient(140deg, #4d7cfe, #8a6bff)',
    href: '#',
  },
  {
    no: '02',
    title: '「纸页」Markdown 博客引擎',
    desc: '纯静态渲染 + 本地全文搜索，首屏一秒内可读，构建产物压在 200KB 以内。',
    tags: ['Vite', 'MD 解析', '搜索索引'],
    cover: 'linear-gradient(140deg, #17b79a, #4d7cfe)',
    href: '#',
  },
  {
    no: '03',
    title: '「脉图」关系可视化工具',
    desc: '拖拽式节点编辑，支持一键导出 SVG 与结构化 JSON，被三个团队接进内部文档。',
    tags: ['TypeScript', 'Canvas', 'SVG'],
    cover: 'linear-gradient(140deg, #8a6bff, #ff6ea9)',
    href: '#',
  },
  {
    no: '04',
    title: '「回声」练耳小程序',
    desc: '用游戏化方式训练音高辨识，上线八个月累计日活 800+，留存高出同类一倍。',
    tags: ['小程序', 'Web Audio', '云开发'],
    cover: 'linear-gradient(140deg, #ff6ea9, #ffb35c)',
    href: '#',
  },
]
