import { Link } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'

function NotFoundPage() {
  const { session } = useAuth()
  const target = session.role === 'admin' ? '/admin' : session.role === 'user' ? '/user' : '/login'

  return (
    <section className="empty-screen">
      <span className="eyebrow">404</span>
      <h2>页面不存在</h2>
      <p>当前页面未匹配到可用路由，请返回工作台继续操作。</p>
      <Link className="button button--primary" to={target}>
        返回工作台
      </Link>
    </section>
  )
}

export default NotFoundPage
