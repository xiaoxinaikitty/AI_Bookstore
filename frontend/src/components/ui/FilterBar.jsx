function FilterBar({ filters, actions }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__controls">
        {filters.map((filter) => (
          <label key={filter.label} className="field">
            <span>{filter.label}</span>
            {filter.type === 'select' ? (
              <select
                value={filter.value ?? filter.defaultValue ?? ''}
                onChange={(event) => filter.onChange?.(event.target.value)}
              >
                {filter.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                placeholder={filter.placeholder}
                value={filter.value ?? ''}
                onChange={(event) => filter.onChange?.(event.target.value)}
              />
            )}
          </label>
        ))}
      </div>
      <div className="filter-bar__actions">{actions}</div>
    </div>
  )
}

export default FilterBar
