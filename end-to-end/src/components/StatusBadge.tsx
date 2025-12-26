interface StatusBadgeProps {
  status: string
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusConfig = (status: string) => {
    const statusLower = status.toLowerCase()
    
    if (statusLower.includes('delivered') || statusLower.includes('completed') || statusLower.includes('picked_up')) {
      return {
        className: 'status-badge status-badge-success',
        label: status === 'picked_up' ? '已揽收' : status === 'delivered' ? '已送达' : '已完成'
      }
    }
    
    if (statusLower.includes('in_transit') || statusLower.includes('processing') || statusLower.includes('shipped')) {
      return {
        className: 'status-badge status-badge-info',
        label: status === 'in_transit' ? '运输中' : status === 'processing' ? '处理中' : '已发货'
      }
    }
    
    if (statusLower.includes('out_for_delivery') || statusLower.includes('ready')) {
      return {
        className: 'status-badge status-badge-warning',
        label: status === 'out_for_delivery' ? '派送中' : '准备就绪'
      }
    }
    
    if (statusLower.includes('exception') || statusLower.includes('failed') || statusLower.includes('cancelled')) {
      return {
        className: 'status-badge status-badge-danger',
        label: status === 'exception' ? '异常' : status === 'failed' ? '失败' : '已取消'
      }
    }
    
    if (statusLower.includes('pending') || statusLower.includes('draft')) {
      return {
        className: 'status-badge status-badge-info',
        label: status === 'pending' ? '待处理' : '草稿'
      }
    }
    
    return {
      className: 'status-badge status-badge-info',
      label: status
    }
  }

  const config = getStatusConfig(status)
  
  return (
    <span className={config.className}>
      {config.label}
    </span>
  )
}





