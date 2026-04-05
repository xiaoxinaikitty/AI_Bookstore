import { useState } from 'react'
import ActionButtons from '@/components/ui/ActionButtons'
import DataTable from '@/components/ui/DataTable'
import Dialog from '@/components/ui/Dialog'
import Drawer from '@/components/ui/Drawer'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import { categoryMetrics } from '@/data/admin'

function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState(categoryMetrics[0])
  const [layer, setLayer] = useState('')

  const columns = [
    { key: 'name', title: '分类名称' },
    { key: 'books', title: '图书数量' },
    { key: 'tags', title: '标签数量' },
    { key: 'conversion', title: '转化率' },
    { key: 'trend', title: '运营趋势' },
    {
      key: 'actions',
      title: '操作',
      render: (row) => (
        <ActionButtons
          actions={[
            {
              label: '编辑',
              onClick: () => {
                setSelectedCategory(row)
                setLayer('edit')
              },
            },
            {
              label: '标签',
              onClick: () => {
                setSelectedCategory(row)
                setLayer('tags')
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
          title="分类标签"
          description="维护图书分类、标签树与推荐主题，让检索与 AI 推荐更准确。"
          actions={
            <button
              className="button button--primary"
              type="button"
              onClick={() => setLayer('create')}
            >
              新增分类
            </button>
          }
        />

        <div className="content-grid">
          <SectionCard title="分类分布">
            <DataTable columns={columns} rows={categoryMetrics} />
          </SectionCard>

          <SectionCard title="标签策略">
            <div className="chip-group">
              {[
                '前端基础',
                'React 19',
                'Node.js',
                '产品思维',
                '心理成长',
                '经典文学',
                '运营方法',
                '数据库',
              ].map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
            <div className="spacer-sm" />
            <p className="muted">
              标签策略建议按“主题 + 难度 + 人群 + 目标”四层组合，提升自然语言搜索解析精度。
            </p>
          </SectionCard>
        </div>

        <SectionCard
          title="分类编辑器"
          extra={
            <div className="stack-actions">
              <button
                className="button button--ghost"
                type="button"
                onClick={() => setLayer('tags')}
              >
                管理标签
              </button>
              <button
                className="button button--primary"
                type="button"
                onClick={() => setLayer('edit')}
              >
                保存分类
              </button>
            </div>
          }
        >
          <div className="form-grid">
            <label className="field">
              <span>一级分类</span>
              <input type="text" value={selectedCategory.name} readOnly />
            </label>
            <label className="field">
              <span>二级分类</span>
              <input type="text" defaultValue="前端开发" />
            </label>
            <label className="field">
              <span>排序值</span>
              <input type="text" defaultValue="10" />
            </label>
            <label className="field">
              <span>启用状态</span>
              <select defaultValue="enabled">
                <option value="enabled">启用</option>
                <option value="disabled">停用</option>
              </select>
            </label>
            <label className="field field--full">
              <span>分类说明</span>
              <textarea
                rows="4"
                defaultValue="主要收录前端工程、框架应用、性能优化、组件设计相关图书，用于服务 AI 技术成长场景。"
              />
            </label>
          </div>
        </SectionCard>
      </div>

      <Drawer
        open={layer === 'create' || layer === 'edit'}
        title={layer === 'create' ? '新增分类' : `编辑分类：${selectedCategory.name}`}
        description="维护分类层级、排序、启停状态和面向 AI 检索的语义说明。"
        onClose={() => setLayer('')}
        footer={
          <>
            <button className="button button--ghost" type="button" onClick={() => setLayer('')}>
              取消
            </button>
            <button className="button button--primary" type="button" onClick={() => setLayer('')}>
              保存分类
            </button>
          </>
        }
      >
        <div className="form-grid">
          <label className="field">
            <span>分类名称</span>
            <input type="text" defaultValue={layer === 'create' ? '请输入分类名' : selectedCategory.name} />
          </label>
          <label className="field">
            <span>转化目标</span>
            <input type="text" defaultValue={selectedCategory.conversion} />
          </label>
          <label className="field field--full">
            <span>语义说明</span>
            <textarea rows="4" defaultValue="用于帮助 AI 更准确理解图书主题、人群和阅读目标。" />
          </label>
        </div>
      </Drawer>

      <Dialog
        open={layer === 'tags'}
        title={`标签管理：${selectedCategory.name}`}
        description="为当前分类维护标签体系，以支撑搜索、推荐和 AI 语义理解。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            保存标签
          </button>
        }
      >
        <div className="chip-group">
          {['入门', '进阶', '实战', '经典', '路线图', '案例拆解', '体系化学习'].map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
      </Dialog>
    </>
  )
}

export default CategoriesPage
