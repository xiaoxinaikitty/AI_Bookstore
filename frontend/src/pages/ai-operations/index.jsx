import { useState } from 'react'
import ActionButtons from '@/components/ui/ActionButtons'
import DataTable from '@/components/ui/DataTable'
import DetailGrid from '@/components/ui/DetailGrid'
import Dialog from '@/components/ui/Dialog'
import Drawer from '@/components/ui/Drawer'
import MetricBar from '@/components/ui/MetricBar'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import { aiPrompts, aiWorkflows } from '@/data/admin'

function AIOperationsPage() {
  const [selectedWorkflow, setSelectedWorkflow] = useState(aiWorkflows[0])
  const [selectedPrompt, setSelectedPrompt] = useState(aiPrompts[0])
  const [layer, setLayer] = useState('')

  const workflowColumns = [
    { key: 'name', title: '工作流' },
    { key: 'model', title: '模型' },
    { key: 'successRate', title: '成功率' },
    { key: 'avgLatency', title: '平均延时' },
    { key: 'usage', title: '调用量' },
    {
      key: 'actions',
      title: '操作',
      render: (row) => (
        <ActionButtons
          actions={[
            {
              label: '日志',
              onClick: () => {
                setSelectedWorkflow(row)
                setLayer('workflow')
              },
            },
            {
              label: '测试',
              onClick: () => {
                setSelectedWorkflow(row)
                setLayer('test')
              },
            },
          ]}
        />
      ),
    },
  ]

  const promptColumns = [
    { key: 'scene', title: '场景' },
    { key: 'version', title: '版本' },
    { key: 'objective', title: '优化目标' },
    { key: 'owner', title: '负责人' },
    {
      key: 'actions',
      title: '操作',
      render: (row) => (
        <ActionButtons
          actions={[
            {
              label: '编辑',
              onClick: () => {
                setSelectedPrompt(row)
                setLayer('prompt')
              },
            },
            {
              label: '发布',
              onClick: () => {
                setSelectedPrompt(row)
                setLayer('publish')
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
          title="AI运营助手"
          description="统一管理提示词、工作流表现与 AI 赋能产出质量。"
          actions={
            <button
              className="button button--primary"
              type="button"
              onClick={() => setLayer('prompt')}
            >
              新建提示词版本
            </button>
          }
        />

        <MetricBar
          items={[
            { label: '今日调用量', value: '1,557' },
            { label: '平均响应', value: '1.3s' },
            { label: '成功率', value: '98.9%' },
            { label: '异常重试', value: '17' },
          ]}
        />

        <SectionCard title="AI 工作流概览">
          <DataTable columns={workflowColumns} rows={aiWorkflows} />
        </SectionCard>

        <div className="content-grid">
          <SectionCard title="提示词版本管理">
            <DataTable columns={promptColumns} rows={aiPrompts} />
          </SectionCard>

          <SectionCard
            title="输出策略"
            extra={
              <div className="stack-actions">
                <button
                  className="button button--ghost"
                  type="button"
                  onClick={() => setLayer('test')}
                >
                  测试生成
                </button>
                <button
                  className="button button--primary"
                  type="button"
                  onClick={() => setLayer('strategy')}
                >
                  保存策略
                </button>
              </div>
            }
          >
            <div className="form-grid">
              <label className="field">
                <span>默认模型</span>
                <select defaultValue="gpt-4.1-mini">
                  <option value="gpt-4.1-mini">gpt-4.1-mini</option>
                  <option value="gpt-4.1">gpt-4.1</option>
                </select>
              </label>
              <label className="field">
                <span>温度</span>
                <input type="text" defaultValue="0.7" />
              </label>
              <label className="field field--full">
                <span>失败兜底文案</span>
                <textarea
                  rows="4"
                  defaultValue="当前智能服务繁忙，已切换为基础规则推荐，请稍后重试。"
                />
              </label>
            </div>
          </SectionCard>
        </div>
      </div>

      <Drawer
        open={layer === 'prompt'}
        title="提示词版本编辑"
        description="新建或编辑 AI 提示词版本，维护目标、版本号与负责人。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            保存版本
          </button>
        }
      >
        <div className="form-grid">
          <label className="field">
            <span>场景</span>
            <input type="text" defaultValue={selectedPrompt.scene} />
          </label>
          <label className="field">
            <span>版本号</span>
            <input type="text" defaultValue={selectedPrompt.version} />
          </label>
          <label className="field field--full">
            <span>优化目标</span>
            <textarea rows="4" defaultValue={selectedPrompt.objective} />
          </label>
        </div>
      </Drawer>

      <Dialog
        open={layer === 'publish'}
        title={`发布提示词版本：${selectedPrompt.version}`}
        description="确认将当前版本投入对应 AI 场景。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            立即发布
          </button>
        }
      >
        <p className="helper-text">发布后将影响荐书、摘要或评论分析等对应工作流的输出策略。</p>
      </Dialog>

      <Drawer
        open={layer === 'workflow'}
        title={`工作流日志：${selectedWorkflow.name}`}
        description="查看工作流调用表现、响应稳定性和异常重试情况。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            关闭日志
          </button>
        }
      >
        <DetailGrid
          items={[
            { label: '工作流', value: selectedWorkflow.name },
            { label: '模型', value: selectedWorkflow.model },
            { label: '成功率', value: selectedWorkflow.successRate },
            { label: '平均延时', value: selectedWorkflow.avgLatency },
            { label: '调用量', value: `${selectedWorkflow.usage}` },
            { label: '异常摘要', value: '主要集中在请求超时与结构化字段缺失，已通过重试策略兜底。' },
          ]}
        />
      </Drawer>

      <Dialog
        open={layer === 'test' || layer === 'strategy'}
        title={layer === 'test' ? 'AI 工作流测试' : '保存输出策略'}
        description={
          layer === 'test'
            ? '模拟执行一次 AI 内容生成，以验证当前提示词和模型配置。'
            : '确认保存当前默认模型、温度和兜底策略。'
        }
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            确认
          </button>
        }
      >
        <p className="helper-text">
          {layer === 'test'
            ? '测试完成后应回显生成耗时、结构化字段完整度和可解释性结果。'
            : '策略保存后将同步作用于 AI 运营助手相关场景。'}
        </p>
      </Dialog>
    </>
  )
}

export default AIOperationsPage
