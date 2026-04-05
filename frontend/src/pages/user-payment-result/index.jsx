import { Navigate, useNavigate } from 'react-router-dom'
import DetailGrid from '@/components/ui/DetailGrid'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import useUserMall from '@/hooks/useUserMall'

function UserPaymentResultPage() {
  const navigate = useNavigate()
  const { lastOrder } = useUserMall()

  if (!lastOrder) {
    return <Navigate to="/user/orders" replace />
  }

  return (
    <div className="page-stack">
      <PageHeader
        title="支付结果"
        description="当前为学习演示环境，已完成模拟支付并生成订单记录。"
      />

      <section className="result-hero">
        <div>
          <span className="chip">支付成功</span>
          <h2>订单已经生成，接下来只需要等待发货。</h2>
          <p>这是一条完整的用户下单演示链路。支付完成后，订单已经同步写入“我的订单”。</p>
        </div>
        <div className="result-hero__amount">
          <span>支付金额</span>
          <strong>￥{lastOrder.amount}</strong>
        </div>
      </section>

      <SectionCard title="订单详情">
        <DetailGrid
          items={[
            { label: '订单编号', value: lastOrder.orderNo },
            { label: '订单商品', value: lastOrder.items },
            { label: '支付金额', value: `￥${lastOrder.amount}` },
            { label: '支付方式', value: lastOrder.paymentType },
            { label: '收货地址', value: lastOrder.address },
            { label: '订单状态', value: lastOrder.status },
          ]}
        />
      </SectionCard>

      <SectionCard
        title="后续动作"
        extra={
          <div className="stack-actions">
            <button className="button button--ghost" type="button" onClick={() => navigate('/user')}>
              返回首页
            </button>
            <button className="button button--primary" type="button" onClick={() => navigate('/user/orders')}>
              查看订单
            </button>
          </div>
        }
      >
        <p className="helper-text">订单已经写入本地用户订单列表，后续可在“我的订单”继续查看、提醒发货和评价。</p>
      </SectionCard>
    </div>
  )
}

export default UserPaymentResultPage
