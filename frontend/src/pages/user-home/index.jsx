import { useState } from 'react'
import { ArrowRight, BookOpen, Heart, ShoppingCart, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import UserBookCard from '@/components/business/UserBookCard'
import Dialog from '@/components/ui/Dialog'
import useUserMall from '@/hooks/useUserMall'
import { userHighlights } from '@/data/user'

function UserHomePage() {
  const navigate = useNavigate()
  const { books, favorites, cart, orders } = useUserMall()
  const [open, setOpen] = useState(false)
  const featuredBook = books[0]

  const quickStats = [
    { label: '在售精选', value: `${books.length} 本` },
    { label: '我的收藏', value: `${favorites.length} 本` },
    { label: '待结算商品', value: `${cart.length} 件` },
    { label: '历史订单', value: `${orders.length} 单` },
  ]

  const bentoItems = [
    {
      key: 'ai',
      icon: Sparkles,
      title: 'AI 智能荐书',
      description: '输入学习目标、预算和阅读偏好，快速得到更清晰的购书建议。',
      action: '开始问书',
      path: '/user/ai',
      className: 'is-featured',
    },
    {
      key: 'square',
      icon: BookOpen,
      title: '图书广场',
      description: '在一个更安静的列表里浏览前端、后端与成长主题书单。',
      action: '查看图书',
      path: '/user/books',
    },
    {
      key: 'favorite',
      icon: Heart,
      title: '收藏与偏好',
      description: `已沉淀 ${favorites.length} 本关注图书，用于后续个性化推荐。`,
      action: '打开收藏夹',
      path: '/user/favorites',
    },
    {
      key: 'cart',
      icon: ShoppingCart,
      title: '下单链路',
      description: '从购物车到确认订单、支付结果，全链路流程已经打通。',
      action: '继续结算',
      path: '/user/cart',
      className: 'is-soft',
    },
  ]

  return (
    <>
      <div className="user-landing">
        <section className="user-hero">
          <div className="user-hero__content">
            <span className="user-eyebrow">AI Reading Commerce</span>
            <h1>把找书、问书、收藏与下单，收纳进一个更安静的阅读空间。</h1>
            <p>
              AI 书城面向个人学习与交流场景，将智能推荐、图书浏览和购买流程放进统一的极简体验里，
              减少噪音，让阅读决策本身更清晰。
            </p>

            <div className="user-hero__actions">
              <button className="button button--primary" type="button" onClick={() => setOpen(true)}>
                开始 AI 荐书
              </button>
              <button className="button button--ghost" type="button" onClick={() => navigate('/user/books')}>
                进入图书广场
              </button>
            </div>

            <div className="user-stat-row">
              {quickStats.map((item) => (
                <article key={item.label} className="user-stat-tile">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </article>
              ))}
            </div>
          </div>

          <aside className="user-hero__panel">
            <div className="hero-spotlight">
              <div className="hero-spotlight__label">
                <span className="chip">今日精选</span>
                <button
                  className="button button--inline"
                  type="button"
                  onClick={() => navigate(`/user/books/${featuredBook.id}`)}
                >
                  查看详情
                </button>
              </div>

              <div className="hero-spotlight__media">
                <img src={featuredBook.imageUrl} alt={featuredBook.imageAlt} loading="lazy" />
              </div>

              <div className="hero-spotlight__body">
                <p className="muted">推荐理由</p>
                <h2>{featuredBook.name}</h2>
                <p>{featuredBook.summary}</p>
                <div className="hero-spotlight__meta">
                  <span>{featuredBook.author}</span>
                  <span>评分 {featuredBook.rating}</span>
                  <span>￥{featuredBook.price}</span>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="landing-section">
          <div className="landing-section__head">
            <div>
              <span className="user-eyebrow">Bento Box</span>
              <h2>围绕选书决策整理出的核心体验</h2>
            </div>
            <p>
              从搜索灵感到加入收藏、再到下单完成，用户端保持统一的阅读节奏与清晰的操作层次。
            </p>
          </div>

          <div className="bento-grid">
            {bentoItems.map((item) => {
              const Icon = item.icon

              return (
                <article key={item.key} className={`bento-card ${item.className ?? ''}`.trim()}>
                  <div className="bento-card__icon">
                    <Icon size={18} />
                  </div>
                  <div className="bento-card__content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <button
                    className="bento-card__action"
                    type="button"
                    onClick={() => navigate(item.path)}
                  >
                    <span>{item.action}</span>
                    <ArrowRight size={16} />
                  </button>
                </article>
              )
            })}
          </div>
        </section>

        <section className="landing-section">
          <div className="landing-section__head">
            <div>
              <span className="user-eyebrow">Curated Books</span>
              <h2>猜你喜欢</h2>
            </div>
            <button className="button button--ghost" type="button" onClick={() => navigate('/user/books')}>
              浏览全部图书
            </button>
          </div>

          <div className="book-masonry">
            {books.map((book) => (
              <UserBookCard
                key={book.id}
                book={book}
                onView={() => navigate(`/user/books/${book.id}`)}
                onSecondary={() => setOpen(true)}
                secondaryLabel="AI解读"
              />
            ))}
          </div>
        </section>

        <section className="landing-section">
          <div className="landing-section__head">
            <div>
              <span className="user-eyebrow">Reading Flow</span>
              <h2>更少步骤，完成一次完整阅读购买体验</h2>
            </div>
            <p>用户端采用独立链路设计，阅读、收藏、购物车与订单状态彼此衔接。</p>
          </div>

          <div className="reading-flow">
            {userHighlights.map((item) => (
              <button
                key={item.key}
                className="reading-flow__item"
                type="button"
                onClick={() => navigate(item.path)}
              >
                <strong>{item.title}</strong>
                <p>{item.description}</p>
                <span>{item.action}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <Dialog
        open={open}
        title="AI 荐书入口"
        description="用户端将通过 AI 对话结合图书库，生成个性化推荐结果。"
        onClose={() => setOpen(false)}
        footer={
          <button
            className="button button--primary"
            type="button"
            onClick={() => {
              setOpen(false)
              navigate('/user/ai')
            }}
          >
            进入问书页
          </button>
        }
      >
        <p className="helper-text">当前用户端已打通图书详情、收藏夹、购物车、下单确认和支付结果链路。</p>
      </Dialog>
    </>
  )
}

export default UserHomePage
