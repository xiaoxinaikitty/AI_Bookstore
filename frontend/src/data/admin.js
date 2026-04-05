export const dashboardStats = [
  {
    label: '累计用户',
    value: '18,426',
    delta: '+12.8%',
    trend: 'up',
    helper: '近 30 天新增 2,164 人',
  },
  {
    label: '图书在售',
    value: '2,486',
    delta: '+86 本',
    trend: 'up',
    helper: '含 AI 推荐专题书单 126 组',
  },
  {
    label: '订单总量',
    value: '9,742',
    delta: '+9.3%',
    trend: 'up',
    helper: '今日待处理 136 单',
  },
  {
    label: '好评率',
    value: '96.2%',
    delta: '-0.4%',
    trend: 'down',
    helper: '重点关注 JavaScript 类图书口碑',
  },
]

export const dashboardRevenue = [
  { label: '周一', value: 12 },
  { label: '周二', value: 18 },
  { label: '周三', value: 15 },
  { label: '周四', value: 26 },
  { label: '周五', value: 31 },
  { label: '周六', value: 24 },
  { label: '周日', value: 29 },
]

export const dashboardTodo = [
  {
    title: '完善 AI 推荐词模板',
    owner: '内容运营组',
    status: '进行中',
    deadline: '今天 18:00',
  },
  {
    title: '更新计算机分类热榜',
    owner: '商品运营组',
    status: '待处理',
    deadline: '明天 10:00',
  },
  {
    title: '核查低评分订单评论',
    owner: '客服管理组',
    status: '已同步',
    deadline: '本周内',
  },
]

export const dashboardAlerts = [
  {
    title: '库存预警',
    content: '《深入浅出 Node.js》库存低于 8 本，建议补货或下架预售。',
  },
  {
    title: '口碑波动',
    content: '“编程入门”专题差评率上升 1.7%，主要原因集中在版本过旧。',
  },
  {
    title: 'AI 接口健康',
    content: '近 24 小时 AI 运营助手响应成功率 99.2%，平均延时 1.4s。',
  },
]

export const topBooks = [
  {
    name: 'React 进阶实战',
    author: '王海',
    category: '计算机 / 前端',
    price: '89.00',
    stock: 52,
    status: '上架中',
    score: 4.8,
    sales: 1260,
    aiTag: '高转化',
  },
  {
    name: 'Node.js 服务端开发指南',
    author: '陈泽',
    category: '计算机 / 后端',
    price: '96.00',
    stock: 14,
    status: '库存预警',
    score: 4.7,
    sales: 1034,
    aiTag: '推荐升级',
  },
  {
    name: '认知觉醒',
    author: '周岭',
    category: '社科 / 成长',
    price: '58.00',
    stock: 86,
    status: '上架中',
    score: 4.9,
    sales: 921,
    aiTag: '口碑稳定',
  },
  {
    name: '高效阅读方法论',
    author: '刘晨',
    category: '学习 / 方法',
    price: '49.00',
    stock: 33,
    status: '待优化',
    score: 4.5,
    sales: 708,
    aiTag: '需内容升级',
  },
]

export const categoryMetrics = [
  { name: '计算机', books: 648, tags: 96, conversion: '8.9%', trend: 'Hot' },
  { name: '文学', books: 520, tags: 84, conversion: '6.8%', trend: 'Stable' },
  { name: '社科', books: 462, tags: 77, conversion: '7.6%', trend: 'Growth' },
  { name: '经管', books: 306, tags: 55, conversion: '5.9%', trend: 'Observe' },
]

export const usersList = [
  {
    name: '林书语',
    account: 'shuyu_lin',
    level: '高活跃',
    orders: 28,
    favorites: 63,
    spend: '2,486.00',
    preference: '前端 / 成长',
    status: '正常',
  },
  {
    name: '陈知远',
    account: 'chen_zy',
    level: '潜力用户',
    orders: 12,
    favorites: 26,
    spend: '896.00',
    preference: '后端 / 架构',
    status: '正常',
  },
  {
    name: '王思哲',
    account: 'si_zhe',
    level: '沉睡召回',
    orders: 3,
    favorites: 8,
    spend: '186.00',
    preference: '文学 / 心理',
    status: '待处理',
  },
  {
    name: '赵青岚',
    account: 'lan_zhao',
    level: '高价值',
    orders: 41,
    favorites: 104,
    spend: '3,942.00',
    preference: '经管 / 产品',
    status: '正常',
  },
]

