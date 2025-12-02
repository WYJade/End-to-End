import { useState, useMemo } from 'react'
import { X, Package, Search, ArrowRight, MapPin, Calendar, CheckCircle2, AlertCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { mockInboundPlans } from '@/data/mockWarehouse'
import type { InboundPlan, InboundStatus } from '@/types/warehouse'
import { formatDate } from '@/lib/utils'

interface InboundPanelSummaryProps {
  onClose?: () => void
  onInboundSelect?: (inboundId: string | null) => void
}

export function InboundPanelSummary({ onClose, onInboundSelect }: InboundPanelSummaryProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<InboundStatus | 'all'>('all')
  const [warehouseFilter, setWarehouseFilter] = useState<string>('all')

  const filteredPlans = useMemo(() => {
    let filtered = mockInboundPlans

    // 搜索过滤
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(plan =>
        plan.planNumber.toLowerCase().includes(query) ||
        plan.poNumber.toLowerCase().includes(query) ||
        plan.warehouseName.toLowerCase().includes(query) ||
        plan.supplierName.toLowerCase().includes(query)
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
    const total = mockInboundPlans.length
    const totalValue = mockInboundPlans.reduce((sum, plan) => {
      return sum + plan.items.reduce((itemSum, item) => itemSum + (item.plannedQuantity * item.unitPrice), 0)
    }, 0)
    const totalQuantity = mockInboundPlans.reduce((sum, plan) => sum + plan.totalQuantity, 0)
    const receivedQuantity = mockInboundPlans.reduce((sum, plan) => sum + plan.receivedQuantity, 0)
    const completedCount = mockInboundPlans.filter(p => p.status === 'Completed').length
    const inTransitCount = mockInboundPlans.filter(p => p.status === 'In Transit').length

    return {
      total,
      totalValue,
      totalQuantity,
      receivedQuantity,
      completedCount,
      inTransitCount
    }
  }, [])

  const warehouses = useMemo(() => {
    const unique = new Set(mockInboundPlans.map(p => p.warehouseId))
    return Array.from(unique).map(id => {
      const plan = mockInboundPlans.find(p => p.warehouseId === id)
      return { id, name: plan?.warehouseName || id }
    })
  }, [])

  const handleInboundClick = (plan: InboundPlan) => {
    if (onInboundSelect) {
      onInboundSelect(plan.id)
    }
  }

  return (
    <Card className="w-96 shadow-2xl border-2 border-orange-200 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col">
      <CardContent className="p-4 flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-orange-600" />
            <div>
              <h3 className="text-lg font-bold text-gray-900">Inbound Summary</h3>
              <p className="text-xs text-gray-500">Warehouse Inbound Plans</p>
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
          <div className="p-3 bg-orange-50 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Total Plans</div>
            <div className="text-2xl font-bold text-orange-600">{stats.total}</div>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Total Value</div>
            <div className="text-lg font-bold text-blue-600">${(stats.totalValue / 1000).toFixed(1)}K</div>
          </div>
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Total Quantity</div>
            <div className="text-xl font-bold text-green-600">{stats.totalQuantity.toLocaleString()}</div>
          </div>
          <div className="p-3 bg-purple-50 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">Received</div>
            <div className="text-xl font-bold text-purple-600">{stats.receivedQuantity.toLocaleString()}</div>
          </div>
        </div>

        {/* Status Breakdown */}
        <div className="mb-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Completed:</span>
            <span className="font-semibold text-green-600">{stats.completedCount}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">In Transit:</span>
            <span className="font-semibold text-blue-600">{stats.inTransitCount}</span>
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
              className="w-full pl-8 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as InboundStatus | 'all')}
              className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="Planned">Planned</option>
              <option value="In Transit">In Transit</option>
              <option value="Arrived">Arrived</option>
              <option value="Receiving">Receiving</option>
              <option value="QC">QC</option>
              <option value="Putaway">Putaway</option>
              <option value="Completed">Completed</option>
              <option value="Exception">Exception</option>
            </select>
            <select
              value={warehouseFilter}
              onChange={(e) => setWarehouseFilter(e.target.value)}
              className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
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
              <Package className="w-12 h-12 mx-auto mb-2 text-gray-400" />
              <p className="text-sm">No inbound plans found</p>
            </div>
          ) : (
            filteredPlans.map(plan => (
              <div
                key={plan.id}
                onClick={() => handleInboundClick(plan)}
                className="p-3 bg-gray-50 hover:bg-orange-50 rounded-lg cursor-pointer transition-colors border border-gray-200 hover:border-orange-300"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-gray-900">{plan.planNumber}</span>
                      <StatusBadge status={plan.status} />
                    </div>
                    <div className="text-xs text-gray-600 space-y-0.5">
                      <div>PO: {plan.poNumber}</div>
                      <div>Warehouse: {plan.warehouseName}</div>
                      <div>Supplier: {plan.supplierName}</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200">
                  <div className="text-xs text-gray-600">
                    <span className="font-medium">ETA:</span> {formatDate(plan.plannedArrivalDate)}
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-gray-600">Progress:</span>
                    <span className="font-semibold text-orange-600">
                      {plan.totalQuantity > 0 
                        ? Math.round((plan.putawayQuantity / plan.totalQuantity) * 100)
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
            href="/warehouse/inbound"
            className="block w-full text-center px-3 py-2 bg-orange-600 text-white text-sm font-medium rounded-lg hover:bg-orange-700 transition-colors"
          >
            View All Inbound Plans
          </a>
        </div>
      </CardContent>
    </Card>
  )
}

