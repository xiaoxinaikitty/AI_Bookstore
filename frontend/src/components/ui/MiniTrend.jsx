function MiniTrend({ data }) {
  const max = Math.max(...data.map((item) => item.value))

  return (
    <div className="mini-trend">
      {data.map((item) => (
        <div key={item.label} className="mini-trend__item">
          <span
            className="mini-trend__bar"
            style={{ height: `${(item.value / max) * 100}%` }}
          />
          <small>{item.label}</small>
        </div>
      ))}
    </div>
  )
}

export default MiniTrend
