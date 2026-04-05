import { useState } from 'react'
import Dialog from '@/components/ui/Dialog'
import Drawer from '@/components/ui/Drawer'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import { settingsGroups } from '@/data/admin'

function SettingsPage() {
  const [layer, setLayer] = useState('')

  return (
    <>
      <div className="page-stack">
        <PageHeader
          title="系统配置"
          description="集中维护站点基础配置、AI 参数、推荐规则和运行策略。"
          actions={
            <>
              <button className="button button--ghost" type="button" onClick={() => setLayer('logs')}>
                查看日志
              </button>
              <button className="button button--primary" type="button" onClick={() => setLayer('save')}>
                保存配置
              </button>
            </>
          }
        />

        <div className="settings-grid">
          {settingsGroups.map((group) => (
            <SectionCard key={group.title} title={group.title}>
              <div className="kv-list">
                {group.fields.map(([label, value]) => (
                  <div key={label} className="kv-list__item">
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </SectionCard>
          ))}
        </div>

        <SectionCard
          title="配置编辑区"
          extra={
            <div className="stack-actions">
              <button className="button button--ghost" type="button" onClick={() => setLayer('logs')}>
                查看运行日志
              </button>
              <button className="button button--primary" type="button" onClick={() => setLayer('save')}>
                应用配置
              </button>
            </div>
          }
        >
          <div className="form-grid">
            <label className="field">
              <span>站点标题</span>
              <input type="text" defaultValue="AI书城管理后台" />
            </label>
            <label className="field">
              <span>日志保留天数</span>
              <input type="text" defaultValue="30" />
            </label>
            <label className="field">
              <span>默认推荐策略</span>
              <select defaultValue="hybrid">
                <option value="hybrid">混合推荐</option>
                <option value="rule">规则推荐</option>
                <option value="ai">AI 优先</option>
              </select>
            </label>
            <label className="field">
              <span>缓存刷新周期</span>
              <input type="text" defaultValue="10 分钟" />
            </label>
            <label className="field field--full">
              <span>系统说明</span>
              <textarea
                rows="4"
                defaultValue="本系统当前处于学习演示环境，支付、物流等链路均为模拟模式。"
              />
            </label>
          </div>
        </SectionCard>
      </div>

      <Dialog
        open={layer === 'save'}
        title="保存系统配置"
        description="确认应用当前站点、推荐规则与 AI 参数配置。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            确认保存
          </button>
        }
      >
        <p className="helper-text">后续接入接口后，这里将执行配置持久化并记录配置变更日志。</p>
      </Dialog>

      <Drawer
        open={layer === 'logs'}
        title="系统运行日志"
        description="查看配置变更、AI 调用与后台关键操作日志。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            关闭日志
          </button>
        }
      >
        <div className="insight-list">
          <article className="insight-item">
            <div>
              <strong>2026-03-18 14:20</strong>
              <p>管理员更新默认推荐策略为“混合推荐”。</p>
            </div>
          </article>
          <article className="insight-item">
            <div>
              <strong>2026-03-18 13:05</strong>
              <p>AI 摘要工作流成功切换至 `gpt-4.1-mini`，平均延迟下降 0.3s。</p>
            </div>
          </article>
        </div>
      </Drawer>
    </>
  )
}

export default SettingsPage
