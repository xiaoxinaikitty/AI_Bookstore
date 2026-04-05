import StatusBadge from '@/components/ui/StatusBadge'
import EmptyState from '@/components/ui/EmptyState'

function DataTable({ columns, rows }) {
  if (!rows.length) {
    return (
      <EmptyState
        title="暂无匹配数据"
        description="请调整筛选条件，或通过新增、导入等操作补充当前模块数据。"
      />
    )
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={row.id ?? row.orderNo ?? row.name ?? row.title ?? rowIndex}>
              {columns.map((column) => {
                const value = row[column.key]

                if (column.type === 'status') {
                  return (
                    <td key={column.key}>
                      <StatusBadge value={value} />
                    </td>
                  )
                }

                if (column.render) {
                  return <td key={column.key}>{column.render(row)}</td>
                }

                return <td key={column.key}>{value}</td>
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable
