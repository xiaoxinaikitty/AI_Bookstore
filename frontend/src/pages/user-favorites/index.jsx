import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import UserBookCard from '@/components/business/UserBookCard'
import PageHeader from '@/components/ui/PageHeader'
import useUserMall from '@/hooks/useUserMall'

function UserFavoritesPage() {
  const navigate = useNavigate()
  const { books, favorites, addToCart, removeFavorite } = useUserMall()

  const favoriteBooks = useMemo(
    () =>
      favorites.map((favorite) => {
        const matchedBook = books.find((book) => book.id === favorite.id)

        return matchedBook
          ? {
              ...matchedBook,
              reason: favorite.note || matchedBook.reason,
            }
          : {
              ...favorite,
              tag: '我的收藏',
              category: '收藏图书',
              rating: '--',
              reason: favorite.note,
              imageUrl: '',
              imageAlt: favorite.name,
            }
      }),
    [books, favorites],
  )

  return (
    <div className="page-stack">
      <PageHeader
        title="收藏夹"
        description="把你暂时不想错过的图书先安静地放在这里，再决定何时继续阅读或下单。"
      />

      <div className="soft-stat-grid">
        <article className="soft-stat-card">
          <span>收藏总数</span>
          <strong>{favorites.length} 本</strong>
        </article>
        <article className="soft-stat-card">
          <span>优先阅读</span>
          <strong>{favorites[0]?.name ?? '暂未设置'}</strong>
        </article>
      </div>

      {favoriteBooks.length ? (
        <div className="book-masonry">
          {favoriteBooks.map((book) => (
            <UserBookCard
              key={book.id}
              book={book}
              onView={() => navigate(`/user/books/${book.id}`)}
              onSecondary={() => addToCart(book.id)}
              secondaryLabel="加入购物车"
              badge="收藏图书"
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <strong>收藏夹还是空的</strong>
          <p>去图书广场挑几本感兴趣的书，再回来慢慢比较。</p>
        </div>
      )}

      {favoriteBooks.length ? (
        <div className="reading-flow">
          {favoriteBooks.map((book) => (
            <button key={book.id} className="reading-flow__item" type="button" onClick={() => removeFavorite(book.id)}>
              <strong>{book.name}</strong>
              <p>{book.reason}</p>
              <span>取消收藏</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default UserFavoritesPage
