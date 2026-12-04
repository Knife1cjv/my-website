export interface Hobby {
  title: string
  desc: string
  cover: string
  image?: string
}

export const hobbies: Hobby[] = [
  {
    title: '摄影',
    desc: '一台二手胶片机，断断续续拍了六年。',
    cover: 'linear-gradient(150deg, #ff6ea9, #ffb35c)',
  },
  {
    title: '长跑',
    desc: '半马 1 小时 52 分，周末沿江跑十公里。',
    cover: 'linear-gradient(150deg, #43dfc0, #4d7cfe)',
  },
  {
    title: '黑胶',
    desc: '收了两百多张，爵士和城市流行占多数。',
    cover: 'linear-gradient(150deg, #c9a9ff, #ff6ea9)',
  },
  {
    title: '桌游',
    desc: '偏爱德式策略，习惯顺手当规则讲解。',
    cover: 'linear-gradient(150deg, #ffd84d, #43dfc0)',
  },
]
