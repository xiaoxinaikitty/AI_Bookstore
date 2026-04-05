export const userHighlights = [
  {
    key: 'route',
    title: '前端成长路线',
    description: '从 React 入门、工程化到性能优化，一次看全核心进阶书单。',
    action: '立即查看',
    path: '/user/books',
  },
  {
    key: 'ai',
    title: 'AI 智能荐书',
    description: '输入学习目标、预算和难度偏好，快速生成适合你的阅读计划。',
    action: '开始问书',
    path: '/user/ai',
  },
  {
    key: 'cart',
    title: '购物车待结算',
    description: '继续完成收藏图书的下单流程，系统会保留你的模拟支付链路。',
    action: '前往结算',
    path: '/user/cart',
  },
]

export const userBooks = [
  {
    id: 'react-advanced',
    name: 'React 进阶实战',
    author: '王海',
    price: '89.00',
    tag: '前端进阶',
    rating: '4.8',
    stock: 52,
    category: '计算机 / 前端',
    reason: '适合已经掌握基础 React 的读者继续深入工程化能力。',
    summary: '覆盖组件设计、状态管理、性能优化与大型前端项目的落地实践。',
    audience: '有 React 基础的前端开发者',
    tags: ['React', '工程化', '组件设计'],
    imageUrl:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1200',
    imageAlt: '带有前端代码界面的显示器与开发环境图片',
    mediaClass: 'is-tall',
    imageSource: 'https://unsplash.com/photos/a-computer-screen-with-a-logo-on-it-xkBaqlcqeb4',
  },
  {
    id: 'node-backend',
    name: 'Node.js 服务端开发指南',
    author: '陈泽',
    price: '96.00',
    tag: '后端成长',
    rating: '4.7',
    stock: 14,
    category: '计算机 / 后端',
    reason: '帮助构建完整 Node.js 服务端认知，适合向全栈发展。',
    summary: '涵盖 Node.js 服务设计、接口开发、项目结构和常见后端能力建设。',
    audience: '希望转向全栈或后端的开发者',
    tags: ['Node.js', '后端', 'API 设计'],
    imageUrl:
      'https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1200',
    imageAlt: '笔记本电脑上展示后端代码与开发界面的图片',
    mediaClass: 'is-square',
    imageSource: 'https://unsplash.com/photos/person-using-black-laptop-computer-jKL2PvKN8Q0',
  },
  {
    id: 'mind-growth',
    name: '认知觉醒',
    author: '周岭',
    price: '58.00',
    tag: '成长思维',
    rating: '4.9',
    stock: 86,
    category: '社科 / 成长',
    reason: '帮助建立长期主义和自我成长框架，适合学生与职场新人。',
    summary: '围绕认知升级、自我成长与长期学习构建稳定的行动体系。',
    audience: '希望提升认知和行动质量的读者',
    tags: ['成长', '认知', '长期主义'],
    imageUrl:
      'https://images.unsplash.com/photo-1766411503480-d3b0df6ef198?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1200',
    imageAlt: '木桌上打开书本与台灯的阅读学习场景图片',
    mediaClass: 'is-wide',
    imageSource: 'https://unsplash.com/photos/desk-with-open-book-plant-and-lamp-w6VGEybp5wc',
  },
]

export const aiQuestions = [
  '我想系统学习 React，需要先看哪些书？',
  '预算 100 元内，推荐两本前端进阶书。',
  '如果我想学 Node.js，应该先读哪一本到哪一本？',
]

export const aiResults = [
  {
    question: '我想系统学习 React，需要先看哪些书？',
    answer: '建议先读《React 进阶实战》建立工程化与组件体系，再结合 Node.js 后端书籍理解前后端协作。',
    picks: ['React 进阶实战', 'Node.js 服务端开发指南'],
  },
  {
    question: '预算 100 元内，推荐两本前端进阶书。',
    answer: '当前单本前端核心书均接近预算上限，建议先购买《React 进阶实战》，再搭配收藏清单等待促销。',
    picks: ['React 进阶实战'],
  },
  {
    question: '如果我想学 Node.js，应该先读哪一本到哪一本？',
    answer: '先读 Node.js 服务端开发指南，补齐接口、服务端逻辑和项目结构基础，再回看前端工程书形成全栈视角。',
    picks: ['Node.js 服务端开发指南', 'React 进阶实战'],
  },
]

export const userOrders = [
  {
    orderNo: 'UB20260318001',
    items: 'React 进阶实战',
    amount: '89.00',
    status: '待发货',
    createdAt: '2026-03-18 10:26',
  },
  {
    orderNo: 'UB20260317013',
    items: '认知觉醒',
    amount: '58.00',
    status: '已完成',
    createdAt: '2026-03-17 19:08',
  },
]

export const favoriteBooks = [
  {
    id: 'node-backend',
    name: 'Node.js 服务端开发指南',
    author: '陈泽',
    price: '96.00',
    note: '准备补后端能力时优先购买',
  },
  {
    id: 'mind-growth',
    name: '认知觉醒',
    author: '周岭',
    price: '58.00',
    note: '适合长期学习和个人成长',
  },
]

export const cartItems = [
  {
    id: 'react-advanced',
    name: 'React 进阶实战',
    author: '王海',
    price: '89.00',
    quantity: 1,
    total: '89.00',
  },
  {
    id: 'mind-growth',
    name: '认知觉醒',
    author: '周岭',
    price: '58.00',
    quantity: 1,
    total: '58.00',
  },
]

export const userProfile = {
  name: '林书语',
  level: '成长会员',
  interests: '前端进阶 / 工程化 / 认知成长',
  aiPreference: '学习路径推荐 + 图书对比',
  addresses: 2,
  favorites: 63,
}

export const userAddresses = [
  '上海市浦东新区张江路 88 号 2 栋 601',
  '江苏省南京市鼓楼区汉中路 166 号 1 单元 902',
]

export const bookReviews = {
  'react-advanced': [
    {
      user: '读者 A',
      score: '5.0',
      content: '案例清晰，适合从业务角度理解 React 工程化。',
    },
    {
      user: '读者 B',
      score: '4.7',
      content: '对组件设计和状态管理的讲解很实用，适合进阶阶段。 ',
    },
  ],
  'node-backend': [
    {
      user: '读者 C',
      score: '4.6',
      content: '有助于建立 Node.js 服务端整体认知，适合补全后端视角。',
    },
  ],
  'mind-growth': [
    {
      user: '读者 D',
      score: '4.9',
      content: '适合长期主义和自我管理入门，读完很有启发。',
    },
  ],
}
