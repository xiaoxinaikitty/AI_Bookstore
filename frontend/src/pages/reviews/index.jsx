import { useState } from 'react'
import ActionButtons from '@/components/ui/ActionButtons'
import DataTable from '@/components/ui/DataTable'
import Dialog from '@/components/ui/Dialog'
import Drawer from '@/components/ui/Drawer'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import { reviewsList } from '@/data/admin'

function ReviewsPage() {
  const [selectedReview, setSelectedReview] = useState(reviewsList[0])
  const [layer, setLayer] = useState('')

  const columns = [
    { key: 'book', title: '图书' },
    { key: 'user', title: '用户' },
    { key: 'score', title: '评分' },
    { key: 'sentiment', title: '情感', type: 'status' },
    { key: 'keywords', title: '关键词' },
    { key: 'content', title: '评论内容' },
    {
      key: 'actions',
      title: '操作',
      render: (row) => (
        <ActionButtons
          actions={[
            {
              label: '分析',
              onClick: () => {
                setSelectedReview(row)
                setLayer('analysis')
              },
            },
            {
              label: '处理',
              onClick: () => {
                setSelectedReview(row)
                setLayer('handle')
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
          title="评论分析"
          description="聚合评分、情感分析与关键词总结，用于识别图书口碑和产品问题。"
          actions={
            <button
              className="button button--primary"
              type="button"
              onClick={() => setLayer('reanalyze')}
            >
              AI 重新分析
            </button>
          }
        />

        <div className="content-grid">
          <SectionCard title="情感概况">
            <div className="sentiment-grid">
              <article className="sentiment-card">
                <strong>72%</strong>
                <span>正向评价</span>
              </article>
              <article className="sentiment-card">
                <strong>18%</strong>
                <span>中性评价</span>
              </article>
              <article className="sentiment-card">
                <strong>10%</strong>
                <span>负向评价</span>
              </article>
            </div>
          </SectionCard>

          <SectionCard title="高频问题">
            <div className="chip-group">
              {['版本较旧', '案例偏少', '翻译一般', '包装满意', '排版清晰'].map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
          </SectionCard>
        </div>

        <SectionCard title="评论明细">
          <DataTable columns={columns} rows={reviewsList} />
        </SectionCard>
      </div>

      <Dialog
        open={layer === 'reanalyze'}
        title="AI 重新分析评论"
        description="重新执行情感分析、关键词提取与典型意见总结。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            开始分析
          </button>
        }
      >
        <p className="helper-text">后端接入后，这里将触发评论分析工作流并刷新统计卡片与评论明细。</p>
      </Dialog>

      <Drawer
        open={layer === 'analysis'}
        title={`评论分析详情：${selectedReview.book}`}
        description="查看单条评论的情感结论、关键词和运营处理建议。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            关闭
          </button>
        }
      >
        <div className="detail-grid">
          <div className="detail-grid__item">
            <span>图书</span>
            <strong>{selectedReview.book}</strong>
          </div>
          <div className="detail-grid__item">
            <span>用户</span>
            <strong>{selectedReview.user}</strong>
          </div>
          <div className="detail-grid__item">
            <span>情感判断</span>
            <strong>{selectedReview.sentiment}</strong>
          </div>
          <div className="detail-grid__item">
            <span>关键词</span>
            <strong>{selectedReview.keywords}</strong>
          </div>
        </div>
        <p className="helper-text">系统建议：对于“版本较旧”类问题，应同步排查图书版本说明和推荐专题文案。</p>
      </Drawer>

      <Dialog
        open={layer === 'handle'}
        title={`处理评论：${selectedReview.user}`}
        description="可执行隐藏、标记或加入专项问题跟进。"
        onClose={() => setLayer('')}
        footer={
          <>
            <button className="button button--ghost" type="button" onClick={() => setLayer('')}>
              关闭
            </button>
            <button className="button button--primary" type="button" onClick={() => setLayer('')}>
              确认处理
            </button>
          </>
        }
      >
        <label className="field">
          <span>处理备注</span>
          <textarea rows="4" defaultValue="纳入“版本较旧”专项问题跟进，并同步运营和商品团队。" />
        </label>
      </Dialog>
    </>
  )
}

export default ReviewsPage
