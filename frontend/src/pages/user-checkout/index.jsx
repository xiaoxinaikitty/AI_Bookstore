import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import useUserMall from '@/hooks/useUserMall'

function UserCheckoutPage() {
  const navigate = useNavigate()
  const { books, cart, createOrder } = useUserMall()
  const [address, setAddress] = useState('上海市浦东新区张江路 88 号 2 栋 601')
  const [paymentType, setPaymentType] = useState('模拟微信支付')

  if (!cart.length) {
    return <Navigate to="/user/cart" replace />
  }

  const totalAmount = cart
    .reduce((sum, item) => sum + Number(item.total), 0)
    .toFixed(2)

  return (
    <div className="page-stack">
      <PageHeader
        title="确认订单"
        description="确认图书、收货地址与支付方式。保持像书城下单页一样清晰直接，不增加多余干扰。"
      />

      <div className="checkout-layout">
        <SectionCard title="订单图书">
          <div className="checkout-list">
            {cart.map((item) => {
              const book = books.find((entry) => entry.id === item.id)

              return (
                <article key={item.id} className="checkout-list__item">
                  <div className="checkout-list__media">
                    {book?.imageUrl ? <img src={book.imageUrl} alt={book.imageAlt} loading="lazy" /> : null}
                  </div>
                  <div>
                    <strong>{item.name}</strong>
                    <p>
                      {item.author} · 数量 {item.quantity}
                    </p>
                  </div>
                  <strong>￥{item.total}</strong>
                </article>
              )
            })}
          </div>
        </SectionCard>

        <SectionCard title="收货与支付">
          <div className="form-grid">
            <label className="field field--full">
              <span>收货地址</span>
              <textarea rows="4" value={address} onChange={(event) => setAddress(event.target.value)} />
            </label>
            <label className="field">
              <span>支付方式</span>
              <select value={paymentType} onChange={(event) => setPaymentType(event.target.value)}>
                <option value="模拟微信支付">模拟微信支付</option>
                <option value="模拟支付宝支付">模拟支付宝支付</option>
                <option value="余额支付模拟">余额支付模拟</option>
              </select>
            </label>
            <label className="field">
              <span>应付金额</span>
              <input type="text" value={`￥${totalAmount}`} readOnly />
            </label>
          </div>
          <div className="spacer-sm" />
          <div className="stack-actions">
            <button className="button button--ghost" type="button" onClick={() => navigate('/user/cart')}>
              返回购物车
            </button>
            <button
              className="button button--primary"
              type="button"
              onClick={() => {
                createOrder({ address, paymentType })
                navigate('/user/payment-result')
              }}
            >
              提交并支付
            </button>
          </div>
          <p className="helper-text">提交后会生成本地模拟订单，并清空购物车数据。</p>
        </SectionCard>
      </div>
    </div>
  )
}

export default UserCheckoutPage
