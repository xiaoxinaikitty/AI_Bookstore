function getTypeClass(value) {
  if (
    ['上架中', '正常', '已完成', '展示中', '正向', '进行中', '已发布', '高转化'].includes(
      value,
    )
  ) {
    return 'success'
  }

  if (
    [
      '库存预警',
      '待处理',
      '待优化',
      '中性',
      '待发货',
      '待支付',
      '推荐升级',
      '口碑稳定',
    ].includes(value)
  ) {
    return 'warning'
  }

  if (['负向', '已取消', '需内容升级'].includes(value)) {
    return 'danger'
  }

  return 'neutral'
}

function StatusBadge({ value }) {
  return <span className={`status-badge is-${getTypeClass(value)}`}>{value}</span>
}

export default StatusBadge
