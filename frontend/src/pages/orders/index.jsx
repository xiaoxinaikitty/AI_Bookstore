import { useState } from 'react'
import ActionButtons from '@/components/ui/ActionButtons'
import DataTable from '@/components/ui/DataTable'
import DetailGrid from '@/components/ui/DetailGrid'
import Dialog from '@/components/ui/Dialog'
import Drawer from '@/components/ui/Drawer'
import MetricBar from '@/components/ui/MetricBar'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import { ordersList } from '@/data/admin'

function OrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState(ordersList[0])
  const [layer, setLayer] = useState('')

  const columns = [
    { key: 'orderNo', title: '订单编号' },
    { key: 'user', title: '用户' },
    { key: 'items', title: '商品信息' },
    { key: 'amount', title: '订单金额' },
    { key: 'payment', title: '支付方式' },
    { key: 'status', title: '订单状态', type: 'status' },
    { key: 'createdAt', title: '创建时间' },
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
              label: row.status === '待发货' ? '发货' : row.status === '待支付' ? '支付' : '处理',
              onClick: () => {
                setSelectedOrder(row)
                setLayer('process')
              },
            },
            {
              label: '取消',
              onClick: () => {
                setSelectedOrder(row)
                setLayer('cancel')
              },
            },
          ]}
        />
      ),
    },
  ]

  return (
    <>
      <div className="page-stack">
        <PageHeader
          title="订单管理"
          description="用于处理订单状态流转、模拟支付情况以及发货履约动作。"
          actions={
            <button
              className="button button--ghost"
              type="button"
              onClick={() => setLayer('export')}
            >
              导出订单
            </button>
          }
        />

        <MetricBar
          items={[
            { label: '今日订单', value: '136' },
            { label: '待支付', value: '22' },
            { label: '待发货', value: '41' },
            { label: '已完成', value: '68' },
          ]}
        />

        <SectionCard title="订单流水">
          <DataTable columns={columns} rows={ordersList} />
        </SectionCard>

        <div className="content-grid">
          <SectionCard
            title="订单处理台"
            extra={
              <button
                className="button button--primary"
                type="button"
                onClick={() => setLayer('process')}
              >
                提交状态变更
              </button>
            }
          >
            <div className="form-grid">
              <label className="field">
                <span>订单编号</span>
                <input type="text" value={selectedOrder.orderNo} readOnly />
              </label>
              <label className="field">
                <span>订单状态</span>
                <select defaultValue="ship">
                  <option value="pay">待支付</option>
                  <option value="ship">待发货</option>
                  <option value="done">已完成</option>
                </select>
              </label>
              <label className="field field--full">
                <span>备注</span>
                <textarea rows="4" defaultValue="模拟发货：已完成演示包裹流转。" />
              </label>
            </div>
          </SectionCard>

          <SectionCard title="风控提示">
            <div className="insight-list">
              <article className="insight-item">
                <div>
                  <strong>支付链路</strong>
                  <p>模拟支付成功率稳定，但待支付超 12 小时订单需自动失效。</p>
                </div>
              </article>
              <article className="insight-item">
                <div>
                  <strong>异常订单</strong>
                  <p>本日取消订单中 64% 来自库存变更时机不一致，建议加锁校验。</p>
                </div>
              </article>
            </div>
          </SectionCard>
        </div>
      </div>

      <Dialog
        open={layer === 'export'}
        title="导出订单数据"
        description="导出所选周期内的订单流水、支付方式和状态分布。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            确认导出
          </button>
        }
      >
        <p className="helper-text">当前导出格式将包含订单基础信息、支付方式、状态流转和时间戳字段。</p>
      </Dialog>

      <Drawer
        open={layer === 'detail'}
        title={`订单详情：${selectedOrder.orderNo}`}
        description="查看订单商品、金额、支付方式和履约状态。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            关闭详情
          </button>
        }
      >
        <DetailGrid
          items={[
            { label: '订单编号', value: selectedOrder.orderNo },
            { label: '用户', value: selectedOrder.user },
            { label: '商品信息', value: selectedOrder.items },
            { label: '订单金额', value: `￥${selectedOrder.amount}` },
            { label: '支付方式', value: selectedOrder.payment },
            { label: '订单状态', value: selectedOrder.status },
            { label: '创建时间', value: selectedOrder.createdAt },
            { label: '履约说明', value: '当前为学习演示环境，支付与发货流程均为模拟链路。' },
          ]}
        />
      </Drawer>

      <Dialog
        open={layer === 'process'}
        title={`处理订单：${selectedOrder.orderNo}`}
        description="执行模拟支付、发货或状态推进。"
        onClose={() => setLayer('')}
        footer={
          <>
            <button className="button button--ghost" type="button" onClick={() => setLayer('')}>
              取消
            </button>
            <button className="button button--primary" type="button" onClick={() => setLayer('')}>
              确认处理
            </button>
          </>
        }
      >
        <div className="detail-grid">
          <div className="detail-grid__item">
            <span>当前状态</span>
            <strong>{selectedOrder.status}</strong>
          </div>
          <div className="detail-grid__item">
            <span>建议动作</span>
            <strong>
              {selectedOrder.status === '待支付'
                ? '执行模拟支付'
                : selectedOrder.status === '待发货'
                  ? '执行模拟发货'
                  : '查看订单是否需要退款或关闭'}
            </strong>
          </div>
        </div>
      </Dialog>

      <Dialog
        open={layer === 'cancel'}
        title={`取消订单：${selectedOrder.orderNo}`}
        description="确认取消该订单，并记录取消原因。"
        onClose={() => setLayer('')}
        footer={
          <>
            <button className="button button--ghost" type="button" onClick={() => setLayer('')}>
              返回
            </button>
            <button className="button button--primary" type="button" onClick={() => setLayer('')}>
              确认取消
            </button>
          </>
        }
      >
        <label className="field">
          <span>取消原因</span>
          <textarea rows="4" defaultValue="库存异常或用户主动放弃购买。" />
        </label>
      </Dialog>
    </>
  )
}

export default OrdersPage
