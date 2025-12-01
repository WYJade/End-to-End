import React from 'react'
import { Badge } from './ui/Badge'

interface StatusBadgeProps {
  status: string
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const getVariant = (status: string) => {
    const statusLower = status.toLowerCase()
    
    if (statusLower.includes('draft') || statusLower.includes('pending')) return 'outline'
    if (statusLower.includes('confirmed') || statusLower.includes('ready') || statusLower.includes('processing')) return 'secondary'
    if (statusLower.includes('shipped') || statusLower.includes('transit')) return 'default'
    if (statusLower.includes('delivered') || statusLower.includes('received') || statusLower.includes('completed')) return 'success'
    if (statusLower.includes('delayed') || statusLower.includes('alert')) return 'warning'
    if (statusLower.includes('cancelled') || statusLower.includes('failed')) return 'destructive'
    
    return 'default'
  }

  return <Badge variant={getVariant(status)}>{status}</Badge>
}





