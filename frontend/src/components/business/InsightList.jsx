function InsightList({ items }) {
  return (
    <div className="insight-list">
      {items.map((item) => (
        <article key={item.title} className="insight-item">
          <div>
            <strong>{item.title}</strong>
            <p>{item.content}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

export default InsightList
