import {
  Bot,
  BookCopy,
  ChartNoAxesCombined,
  LayoutDashboard,
  LibraryBig,
  MessageSquareText,
  PackageSearch,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  UserRound,
  Users,
} from 'lucide-react'

export const ADMIN_APP_META = {
  name: 'AI书城管理后台',
  shortName: 'AI Bookstore',
  description: 'Smart Admin Workspace',
}

export const USER_APP_META = {
  name: 'AI书城用户端',
  shortName: 'AI Bookstore',
  description: 'Smart Reading Mall',
}

export const ADMIN_NAVIGATION_GROUPS = [
  {
    title: '总览',
    items: [
      {
        key: 'dashboard',
        label: '工作台',
        path: '/admin',
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: '业务管理',
    items: [
      {
        key: 'books',
        label: '图书管理',
        path: '/admin/books',
        icon: BookCopy,
      },
      {
        key: 'categories',
        label: '分类标签',
        path: '/admin/categories',
        icon: PackageSearch,
      },
      {
        key: 'users',
        label: '用户管理',
        path: '/admin/users',
        icon: Users,
      },
      {
        key: 'orders',
        label: '订单管理',
        path: '/admin/orders',
        icon: ChartNoAxesCombined,
      },
      {
        key: 'reviews',
        label: '评论分析',
        path: '/admin/reviews',
        icon: MessageSquareText,
      },
    ],
  },
  {
    title: '运营与智能',
    items: [
      {
        key: 'operations',
        label: '运营内容',
        path: '/admin/operations',
        icon: ShieldCheck,
      },
      {
        key: 'ai-operations',
        label: 'AI运营助手',
        path: '/admin/ai-operations',
        icon: Bot,
      },
      {
        key: 'settings',
        label: '系统配置',
        path: '/admin/settings',
        icon: Settings,
      },
    ],
  },
]

export const USER_NAVIGATION_ITEMS = [
  {
    key: 'home',
    label: '首页',
    path: '/user',
    icon: LibraryBig,
  },
  {
    key: 'books',
    label: '图书广场',
    path: '/user/books',
    icon: BookCopy,
  },
  {
    key: 'ai',
    label: 'AI问书',
    path: '/user/ai',
    icon: Sparkles,
  },
  {
    key: 'orders',
    label: '我的订单',
    path: '/user/orders',
    icon: ShoppingCart,
  },
  {
    key: 'favorites',
    label: '收藏夹',
    path: '/user/favorites',
    icon: Star,
  },
  {
    key: 'cart',
    label: '购物车',
    path: '/user/cart',
    icon: ShoppingCart,
  },
  {
    key: 'profile',
    label: '个人中心',
    path: '/user/profile',
    icon: UserRound,
  },
]

export const QUICK_ACTIONS = [
  '新增图书',
  '创建专题',
  '审核评价',
  '发布公告',
]
