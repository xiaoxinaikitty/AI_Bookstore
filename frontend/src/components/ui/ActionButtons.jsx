function ActionButtons({ actions }) {
  return (
    <div className="table-actions">
      {actions.map((action) => (
        <button
          key={action.label}
          className={`button ${action.primary ? 'button--primary' : 'button--inline'}`}
          type="button"
          onClick={action.onClick}
        >
          {action.label}
        </button>
      ))}
    </div>
  )
}

export default ActionButtons