export const ordersList = [
  {
    orderNo: 'AB20260318001',
    user: '林书语',
    items: 'React 进阶实战 等 2 件',
    amount: '168.00',
    payment: '模拟微信支付',
    status: '待发货',
    createdAt: '2026-03-18 09:22',
  },
  {
    orderNo: 'AB20260318002',
    user: '赵青岚',
    items: '认知觉醒',
    amount: '58.00',
    payment: '余额支付模拟',
    status: '已完成',
    createdAt: '2026-03-18 10:12',
  },
  {
    orderNo: 'AB20260318003',
    user: '陈知远',
    items: 'Node.js 服务端开发指南',
    amount: '96.00',
    payment: '模拟支付宝支付',
    status: '待支付',
    createdAt: '2026-03-18 11:03',
  },
  {
    orderNo: 'AB20260318004',
    user: '王思哲',
    items: '高效阅读方法论 等 3 件',
    amount: '142.00',
    payment: '线下支付模拟',
    status: '已取消',
    createdAt: '2026-03-18 11:40',
  },
]

export const reviewsList = [
  {
    book: 'React 进阶实战',
    user: '林书语',
    score: 5,
    sentiment: '正向',
    keywords: '案例丰富 / 章节清晰',
    content: '适合已经掌握基础 React 的读者，组件设计和工程化部分很实用。',
  },
  {
    book: 'Node.js 服务端开发指南',
    user: '陈知远',
    score: 4,
    sentiment: '中性',
    keywords: '版本较旧 / 内容扎实',
    content: '整体内容不错，但部分示例依赖版本偏老，需要补充新版实践。',
  },
  {
    book: '高效阅读方法论',
    user: '王思哲',
    score: 3,
    sentiment: '负向',
    keywords: '案例偏少 / 重复表达',
    content: '方法论框架有帮助，但示例不够具体，阅读时容易失去耐心。',
  },
]

export const operationBanners = [
  {
    title: '春季 AI 学习专题',
    slot: '首页首屏',
    period: '03-18 ~ 03-31',
    clickRate: '13.2%',
    status: '展示中',
  },
  {
    title: '程序员成长书单',
    slot: '首页第二屏',
    period: '03-16 ~ 03-25',
    clickRate: '10.4%',
    status: '待优化',
  },
]

export const operationNotices = [
  {
    title: '关于模拟支付说明',
    audience: '全体用户',
    updatedAt: '2026-03-18 09:30',
    status: '已发布',
  },
  {
    title: 'AI 问书功能维护通知',
    audience: '注册用户',
    updatedAt: '2026-03-17 18:20',
    status: '草稿',
  },
]

export const aiWorkflows = [
  {
    name: '图书简介生成',
    model: 'gpt-4.1-mini',
    successRate: '99.4%',
    avgLatency: '1.2s',
    usage: 328,
  },
  {
    name: '评论情感分析',
    model: 'gpt-4.1-mini',
    successRate: '98.8%',
    avgLatency: '0.9s',
    usage: 1042,
  },
  {
    name: '专题文案助手',
    model: 'gpt-4.1',
    successRate: '97.9%',
    avgLatency: '1.8s',
    usage: 187,
  },
]

export const aiPrompts = [
  {
    scene: '荐书',
    version: 'v3.2',
    objective: '提升自然语言意图解析与候选书单解释性',
    owner: 'AI 产品经理',
  },
  {
    scene: '摘要',
    version: 'v2.8',
    objective: '统一输出图书卖点、适合人群与阅读建议',
    owner: '内容运营',
  },
  {
    scene: '评论分析',
    version: 'v1.9',
    objective: '强化差评原因归类准确率',
    owner: '客服运营',
  },
]

export const settingsGroups = [
  {
    title: '站点配置',
    fields: [
      ['站点名称', 'AI书城管理后台'],
      ['控制台域名', 'admin.aibookstore.local'],
      ['默认语言', 'zh-CN'],
      ['时区', 'Asia/Shanghai'],
    ],
  },
  {
    title: 'AI 接口配置',
    fields: [
      ['默认模型', 'gpt-4.1-mini'],
      ['超时阈值', '10s'],
      ['重试策略', '最多 2 次'],
      ['日志保留', '30 天'],
    ],
  },
  {
    title: '推荐规则',
    fields: [
      ['热门权重', '35%'],
      ['评分权重', '25%'],
      ['库存权重', '10%'],
      ['用户偏好权重', '30%'],
    ],
  },
]
