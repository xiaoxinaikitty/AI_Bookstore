import { useState } from 'react'
import ActionButtons from '@/components/ui/ActionButtons'
import DataTable from '@/components/ui/DataTable'
import DetailGrid from '@/components/ui/DetailGrid'
import Dialog from '@/components/ui/Dialog'
import Drawer from '@/components/ui/Drawer'
import FilterBar from '@/components/ui/FilterBar'
import MetricBar from '@/components/ui/MetricBar'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import { topBooks } from '@/data/admin'

function BooksPage() {
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')
  const [rows, setRows] = useState(topBooks)
  const [selectedBook, setSelectedBook] = useState(topBooks[0])
  const [layer, setLayer] = useState('')

  const applyFilters = () => {
    const nextRows = topBooks.filter((book) => {
      const matchKeyword =
        !keyword ||
        book.name.includes(keyword) ||
        book.author.includes(keyword) ||
        book.category.includes(keyword)
      const matchCategory = !category || book.category.includes(category)
      const matchStatus = !status || book.status === status

      return matchKeyword && matchCategory && matchStatus
    })

    setRows(nextRows)
  }

  const resetFilters = () => {
    setKeyword('')
    setCategory('')
    setStatus('')
    setRows(topBooks)
  }

  const columns = [
    { key: 'name', title: '书名' },
    { key: 'author', title: '作者' },
    { key: 'category', title: '分类' },
    { key: 'price', title: '价格' },
    { key: 'stock', title: '库存' },
    { key: 'score', title: '评分' },
    { key: 'status', title: '状态', type: 'status' },
    {
      key: 'actions',
      title: '操作',
      render: (row) => (
        <ActionButtons
          actions={[
            {
              label: '详情',
              onClick: () => {
                setSelectedBook(row)
                setLayer('detail')
              },
            },
            {
              label: '编辑',
              onClick: () => {
                setSelectedBook(row)
                setLayer('edit')
              },
            },
            {
              label: 'AI生成',
              onClick: () => {
                setSelectedBook(row)
                setLayer('ai')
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
          title="图书管理"
          description="统一管理图书基础信息、库存、状态、标签与 AI 推荐属性。"
          actions={
            <>
              <button
                className="button button--ghost"
                type="button"
                onClick={() => setLayer('import')}
              >
                批量导入
              </button>
              <button
                className="button button--primary"
                type="button"
                onClick={() => {
                  setSelectedBook(topBooks[0])
                  setLayer('create')
                }}
              >
                新增图书
              </button>
            </>
          }
        />

        <MetricBar
          items={[
            { label: '上架图书', value: '2,486' },
            { label: '库存预警', value: '48' },
            { label: '待审核草稿', value: '12' },
            { label: 'AI 推荐书单', value: '126' },
          ]}
        />

        <SectionCard title="图书检索">
          <FilterBar
            filters={[
              {
                label: '关键词',
                placeholder: '搜索书名 / 作者 / ISBN',
                value: keyword,
                onChange: setKeyword,
              },
              {
                label: '分类',
                type: 'select',
                value: category,
                onChange: setCategory,
                options: [
                  { label: '全部分类', value: '' },
                  { label: '计算机', value: '计算机' },
                  { label: '文学', value: '文学' },
                  { label: '社科', value: '社科' },
                ],
              },
              {
                label: '状态',
                type: 'select',
                value: status,
                onChange: setStatus,
                options: [
                  { label: '全部状态', value: '' },
                  { label: '上架中', value: '上架中' },
                  { label: '库存预警', value: '库存预警' },
                  { label: '待优化', value: '待优化' },
                ],
              },
            ]}
            actions={
              <>
                <button className="button button--ghost" type="button" onClick={resetFilters}>
                  重置
                </button>
                <button className="button button--primary" type="button" onClick={applyFilters}>
                  查询
                </button>
              </>
            }
          />
        </SectionCard>

        <div className="result-banner">
          <div>
            <strong>当前结果集</strong>
            <p>根据关键词、分类和状态进行本地模拟筛选，共匹配 {rows.length} 本图书。</p>
          </div>
        </div>

        <SectionCard title="图书列表" extra={<span className="muted">共 {rows.length} 本</span>}>
          <DataTable columns={columns} rows={rows} />
        </SectionCard>

        <div className="content-grid">
          <SectionCard
            title="图书编辑面板"
            extra={
              <div className="stack-actions">
                <button
                  className="button button--ghost"
                  type="button"
                  onClick={() => setLayer('detail')}
                >
                  查看详情
                </button>
                <button
                  className="button button--primary"
                  type="button"
                  onClick={() => setLayer('edit')}
                >
                  编辑当前图书
                </button>
              </div>
            }
          >
            <div className="form-grid">
              <label className="field">
                <span>书名</span>
                <input type="text" value={selectedBook.name} readOnly />
              </label>
              <label className="field">
                <span>作者</span>
                <input type="text" value={selectedBook.author} readOnly />
              </label>
              <label className="field">
                <span>售价</span>
                <input type="text" value={selectedBook.price} readOnly />
              </label>
              <label className="field">
                <span>库存</span>
                <input type="text" value={selectedBook.stock} readOnly />
              </label>
              <label className="field field--full">
                <span>AI 推荐语</span>
                <textarea
                  rows="4"
                  value={`《${selectedBook.name}》适合关注${selectedBook.category}方向的读者，当前推荐重点为内容实战性与口碑稳定性。`}
                  readOnly
                />
              </label>
            </div>
          </SectionCard>

          <SectionCard title="内容质量建议">
            <div className="insight-list">
              <article className="insight-item">
                <div>
                  <strong>摘要完整度 92%</strong>
                  <p>建议补充“适用人群”和“阅读顺序”字段，以提升 AI 荐书解释性。</p>
                </div>
              </article>
              <article className="insight-item">
                <div>
                  <strong>标签覆盖良好</strong>
                  <p>当前标签命中“前端进阶 / 工程化 / 实战案例”，可再增加“React 19”。</p>
                </div>
              </article>
            </div>
          </SectionCard>
        </div>
      </div>

      <Dialog
        open={layer === 'import'}
        title="批量导入图书"
        description="通过模板文件一次性导入图书基础数据，后续再联调后端上传接口。"
        onClose={() => setLayer('')}
        footer={
          <>
            <button className="button button--ghost" type="button" onClick={() => setLayer('')}>
              关闭
            </button>
            <button className="button button--primary" type="button" onClick={() => setLayer('')}>
              开始导入
            </button>
          </>
        }
      >
        <div className="detail-grid">
          <div className="detail-grid__item">
            <span>模板字段</span>
            <strong>书名、作者、出版社、分类、价格、库存、ISBN、标签</strong>
          </div>
          <div className="detail-grid__item">
            <span>导入策略</span>
            <strong>重复 ISBN 自动提示，异常行单独标记，不直接覆盖在售数据。</strong>
          </div>
        </div>
      </Dialog>

      <Drawer
        open={layer === 'create' || layer === 'edit'}
        title={layer === 'create' ? '新增图书' : `编辑图书：${selectedBook.name}`}
        description="维护图书基础信息、价格库存、内容简介和 AI 推荐字段。"
        onClose={() => setLayer('')}
        footer={
          <>
            <button className="button button--ghost" type="button" onClick={() => setLayer('')}>
              取消
            </button>
            <button className="button button--primary" type="button" onClick={() => setLayer('')}>
              保存图书
            </button>
          </>
        }
      >
        <div className="form-grid">
          <label className="field">
            <span>书名</span>
            <input
              type="text"
              defaultValue={layer === 'create' ? '请输入新书名称' : selectedBook.name}
            />
          </label>
          <label className="field">
            <span>作者</span>
            <input
              type="text"
              defaultValue={layer === 'create' ? '请输入作者名称' : selectedBook.author}
            />
          </label>
          <label className="field">
            <span>分类</span>
            <input
              type="text"
              defaultValue={layer === 'create' ? '计算机 / 前端' : selectedBook.category}
            />
          </label>
          <label className="field">
            <span>售价</span>
            <input type="text" defaultValue={layer === 'create' ? '0.00' : selectedBook.price} />
          </label>
          <label className="field">
            <span>库存</span>
            <input type="text" defaultValue={layer === 'create' ? '0' : selectedBook.stock} />
          </label>
          <label className="field">
            <span>上架状态</span>
            <select defaultValue={layer === 'create' ? '上架中' : selectedBook.status}>
              <option value="上架中">上架中</option>
              <option value="库存预警">库存预警</option>
              <option value="待优化">待优化</option>
            </select>
          </label>
          <label className="field field--full">
            <span>图书简介</span>
            <textarea
              rows="4"
              defaultValue="这里将承接图书详情中的内容摘要、作者介绍和目录概览字段。"
            />
          </label>
        </div>
      </Drawer>

      <Drawer
        open={layer === 'detail'}
        title={`图书详情：${selectedBook.name}`}
        description="查看图书基础信息、经营表现和 AI 关联建议。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            关闭详情
          </button>
        }
      >
        <DetailGrid
          items={[
            { label: '书名', value: selectedBook.name },
            { label: '作者', value: selectedBook.author },
            { label: '分类', value: selectedBook.category },
            { label: '价格', value: `￥${selectedBook.price}` },
            { label: '库存', value: `${selectedBook.stock} 本` },
            { label: '评分', value: `${selectedBook.score} / 5.0` },
            { label: '销量', value: `${selectedBook.sales} 单` },
            { label: '经营状态', value: selectedBook.status },
          ]}
        />
      </Drawer>

      <Dialog
        open={layer === 'ai'}
        title={`AI 内容生成：${selectedBook.name}`}
        description="结合图书信息生成简介、标签建议和推荐语。"
        onClose={() => setLayer('')}
        footer={
          <>
            <button className="button button--ghost" type="button" onClick={() => setLayer('')}>
              关闭
            </button>
            <button className="button button--primary" type="button" onClick={() => setLayer('')}>
              应用结果
            </button>
          </>
        }
      >
        <div className="insight-list">
          <article className="insight-item">
            <div>
              <strong>AI 推荐语</strong>
              <p>
                《{selectedBook.name}》适合作为 {selectedBook.category}
                方向的进阶读物，适合希望快速建立系统知识框架的读者。
              </p>
            </div>
          </article>
          <article className="insight-item">
            <div>
              <strong>标签建议</strong>
              <p>实战案例、进阶学习、知识体系、热门专题、学习路径</p>
            </div>
          </article>
        </div>
      </Dialog>
    </>
  )
}

export default BooksPage
