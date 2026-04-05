function UserBookCard({
  book,
  onView,
  onSecondary,
  secondaryLabel,
  badge,
}) {
  return (
    <article className="book-card">
      <div className={`book-card__media ${book.mediaClass ?? ''}`.trim()}>
        {book.imageUrl ? (
          <img src={book.imageUrl} alt={book.imageAlt} loading="lazy" />
        ) : (
          <div className="book-card__fallback">
            <span>{book.name}</span>
          </div>
        )}
      </div>

      <div className="book-card__body">
        <div className="book-card__meta">
          <span className="chip">{badge ?? book.tag}</span>
          <span className="muted">{book.category}</span>
        </div>
        <h3>{book.name}</h3>
        <p className="book-card__author">{book.author}</p>
        <p className="book-card__reason">{book.reason}</p>
        <div className="book-card__footer">
          <div>
            <strong>￥{book.price}</strong>
            <span className="muted">评分 {book.rating ?? '--'}</span>
          </div>
          <div className="stack-actions">
            <button className="button button--inline" type="button" onClick={onView}>
              查看详情
            </button>
            {secondaryLabel ? (
              <button className="button button--inline" type="button" onClick={onSecondary}>
                {secondaryLabel}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}

export default UserBookCard
