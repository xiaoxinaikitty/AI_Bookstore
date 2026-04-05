import { useMemo } from 'react'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import useUserMall from '@/hooks/useUserMall'
import { useNavigate } from 'react-router-dom'

function UserCartPage() {
  const navigate = useNavigate()
  const { books, cart, removeCartItem, updateCartQuantity } = useUserMall()

  const totalAmount = cart
    .reduce((sum, item) => sum + Number(item.total), 0)
    .toFixed(2)

  const cartBooks = useMemo(
    () =>
      cart.map((item) => {
        const book = books.find((entry) => entry.id === item.id)

        return {
          ...item,
          book,
        }
      }),
    [books, cart],
  )

  return (
    <div className="page-stack">
      <PageHeader
        title="购物车"
        description="查看待购买图书、管理数量并进入模拟结算流程。"
        actions={
          <button
            className="button button--primary"
            type="button"
            onClick={() => navigate('/user/checkout')}
            disabled={!cart.length}
          >
            去结算
          </button>
        }
      />

      <div className="cart-layout">
        <SectionCard title="购物车书单">
          {cartBooks.length ? (
            <div className="cart-book-list">
              {cartBooks.map((item) => (
                <article key={item.id} className="cart-book-item">
                  <div className="cart-book-item__media">
                    {item.book?.imageUrl ? <img src={item.book.imageUrl} alt={item.book.imageAlt} loading="lazy" /> : null}
                  </div>
                  <div className="cart-book-item__content">
                    <div>
                      <strong>{item.name}</strong>
                      <p>{item.author}</p>
                      <span>{item.book?.category ?? '精选图书'} · 数量 {item.quantity}</span>
                    </div>
                    <div className="cart-book-item__footer">
                      <div className="stack-actions">
                        <button className="button button--inline" type="button" onClick={() => navigate(`/user/books/${item.id}`)}>
                          查看详情
                        </button>
                        <button className="button button--inline" type="button" onClick={() => updateCartQuantity(item.id, item.quantity + 1)}>
                          数量 +1
                        </button>
                        <button className="button button--inline" type="button" onClick={() => updateCartQuantity(item.id, item.quantity - 1)}>
                          数量 -1
                        </button>
                        <button className="button button--inline" type="button" onClick={() => removeCartItem(item.id)}>
                          移出
                        </button>
                      </div>
                      <strong>￥{item.total}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <strong>购物车还是空的</strong>
              <p>先去图书广场挑选想读的图书，再回来继续结算。</p>
            </div>
          )}
        </SectionCard>

        <SectionCard title="结算摘要" className="cart-summary-card">
          <div className="detail-grid">
            <div className="detail-grid__item">
              <span>商品数量</span>
              <strong>{cart.length} 件</strong>
            </div>
            <div className="detail-grid__item">
              <span>应付总额</span>
              <strong>￥{totalAmount}</strong>
            </div>
          </div>
          <p className="helper-text">确认无误后进入结算页，选择收货地址与模拟支付方式。</p>
          <button
            className="button button--primary button--block"
            type="button"
            onClick={() => navigate('/user/checkout')}
            disabled={!cart.length}
          >
            继续结算
          </button>
        </SectionCard>
      </div>
    </div>
  )
}

export default UserCartPage
