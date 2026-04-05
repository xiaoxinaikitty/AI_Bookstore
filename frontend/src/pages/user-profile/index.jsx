import { useState } from 'react'
import Dialog from '@/components/ui/Dialog'
import DetailGrid from '@/components/ui/DetailGrid'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import { favoriteBooks, userAddresses, userProfile } from '@/data/user'

function UserProfilePage() {
  const [layer, setLayer] = useState('')

  return (
    <>
      <div className="page-stack">
        <PageHeader
          title="个人中心"
          description="维护你的阅读兴趣、收货信息与 AI 推荐偏好，让书城更理解你的阅读节奏。"
          actions={
            <>
              <button className="button button--ghost" type="button" onClick={() => setLayer('address')}>
                管理地址
              </button>
              <button className="button button--primary" type="button" onClick={() => setLayer('preference')}>
                AI 偏好设置
              </button>
            </>
          }
        />
        <section className="profile-hero">
          <div>
            <span className="chip">{userProfile.level}</span>
            <h2>{userProfile.name}</h2>
            <p>{userProfile.interests}</p>
          </div>
          <div className="profile-hero__meta">
            <article>
              <span>AI 偏好</span>
              <strong>{userProfile.aiPreference}</strong>
            </article>
            <article>
              <span>地址数量</span>
              <strong>{userProfile.addresses} 个</strong>
            </article>
            <article>
              <span>收藏图书</span>
              <strong>{userProfile.favorites} 本</strong>
            </article>
          </div>
        </section>

        <SectionCard title="用户档案">
          <DetailGrid
            items={[
              { label: '用户名称', value: userProfile.name },
              { label: '会员等级', value: userProfile.level },
              { label: '兴趣偏好', value: userProfile.interests },
              { label: 'AI 偏好', value: userProfile.aiPreference },
              { label: '收货地址', value: `${userProfile.addresses} 个` },
              { label: '收藏图书', value: `${userProfile.favorites} 本` },
            ]}
          />
        </SectionCard>

        <div className="content-grid">
          <SectionCard title="常用地址">
            <div className="address-list">
              {userAddresses.map((address) => (
                <article key={address} className="plain-list-card">
                  <div>
                    <strong>收货地址</strong>
                    <p>{address}</p>
                  </div>
                </article>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="近期收藏">
            <div className="address-list">
              {favoriteBooks.map((book) => (
                <article key={book.id} className="plain-list-card">
                  <div>
                    <strong>{book.name}</strong>
                    <p>{book.note}</p>
                  </div>
                </article>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      <Dialog
        open={layer === 'address'}
        title="地址管理"
        description="后续将支持新增、编辑和删除用户收货地址。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            完成
          </button>
        }
      >
        <p className="helper-text">当前已展示默认地址数据，后续会与地址表联调。</p>
      </Dialog>

      <Dialog
        open={layer === 'preference'}
        title="AI 偏好设置"
        description="设置你在 AI 荐书中更偏好的推荐风格。"
        onClose={() => setLayer('')}
        footer={
          <button className="button button--primary" type="button" onClick={() => setLayer('')}>
            保存偏好
          </button>
        }
      >
        <label className="field">
          <span>推荐偏好</span>
          <textarea rows="4" defaultValue="优先推荐学习路径清晰、适合进阶成长的技术图书，并给出书籍对比。" />
        </label>
      </Dialog>
    </>
  )
}

export default UserProfilePage
