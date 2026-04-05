import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import UserBookCard from '@/components/business/UserBookCard'
import Dialog from '@/components/ui/Dialog'
import DetailGrid from '@/components/ui/DetailGrid'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import useUserMall from '@/hooks/useUserMall'
import { bookReviews } from '@/data/user'

function UserBookDetailPage() {
  const navigate = useNavigate()
  const { bookId } = useParams()
  const { books, addFavorite, addToCart, isFavorite } = useUserMall()
  const [layer, setLayer] = useState('')
  const [compareBookId, setCompareBookId] = useState('')

  const book = useMemo(
    () => books.find((item) => item.id === bookId) ?? books[0],
    [bookId, books],
  )

  const relatedBooks = useMemo(
    () => books.filter((item) => item.id !== book.id).slice(0, 2),
    [book.id, books],
  )

  const compareBook = useMemo(
    () => books.find((item) => item.id === compareBookId) ?? relatedBooks[0],
    [books, compareBookId, relatedBooks],
  )

  const reviews = bookReviews[book.id] ?? []

  return (
    <>
      <div className="page-stack">
        <PageHeader
          title={book.name}
          description="图书详情页承接用户浏览、收藏、加购和 AI 阅读建议，整体采用更接近书城商品页的内容组织方式。"
        />

        <section className="book-detail-hero">
          <div className="book-detail-hero__media">
            <img src={book.imageUrl} alt={book.imageAlt} loading="lazy" />
          </div>

          <div className="book-detail-hero__content">
            <div className="book-detail-hero__meta">
              <span className="chip">{book.tag}</span>
              <span className="muted">{book.category}</span>
            </div>
            <h2>{book.name}</h2>
            <p className="book-detail-hero__author">{book.author}</p>
            <p className="book-detail-hero__summary">{book.summary}</p>

            <div className="book-detail-hero__price">
              <strong>￥{book.price}</strong>
              <span>评分 {book.rating} · 库存 {book.stock} 本</span>
            </div>

            <div className="chip-group">
              {book.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>

            <div className="stack-actions">
              <button
                className="button button--ghost"
                type="button"
                onClick={() => {
                  addFavorite(book.id)
                  setLayer('favorite')
                }}
              >
                {isFavorite(book.id) ? '已收藏' : '收藏图书'}
              </button>
              <button
                className="button button--primary"
                type="button"
                onClick={() => {
                  addToCart(book.id)
                  setLayer('cart')
                }}
              >
                加入购物车
              </button>
              <button className="button button--ghost" type="button" onClick={() => setLayer('ai')}>
                AI 解读本书
              </button>
            </div>
          </div>
        </section>

        <div className="content-grid">
          <SectionCard title="图书概要">
            <DetailGrid
              items={[
                { label: '作者', value: book.author },
                { label: '分类', value: book.category },
                { label: '价格', value: `￥${book.price}` },
                { label: '评分', value: `${book.rating} / 5.0` },
                { label: '库存', value: `${book.stock} 本` },
                { label: '适合人群', value: book.audience },
              ]}
            />
          </SectionCard>

          <SectionCard
            title="AI 推荐理由"
            extra={
              <button className="button button--inline" type="button" onClick={() => setLayer('compare')}>
                AI 图书对比
              </button>
            }
          >
            <p className="muted">{book.reason}</p>
            <p className="helper-text">{book.summary}</p>
          </SectionCard>
        </div>

        <div className="content-grid">
          <SectionCard title="用户评论">
            <div className="insight-list">
              {reviews.map((review) => (
                <article key={`${review.user}-${review.score}`} className="insight-item">
                  <div>
                    <strong>
                      {review.user} · {review.score}
                    </strong>
                    <p>{review.content}</p>
                  </div>
                </article>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="相关推荐">
            <div className="book-masonry">
              {relatedBooks.map((item) => (
                <UserBookCard
                  key={item.id}
                  book={item}
                  onView={() => navigate(`/user/books/${item.id}`)}
                  onSecondary={() => {
                    addFavorite(item.id)
                    setLayer('favorite')
                  }}
                  secondaryLabel="加入收藏"
                />
              ))}
            </div>
          </SectionCard>
        </div>

        <SectionCard
          title="推荐动作"
          extra={
            <div className="stack-actions">
              <button className="button button--ghost" type="button" onClick={() => setLayer('ai')}>
                AI 解读本书
              </button>
              <button className="button button--primary" type="button" onClick={() => navigate('/user/cart')}>
                前往购物车
              </button>
            </div>
          }
        >
          <p className="helper-text">当前详情页已承接收藏、加购、评论浏览、相关推荐和 AI 对比入口。</p>
        </SectionCard>
      </div>

      <Dialog
        open={layer === 'favorite'}
        title={`收藏图书：${book.name}`}
        description="图书已同步加入收藏夹。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => navigate('/user/favorites')}>
            查看收藏夹
          </button>
        }
      >
        <p className="helper-text">收藏成功后，会影响你的个性化推荐和收藏夹数据。</p>
      </Dialog>

      <Dialog
        open={layer === 'cart'}
        title={`加入购物车：${book.name}`}
        description="图书已加入购物车，并参与后续结算。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => navigate('/user/cart')}>
            去购物车
          </button>
        }
      >
        <p className="helper-text">购物车中的图书会在下单后写入订单列表，并清空购物车。</p>
      </Dialog>

      <Dialog
        open={layer === 'ai'}
        title={`AI 解读：${book.name}`}
        description="根据图书内容、适合人群和学习目标生成阅读建议。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            关闭解读
          </button>
        }
      >
        <p className="helper-text">
          这本书更适合 {book.audience}。建议先把握核心结构，再结合实践项目吸收关键章节。
        </p>
      </Dialog>

      <Dialog
        open={layer === 'compare'}
        title="AI 图书对比"
        description="比较当前图书与相关推荐图书的适用人群、主题和购买建议。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            完成对比
          </button>
        }
      >
        <div className="form-grid">
          <label className="field field--full">
            <span>选择对比图书</span>
            <select value={compareBookId} onChange={(event) => setCompareBookId(event.target.value)}>
              {relatedBooks.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        {compareBook ? (
          <div className="detail-grid compare-grid">
            <div className="detail-grid__item">
              <span>{book.name}</span>
              <strong>{book.audience}</strong>
            </div>
            <div className="detail-grid__item">
              <span>{compareBook.name}</span>
              <strong>{compareBook.audience}</strong>
            </div>
            <div className="detail-grid__item">
              <span>当前图书优势</span>
              <strong>{book.reason}</strong>
            </div>
            <div className="detail-grid__item">
              <span>对比图书优势</span>
              <strong>{compareBook.reason}</strong>
            </div>
          </div>
        ) : null}
      </Dialog>
    </>
  )
}

export default UserBookDetailPage
