import { useState } from 'react'
import ActionButtons from '@/components/ui/ActionButtons'
import DataTable from '@/components/ui/DataTable'
import Dialog from '@/components/ui/Dialog'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import useUserMall from '@/hooks/useUserMall'

function UserOrdersPage() {
  const { orders } = useUserMall()
  const [selectedOrder, setSelectedOrder] = useState(orders[0] ?? null)
  const [layer, setLayer] = useState('')

  return (
    <>
      <div className="page-stack">
        <PageHeader title="我的订单" description="查看普通用户自己的订单状态和模拟支付结果。" />
        <div className="soft-stat-grid">
          <article className="soft-stat-card">
            <span>全部订单</span>
            <strong>{orders.length} 单</strong>
          </article>
          <article className="soft-stat-card">
            <span>待发货</span>
            <strong>{orders.filter((item) => item.status === '待发货').length} 单</strong>
          </article>
          <article className="soft-stat-card">
            <span>已完成</span>
            <strong>{orders.filter((item) => item.status === '已完成').length} 单</strong>
          </article>
        </div>
        <SectionCard title="订单列表">
          <DataTable
            columns={[
              { key: 'orderNo', title: '订单编号' },
              { key: 'items', title: '商品信息' },
              { key: 'amount', title: '金额' },
              { key: 'status', title: '状态', type: 'status' },
              { key: 'createdAt', title: '下单时间' },
              {
                key: 'actions',
                title: '操作',
                render: (row) => (
                  <ActionButtons
                    actions={[
                      {
                        label: '详情',
                        onClick: () => {
                          setSelectedOrder(row)
                          setLayer('detail')
                        },
                      },
                      {
                        label: row.status === '待发货' ? '提醒发货' : '去评价',
                        onClick: () => {
                          setSelectedOrder(row)
                          setLayer('action')
                        },
                      },
                    ]}
                  />
                ),
              },
            ]}
            rows={orders}
          />
        </SectionCard>
      </div>

      <Dialog
        open={layer === 'detail' && Boolean(selectedOrder)}
        title={selectedOrder ? `订单详情：${selectedOrder.orderNo}` : '订单详情'}
        description="查看用户自己的订单状态、商品信息和模拟支付结果。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            关闭
          </button>
        }
      >
        {selectedOrder ? (
          <div className="detail-grid">
            <div className="detail-grid__item">
              <span>订单商品</span>
              <strong>{selectedOrder.items}</strong>
            </div>
            <div className="detail-grid__item">
              <span>订单金额</span>
              <strong>￥{selectedOrder.amount}</strong>
            </div>
            <div className="detail-grid__item">
              <span>当前状态</span>
              <strong>{selectedOrder.status}</strong>
            </div>
            <div className="detail-grid__item">
              <span>下单时间</span>
              <strong>{selectedOrder.createdAt}</strong>
            </div>
          </div>
        ) : null}
      </Dialog>

      <Dialog
        open={layer === 'action' && Boolean(selectedOrder)}
        title={selectedOrder?.status === '待发货' ? '提醒发货' : '评价入口'}
        description={selectedOrder?.status === '待发货' ? '已向系统提交发货提醒。' : '评价功能后续将与评论模块打通。'}
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            我知道了
          </button>
        }
      >
        <p className="helper-text">
          {selectedOrder?.status === '待发货'
            ? '当前为模拟链路，提醒操作会在后续接入后与订单履约系统联动。'
            : '已完成订单可发表评分、文字评价和追加评价。'}
        </p>
      </Dialog>
    </>
  )
}

export default UserOrdersPage
