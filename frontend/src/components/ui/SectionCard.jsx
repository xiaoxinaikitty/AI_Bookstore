function SectionCard({ title, extra, children, className = '' }) {
  return (
    <section className={`section-card ${className}`.trim()}>
      <header className="section-card__header">
        <h3>{title}</h3>
        {extra ? <div>{extra}</div> : null}
      </header>
      <div className="section-card__body">{children}</div>
    </section>
  )
}

export default SectionCard
