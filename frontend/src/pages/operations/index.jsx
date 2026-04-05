import { useState } from 'react'
import ActionButtons from '@/components/ui/ActionButtons'
import DataTable from '@/components/ui/DataTable'
import DetailGrid from '@/components/ui/DetailGrid'
import Dialog from '@/components/ui/Dialog'
import Drawer from '@/components/ui/Drawer'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import { operationBanners, operationNotices } from '@/data/admin'

function OperationsPage() {
  const [selectedBanner, setSelectedBanner] = useState(operationBanners[0])
  const [selectedNotice, setSelectedNotice] = useState(operationNotices[0])
  const [layer, setLayer] = useState('')

  const bannerColumns = [
    { key: 'title', title: '专题/轮播标题' },
    { key: 'slot', title: '投放位置' },
    { key: 'period', title: '生效时间' },
    { key: 'clickRate', title: '点击率' },
    { key: 'status', title: '状态', type: 'status' },
    {
      key: 'actions',
      title: '操作',
      render: (row) => (
        <ActionButtons
          actions={[
            {
              label: '预览',
              onClick: () => {
                setSelectedBanner(row)
                setLayer('preview')
              },
            },
            {
              label: '编辑',
              onClick: () => {
                setSelectedBanner(row)
                setLayer('topic')
              },
            },
          ]}
        />
      ),
    },
  ]

  const noticeColumns = [
    { key: 'title', title: '公告标题' },
    { key: 'audience', title: '可见范围' },
    { key: 'updatedAt', title: '更新时间' },
    { key: 'status', title: '状态', type: 'status' },
    {
      key: 'actions',
      title: '操作',
      render: (row) => (
        <ActionButtons
          actions={[
            {
              label: '编辑',
              onClick: () => {
                setSelectedNotice(row)
                setLayer('notice')
              },
            },
            {
              label: row.status === '已发布' ? '撤回' : '发布',
              onClick: () => {
                setSelectedNotice(row)
                setLayer('notice')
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
          title="运营内容"
          description="维护轮播图、专题、推荐位和公告，支撑首页与内容运营展示。"
          actions={
            <>
              <button
                className="button button--ghost"
                type="button"
                onClick={() => setLayer('preview')}
              >
                预览首页
              </button>
              <button
                className="button button--primary"
                type="button"
                onClick={() => setLayer('topic')}
              >
                新建专题
              </button>
            </>
          }
        />

        <SectionCard title="轮播与专题">
          <DataTable columns={bannerColumns} rows={operationBanners} />
        </SectionCard>

        <div className="content-grid">
          <SectionCard title="公告中心">
            <DataTable columns={noticeColumns} rows={operationNotices} />
          </SectionCard>

          <SectionCard title="推荐位草稿">
            <div className="insight-list">
              <article className="insight-item">
                <div>
                  <strong>首页 AI 推荐区</strong>
                  <p>建议突出“零基础到进阶”的学习路径式书单展示。</p>
                </div>
              </article>
              <article className="insight-item">
                <div>
                  <strong>分类页专题区</strong>
                  <p>程序员成长、产品经理思维、经典文学重读三条专题转化较优。</p>
                </div>
              </article>
            </div>
          </SectionCard>
        </div>
      </div>

      <Drawer
        open={layer === 'topic'}
        title="专题编辑器"
        description="创建或编辑首页专题、推荐位和轮播内容。"
        onClose={() => setLayer('')}
        footer={
          <>
            <button className="button button--ghost" type="button" onClick={() => setLayer('')}>
              取消
            </button>
            <button className="button button--primary" type="button" onClick={() => setLayer('')}>
              保存专题
            </button>
          </>
        }
      >
        <div className="form-grid">
          <label className="field">
            <span>专题标题</span>
            <input type="text" defaultValue={selectedBanner.title} />
          </label>
          <label className="field">
            <span>投放位置</span>
            <input type="text" defaultValue={selectedBanner.slot} />
          </label>
          <label className="field field--full">
            <span>专题文案</span>
            <textarea rows="4" defaultValue="围绕用户成长路径推荐核心图书与 AI 选书服务入口。" />
          </label>
        </div>
      </Drawer>

      <Dialog
        open={layer === 'preview'}
        title="首页运营预览"
        description="预览当前首页首屏专题、公告和 AI 推荐位布局。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            关闭预览
          </button>
        }
      >
        <DetailGrid
          items={[
            { label: '当前首屏专题', value: selectedBanner.title },
            { label: '投放位置', value: selectedBanner.slot },
            { label: '预计点击率', value: selectedBanner.clickRate },
            { label: '公告状态', value: selectedNotice.title },
          ]}
        />
      </Dialog>

      <Dialog
        open={layer === 'notice'}
        title={`公告编辑：${selectedNotice.title}`}
        description="编辑公告内容并执行发布或撤回。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            保存公告
          </button>
        }
      >
        <label className="field">
          <span>公告正文</span>
          <textarea rows="4" defaultValue="当前公告用于说明模拟支付、AI 问书维护或专题活动上线安排。" />
        </label>
      </Dialog>
    </>
  )
}

export default OperationsPage
