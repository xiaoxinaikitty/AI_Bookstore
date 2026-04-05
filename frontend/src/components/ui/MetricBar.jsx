function MetricBar({ items }) {
  return (
    <div className="metric-bar">
      {items.map((item) => (
        <div key={item.label} className="metric-bar__item">
          <span>{item.label}</span>
          <strong>{item.value}</strong>
        </div>
      ))}
    </div>
  )
}

export default MetricBar
