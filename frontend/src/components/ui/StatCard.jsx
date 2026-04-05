function StatCard({ label, value, delta, helper, trend = 'up' }) {
  return (
    <article className="stat-card">
      <span className="stat-card__label">{label}</span>
      <strong className="stat-card__value">{value}</strong>
      <div className="stat-card__footer">
        <span className={`stat-card__delta is-${trend}`}>{delta}</span>
        <span>{helper}</span>
      </div>
    </article>
  )
}

export default StatCard
