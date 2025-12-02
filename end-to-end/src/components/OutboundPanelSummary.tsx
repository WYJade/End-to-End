import { useState, useMemo } from 'react'
import { X, Truck, Search, ArrowRight, MapPin, Calendar, CheckCircle2, Package } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { mockOutboundPlans } from '@/data/mockWarehouse'
import type { OutboundPlan, OutboundStatus } from '@/types/warehouse'
import { formatDate } from '@/lib/utils'

interface OutboundPanelSummaryProps {
  onClose?: () => void
  onOutboundSelect?: (outboundId: string | null) => void
}

export function OutboundPanelSummary({ onClose, onOutboundSelect }: OutboundPanelSummaryProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<OutboundStatus | 'all'>('all')
  const [warehouseFilter, setWarehouseFilter] = useState<string>('all')

  const filteredPlans = useMemo(() => {
    let filtered = mockOutboundPlans

    // 搜索过滤
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(plan =>
        plan.planNumber.toLowerCase().includes(query) ||
        plan.warehouseName.toLowerCase().includes(query) ||
        plan.salesOrderIds.some(id => id.toLowerCase().includes(query))
      )
    }

    // 状态过滤
    if (statusFilter !== 'all') {
      filtered = filtered.filter(plan => plan.status === statusFilter)
    }

    // 仓库过滤
    if (warehouseFilter !== 'all') {
      filtered = filtered.filter(plan => plan.warehouseId === warehouseFilter)
    }

    return filtered
  }, [searchQuery, statusFilter, warehouseFilter])

  const stats = useMemo(() => {
    const total = mockOutboundPlans.length
    const totalQuantity = mockOutboundPlans.reduce((sum, plan) => sum + plan.totalQuantity, 0)
    const pickedQuantity = mockOutboundPlans.reduce((sum, plan) => sum + plan.pickedQuantity, 0)
    const packedQuantity = mockOutboundPlans.reduce((sum, plan) => sum + plan.packedQuantity, 0)
    const shippedQuantity = mockOutboundPlans.reduce((sum, plan) => sum + plan.shippedQuantity, 0)
    const readyCount = mockOutboundPlans.filter(p => p.status === 'Ready').length
    const pickingCount = mockOutboundPlans.filter(p => p.status === 'Picking').length
    const shippedCount = mockOutboundPlans.filter(p => p.status === 'Shipped').length

    return {
      total,
      totalQuantity,
      pickedQuantity,
      packedQuantity,
      shippedQuantity,
      readyCount,
      pickingCount,
      shippedCount
    }
  }, [])

  const warehouses = useMemo(() => {
    const unique = new Set(mockOutboundPlans.map(p => p.warehouseId))
    return Array.from(unique).map(id => {
      const plan = mockOutboundPlans.find(p => p.warehouseId === id)
      return { id, name: plan?.warehouseName || id }
    })
  }, [])

  const handleOutboundClick = (plan: OutboundPlan) => {
    if (onOutboundSelect) {
      onOutboundSelect(plan.id)
    }
  }

  return (
    <Card className="w-96 shadow-2xl border-2 border-green-200 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col">
      <CardContent className="p-4 flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-green-600" />
            <div>
              <h3 className="text-lg font-bold text-gray-900">Outbound Summary</h3>
              <p className="text-xs text-gray-500">Warehouse Outbound Plans</p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Total Plans</div>
            <div className="text-2xl font-bold text-green-600">{stats.total}</div>
          </div>
          <div className="p-3 bg-yellow-50 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Picking</div>
            <div className="text-xl font-bold text-yellow-600">{stats.pickingCount}</div>
          </div>
          <div className="p-3 bg-purple-50 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Ready</div>
            <div className="text-xl font-bold text-purple-600">{stats.readyCount}</div>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Shipped</div>
            <div className="text-xl font-bold text-blue-600">{stats.shippedCount}</div>
          </div>
        </div>

        {/* Progress Breakdown */}
        <div className="mb-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Total Quantity:</span>
            <span className="font-semibold text-gray-900">{stats.totalQuantity.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Picked:</span>
            <span className="font-semibold text-yellow-600">{stats.pickedQuantity.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Packed:</span>
            <span className="font-semibold text-purple-600">{stats.packedQuantity.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Shipped:</span>
            <span className="font-semibold text-green-600">{stats.shippedQuantity.toLocaleString()}</span>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-4 space-y-2">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search plans..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as OutboundStatus | 'all')}
              className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="Planned">Planned</option>
              <option value="Allocated">Allocated</option>
              <option value="Picking">Picking</option>
              <option value="Packing">Packing</option>
              <option value="Ready">Ready</option>
              <option value="Shipped">Shipped</option>
              <option value="Exception">Exception</option>
            </select>
            <select
              value={warehouseFilter}
              onChange={(e) => setWarehouseFilter(e.target.value)}
              className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Warehouses</option>
              {warehouses.map(wh => (
                <option key={wh.id} value={wh.id}>{wh.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Plans List */}
        <div className="flex-1 overflow-y-auto space-y-2 min-h-0">
          {filteredPlans.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Truck className="w-12 h-12 mx-auto mb-2 text-gray-400" />
              <p className="text-sm">No outbound plans found</p>
            </div>
          ) : (
            filteredPlans.map(plan => (
              <div
                key={plan.id}
                onClick={() => handleOutboundClick(plan)}
                className="p-3 bg-gray-50 hover:bg-green-50 rounded-lg cursor-pointer transition-colors border border-gray-200 hover:border-green-300"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-gray-900">{plan.planNumber}</span>
                      <StatusBadge status={plan.status} />
                    </div>
                    <div className="text-xs text-gray-600 space-y-0.5">
                      <div>Warehouse: {plan.warehouseName}</div>
                      <div>Sales Orders: {plan.salesOrderCount} ({plan.salesOrderIds.slice(0, 2).join(', ')}{plan.salesOrderIds.length > 2 ? '...' : ''})</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200">
                  <div className="text-xs text-gray-600">
                    <span className="font-medium">Ship Date:</span> {formatDate(plan.plannedShipDate)}
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-gray-600">Progress:</span>
                    <span className="font-semibold text-green-600">
                      {plan.totalQuantity > 0 
                        ? Math.round((plan.shippedQuantity / plan.totalQuantity) * 100)
                        : 0}%
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-gray-200">
          <a
            href="/warehouse/outbound"
            className="block w-full text-center px-3 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
          >
            View All Outbound Plans
          </a>
        </div>
      </CardContent>
    </Card>
  )
}

