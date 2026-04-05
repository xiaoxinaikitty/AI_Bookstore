import AIOperationsPage from '@/pages/ai-operations/index.jsx'
import BooksPage from '@/pages/books/index.jsx'
import CategoriesPage from '@/pages/categories/index.jsx'
import DashboardPage from '@/pages/dashboard/index.jsx'
import LoginPage from '@/pages/login/index.jsx'
import NotFoundPage from '@/pages/not-found/index.jsx'
import OperationsPage from '@/pages/operations/index.jsx'
import OrdersPage from '@/pages/orders/index.jsx'
import ReviewsPage from '@/pages/reviews/index.jsx'
import SettingsPage from '@/pages/settings/index.jsx'
import UserAIPage from '@/pages/user-ai/index.jsx'
import UserBookDetailPage from '@/pages/user-book-detail/index.jsx'
import UserBooksPage from '@/pages/user-books/index.jsx'
import UserCartPage from '@/pages/user-cart/index.jsx'
import UserCheckoutPage from '@/pages/user-checkout/index.jsx'
import UserFavoritesPage from '@/pages/user-favorites/index.jsx'
import UserHomePage from '@/pages/user-home/index.jsx'
import UserOrdersPage from '@/pages/user-orders/index.jsx'
import UserPaymentResultPage from '@/pages/user-payment-result/index.jsx'
import UserProfilePage from '@/pages/user-profile/index.jsx'
import UsersPage from '@/pages/users/index.jsx'

export const adminRoutes = [
  { path: '/admin', title: '工作台', component: DashboardPage },
  { path: '/admin/books', title: '图书管理', component: BooksPage },
  { path: '/admin/categories', title: '分类标签', component: CategoriesPage },
  { path: '/admin/users', title: '用户管理', component: UsersPage },
  { path: '/admin/orders', title: '订单管理', component: OrdersPage },
  { path: '/admin/reviews', title: '评论分析', component: ReviewsPage },
  { path: '/admin/operations', title: '运营内容', component: OperationsPage },
  { path: '/admin/ai-operations', title: 'AI运营助手', component: AIOperationsPage },
  { path: '/admin/settings', title: '系统配置', component: SettingsPage },
]

export const userRoutes = [
  { path: '/user', title: '首页', component: UserHomePage },
  { path: '/user/books', title: '图书广场', component: UserBooksPage },
  { path: '/user/books/:bookId', title: '图书详情', component: UserBookDetailPage },
  { path: '/user/ai', title: 'AI问书', component: UserAIPage },
  { path: '/user/orders', title: '我的订单', component: UserOrdersPage },
  { path: '/user/favorites', title: '收藏夹', component: UserFavoritesPage },
  { path: '/user/cart', title: '购物车', component: UserCartPage },
  { path: '/user/checkout', title: '确认订单', component: UserCheckoutPage },
  { path: '/user/payment-result', title: '支付结果', component: UserPaymentResultPage },
  { path: '/user/profile', title: '个人中心', component: UserProfilePage },
]

export const publicRoutes = [
  {
    path: '/login',
    title: '统一登录入口',
    component: LoginPage,
  },
]

export const fallbackRoute = {
  path: '/404',
  title: '页面不存在',
  component: NotFoundPage,
}
