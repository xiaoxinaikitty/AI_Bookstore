import { useState } from 'react'
import { Bell, Search, Sparkles } from 'lucide-react'
import { Outlet, useLocation } from 'react-router-dom'
import SidebarNav from '@/components/layout/SidebarNav'
import DetailGrid from '@/components/ui/DetailGrid'
import Drawer from '@/components/ui/Drawer'
import useAuth from '@/hooks/useAuth'
import { adminRoutes } from '@/router/routes'

function getPageTitle(pathname) {
  const matched = adminRoutes.find((route) => route.path === pathname)

  return matched?.title ?? 'AI书城管理后台'
}

function AdminLayout() {
  const location = useLocation()
  const title = getPageTitle(location.pathname)
  const [panel, setPanel] = useState('')
  const { logout, session } = useAuth()

  return (
    <>
      <div className="shell">
        <SidebarNav />
        <div className="shell__main">
          <header className="topbar">
            <div>
              <span className="eyebrow">智慧书城运营控制台</span>
              <h1>{title}</h1>
            </div>

            <div className="topbar__actions">
              <label className="searchbox">
                <Search size={16} />
                <input type="text" placeholder="搜索页面、图书、订单或用户" />
              </label>
              <button
                className="icon-button"
                type="button"
                aria-label="智能建议"
                onClick={() => setPanel('ai')}
              >
                <Sparkles size={18} />
              </button>
              <button
                className="icon-button"
                type="button"
                aria-label="通知中心"
                onClick={() => setPanel('notice')}
              >
                <Bell size={18} />
              </button>
              <div className="topbar__profile">
                <span className="topbar__avatar">A</span>
                <div>
                  <strong>{session.name || 'Admin'}</strong>
                  <p>高级管理员</p>
                </div>
              </div>
              <button className="button button--ghost" type="button" onClick={logout}>
                退出
              </button>
            </div>
          </header>

          <main className="shell__content">
            <Outlet />
          </main>
        </div>
      </div>

      <Drawer
        open={panel === 'ai'}
        title="智能建议中心"
        description="结合当前系统经营数据，为后台管理员提供优先处理建议。"
        onClose={() => setPanel('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setPanel('')}>
            知晓并关闭
          </button>
        }
      >
        <DetailGrid
          items={[
            { label: '推荐动作 1', value: '优先修复《Node.js 服务端开发指南》库存预警与低分评论联动问题。' },
            { label: '推荐动作 2', value: '建议在首页新增“前端进阶路线”专题，以承接近 7 日高频搜索。' },
            { label: '推荐动作 3', value: '评论分析显示“版本较旧”是当前主要负向关键词，可发起图书版本优化专题。' },
            { label: '系统判断依据', value: '综合销量、库存、用户咨询量、评论情感波动和专题点击率生成。' },
          ]}
        />
      </Drawer>

      <Drawer
        open={panel === 'notice'}
        title="通知中心"
        description="查看当前需要关注的业务提醒、运营通知与系统告警。"
        onClose={() => setPanel('')}
        footer={
          <button className="button button--ghost" type="button" onClick={() => setPanel('')}>
            关闭通知
          </button>
        }
      >
        <div className="insight-list">
          <article className="insight-item">
            <div>
              <strong>订单待处理提醒</strong>
              <p>当前待发货订单 41 单，其中 8 单已超过 24 小时未处理。</p>
            </div>
          </article>
          <article className="insight-item">
            <div>
              <strong>AI 服务健康提醒</strong>
              <p>AI 评论分析平均响应时长上升至 1.8s，建议检查模型并发限额。</p>
            </div>
          </article>
          <article className="insight-item">
            <div>
              <strong>内容运营提醒</strong>
              <p>春季 AI 学习专题点击率 13.2%，建议延长投放并补充关联书单。</p>
            </div>
          </article>
        </div>
      </Drawer>
    </>
  )
}

export default AdminLayout
