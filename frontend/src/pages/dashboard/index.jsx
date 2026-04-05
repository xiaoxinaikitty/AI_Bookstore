import { useState } from 'react'
import InsightList from '@/components/business/InsightList'
import Dialog from '@/components/ui/Dialog'
import Drawer from '@/components/ui/Drawer'
import MiniTrend from '@/components/ui/MiniTrend'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import StatCard from '@/components/ui/StatCard'
import StatusBadge from '@/components/ui/StatusBadge'
import {
  dashboardAlerts,
  dashboardRevenue,
  dashboardStats,
  dashboardTodo,
  topBooks,
} from '@/data/admin'

function DashboardPage() {
  const [dialog, setDialog] = useState('')

  return (
    <>
      <div className="page-stack">
        <PageHeader
          title="经营概览"
          description="围绕图书、用户、订单、评价和 AI 能力形成一屏式经营总览。"
          actions={
            <>
              <button
                className="button button--ghost"
                type="button"
                onClick={() => setDialog('export')}
              >
                导出日报
              </button>
              <button
                className="button button--primary"
                type="button"
                onClick={() => setDialog('topic')}
              >
                新建运营专题
              </button>
            </>
          }
        />

        <div className="stats-grid">
          {dashboardStats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </div>

        <div className="content-grid content-grid--wide">
          <SectionCard title="近 7 日订单走势" extra={<span className="muted">单位：百单</span>}>
            <MiniTrend data={dashboardRevenue} />
          </SectionCard>

          <SectionCard title="智能预警中心" extra={<span className="muted">实时同步</span>}>
            <InsightList items={dashboardAlerts} />
          </SectionCard>
        </div>

        <div className="content-grid">
          <SectionCard title="待办协同">
            <div className="list-stack">
              {dashboardTodo.map((item) => (
                <article key={item.title} className="list-row">
                  <div>
                    <strong>{item.title}</strong>
                    <p>
                      {item.owner} · 截止 {item.deadline}
                    </p>
                  </div>
                  <StatusBadge value={item.status} />
                </article>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="热销图书 TOP4">
            <div className="list-stack">
              {topBooks.map((item) => (
                <article key={item.name} className="list-row">
                  <div>
                    <strong>{item.name}</strong>
                    <p>
                      {item.author} · 销量 {item.sales}
                    </p>
                  </div>
                  <StatusBadge value={item.aiTag} />
                </article>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      <Dialog
        open={dialog === 'export'}
        title="导出经营日报"
        description="确认导出今日经营指标、订单摘要、热门图书与评论波动数据。"
        onClose={() => setDialog('')}
        footer={
          <>
            <button className="button button--ghost" type="button" onClick={() => setDialog('')}>
              取消
            </button>
            <button className="button button--primary" type="button" onClick={() => setDialog('')}>
              开始导出
            </button>
          </>
        }
      >
        <div className="detail-grid">
          <div className="detail-grid__item">
            <span>导出范围</span>
            <strong>经营指标 / 订单数据 / 热销图书 / 评论摘要</strong>
          </div>
          <div className="detail-grid__item">
            <span>导出格式</span>
            <strong>XLSX + PDF 摘要</strong>
          </div>
        </div>
      </Dialog>

      <Drawer
        open={dialog === 'topic'}
        title="新建运营专题"
        description="根据需求文档中的运营内容管理能力，创建首页专题或推荐位活动。"
        onClose={() => setDialog('')}
        footer={
          <>
            <button className="button button--ghost" type="button" onClick={() => setDialog('')}>
              取消
            </button>
            <button className="button button--primary" type="button" onClick={() => setDialog('')}>
              保存专题
            </button>
          </>
        }
      >
        <div className="form-grid">
          <label className="field">
            <span>专题名称</span>
            <input type="text" defaultValue="前端进阶学习路线" />
          </label>
          <label className="field">
            <span>投放位置</span>
            <select defaultValue="home-hero">
              <option value="home-hero">首页首屏</option>
              <option value="home-section">首页专题区</option>
              <option value="category">分类页推荐区</option>
            </select>
          </label>
          <label className="field field--full">
            <span>专题说明</span>
            <textarea
              rows="4"
              defaultValue="围绕 React、工程化、性能优化与后端协作推荐一组完整学习路径书单。"
            />
          </label>
        </div>
      </Drawer>
    </>
  )
}

export default DashboardPage
