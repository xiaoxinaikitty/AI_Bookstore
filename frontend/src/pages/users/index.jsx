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
import { usersList } from '@/data/admin'

function UsersPage() {
  const [keyword, setKeyword] = useState('')
  const [level, setLevel] = useState('')
  const [rows, setRows] = useState(usersList)
  const [selectedUser, setSelectedUser] = useState(usersList[0])
  const [layer, setLayer] = useState('')

  const queryUsers = () => {
    const nextRows = usersList.filter((user) => {
      const matchKeyword =
        !keyword || user.name.includes(keyword) || user.account.includes(keyword)
      const matchLevel = !level || user.level.includes(level)

      return matchKeyword && matchLevel
    })

    setRows(nextRows)
  }

  const columns = [
    { key: 'name', title: '用户名称' },
    { key: 'account', title: '账号' },
    { key: 'level', title: '用户等级' },
    { key: 'orders', title: '订单数' },
    { key: 'favorites', title: '收藏数' },
    { key: 'spend', title: '累计消费' },
    { key: 'status', title: '状态', type: 'status' },
    {
      key: 'actions',
      title: '操作',
      render: (row) => (
        <ActionButtons
          actions={[
            {
              label: '画像',
              onClick: () => {
                setSelectedUser(row)
                setLayer('profile')
              },
            },
            {
              label: '订单',
              onClick: () => {
                setSelectedUser(row)
                setLayer('orders')
              },
            },
            {
              label: row.status === '正常' ? '禁用' : '恢复',
              onClick: () => {
                setSelectedUser(row)
                setLayer('status')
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
          title="用户管理"
          description="洞察用户活跃度、偏好与价值分层，并支持触达与状态管理。"
        />

        <MetricBar
          items={[
            { label: '注册用户', value: '18,426' },
            { label: '高活跃用户', value: '2,164' },
            { label: '沉睡待召回', value: '613' },
            { label: '高价值用户', value: '428' },
          ]}
        />

        <SectionCard title="用户筛选">
          <FilterBar
            filters={[
              {
                label: '关键词',
                placeholder: '昵称 / 账号 / 手机号',
                value: keyword,
                onChange: setKeyword,
              },
              {
                label: '分层',
                type: 'select',
                value: level,
                onChange: setLevel,
                options: [
                  { label: '全部分层', value: '' },
                  { label: '高活跃', value: '高活跃' },
                  { label: '高价值', value: '高价值' },
                  { label: '沉睡召回', value: '沉睡召回' },
                ],
              },
            ]}
            actions={
              <button className="button button--primary" type="button" onClick={queryUsers}>
                查询用户
              </button>
            }
          />
        </SectionCard>

        <div className="result-banner">
          <div>
            <strong>用户筛选结果</strong>
            <p>当前匹配 {rows.length} 位用户，可继续查看画像、订单和状态管理详情。</p>
          </div>
        </div>

        <div className="content-grid">
          <SectionCard title="用户列表">
            <DataTable columns={columns} rows={rows} />
          </SectionCard>

          <SectionCard title="用户画像样本">
            <div className="profile-card">
              <h3>{selectedUser.name}</h3>
              <p>偏好：{selectedUser.preference}</p>
              <ul className="profile-card__list">
                <li>近 30 天访问 21 次</li>
                <li>AI 问书 12 次，偏好“学习路径推荐”</li>
                <li>收藏转化率 44%，对专题内容敏感</li>
              </ul>
              <div className="stack-actions">
                <button
                  className="button button--ghost"
                  type="button"
                  onClick={() => setLayer('orders')}
                >
                  查看订单
                </button>
                <button
                  className="button button--primary"
                  type="button"
                  onClick={() => setLayer('profile')}
                >
                  查看完整画像
                </button>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>

      <Drawer
        open={layer === 'profile'}
        title={`用户画像：${selectedUser.name}`}
        description="查看用户偏好、价值层级、订单表现与 AI 使用习惯。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            关闭画像
          </button>
        }
      >
        <DetailGrid
          items={[
            { label: '账号', value: selectedUser.account },
            { label: '用户等级', value: selectedUser.level },
            { label: '累计订单', value: `${selectedUser.orders} 单` },
            { label: '累计收藏', value: `${selectedUser.favorites} 本` },
            { label: '累计消费', value: `￥${selectedUser.spend}` },
            { label: '阅读偏好', value: selectedUser.preference },
            { label: '当前状态', value: selectedUser.status },
            { label: 'AI 行为', value: '偏好学习路径推荐、书籍对比和成长主题问答。' },
          ]}
        />
      </Drawer>

      <Dialog
        open={layer === 'orders'}
        title={`关联订单：${selectedUser.name}`}
        description="查看当前用户近期待处理订单和购买偏好。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            知晓
          </button>
        }
      >
        <div className="insight-list">
          <article className="insight-item">
            <div>
              <strong>最近订单</strong>
              <p>最近 7 天共下单 3 次，偏好购买技术成长与方法论类图书。</p>
            </div>
          </article>
          <article className="insight-item">
            <div>
              <strong>转化特征</strong>
              <p>收藏后 3 天内下单概率较高，适合使用专题内容进行二次触达。</p>
            </div>
          </article>
        </div>
      </Dialog>

      <Dialog
        open={layer === 'status'}
        title={`${selectedUser.status === '正常' ? '禁用' : '恢复'}用户`}
        description={`确认对用户 ${selectedUser.name} 执行状态变更操作。`}
        onClose={() => setLayer('')}
        footer={
          <>
            <button className="button button--ghost" type="button" onClick={() => setLayer('')}>
              取消
            </button>
            <button className="button button--primary" type="button" onClick={() => setLayer('')}>
              确认变更
            </button>
          </>
        }
      >
        <p className="helper-text">后续接入后端后，这里将同步处理登录权限、下单权限与运营黑名单策略。</p>
      </Dialog>
    </>
  )
}

export default UsersPage
