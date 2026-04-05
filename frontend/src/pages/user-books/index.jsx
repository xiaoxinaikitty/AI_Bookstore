import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UserBookCard from '@/components/business/UserBookCard'
import Dialog from '@/components/ui/Dialog'
import FilterBar from '@/components/ui/FilterBar'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import useUserMall from '@/hooks/useUserMall'

function UserBooksPage() {
  const navigate = useNavigate()
  const { books, addFavorite } = useUserMall()
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('')
  const [selectedBook, setSelectedBook] = useState(null)

  const rows = useMemo(
    () =>
      books.filter((book) => {
        const matchKeyword =
          !keyword || book.name.includes(keyword) || book.author.includes(keyword)
        const matchCategory = !category || book.category.includes(category)

        return matchKeyword && matchCategory
      }),
    [books, category, keyword],
  )

  return (
    <>
      <div className="page-stack">
        <PageHeader
          title="图书广场"
          description="按主题、价格和推荐理由浏览图书，作为用户端独立页面存在。"
        />

        <SectionCard title="筛选图书">
          <FilterBar
            filters={[
              {
                label: '关键词',
                placeholder: '搜索书名或作者',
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
                  { label: '社科', value: '社科' },
                ],
              },
            ]}
            actions={
              <button
                className="button button--ghost"
                type="button"
                onClick={() => {
                  setKeyword('')
                  setCategory('')
                }}
              >
                重置筛选
              </button>
            }
          />
        </SectionCard>

        {rows.length ? (
          <div className="book-masonry">
            {rows.map((book) => (
              <UserBookCard
                key={book.id}
                book={book}
                onView={() => navigate(`/user/books/${book.id}`)}
                onSecondary={() => {
                  addFavorite(book.id)
                  setSelectedBook(book)
                }}
                secondaryLabel="加入收藏"
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <strong>没有找到匹配的图书</strong>
            <p>尝试更换关键词或重置分类筛选，查看全部推荐书单。</p>
          </div>
        )}
      </div>

      <Dialog
        open={Boolean(selectedBook)}
        title={selectedBook ? `收藏图书：${selectedBook.name}` : '收藏图书'}
        description="当前为用户端本地状态流程，收藏后会立刻进入收藏夹。"
        onClose={() => setSelectedBook(null)}
        footer={
          <button className="button button--primary" type="button" onClick={() => navigate('/user/favorites')}>
            查看收藏夹
          </button>
        }
      >
        <p className="helper-text">后续接入接口后，这里会写入用户收藏表并参与个性化推荐。</p>
      </Dialog>
    </>
  )
}

export default UserBooksPage
