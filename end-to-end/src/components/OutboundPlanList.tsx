import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { Truck, Search, Package, ArrowRight } from 'lucide-react'
import { mockOutboundPlans } from '@/data/mockWarehouse'
import type { OutboundPlan, OutboundStatus } from '@/types/warehouse'
import { formatDate } from '@/lib/utils'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'

export function OutboundPlanList() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<OutboundStatus | 'all'>('all')
  const [warehouseFilter, setWarehouseFilter] = useState<string>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const availableViews: ViewMode[] = ['list'] // OutboundPlanList 目前只支持 list，map 待实现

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

  const statusCounts = useMemo(() => {
    const counts: Record<OutboundStatus, number> = {
      Planned: 0,
      Allocated: 0,
      Picking: 0,
      Packing: 0,
      Ready: 0,
      Shipped: 0,
      Exception: 0
    }
    mockOutboundPlans.forEach(plan => {
      counts[plan.status] = (counts[plan.status] || 0) + 1
    })
    return counts
  }, [])

  const warehouses = useMemo(() => {
    const unique = new Set(mockOutboundPlans.map(p => p.warehouseId))
    return Array.from(unique).map(id => {
      const plan = mockOutboundPlans.find(p => p.warehouseId === id)
      return { id, name: plan?.warehouseName || id }
    })
  }, [])

  const getStatusColor = (status: OutboundStatus): string => {
    switch (status) {
      case 'Planned': return 'bg-gray-100 text-gray-700'
      case 'Allocated': return 'bg-blue-100 text-blue-700'
      case 'Picking': return 'bg-yellow-100 text-yellow-700'
      case 'Packing': return 'bg-purple-100 text-purple-700'
      case 'Ready': return 'bg-green-100 text-green-700'
      case 'Shipped': return 'bg-green-100 text-green-700'
      case 'Exception': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="h-full flex">
      {/* Left Sidebar - View Switcher */}
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Outbound Management</h1>
              <p className="text-sm text-gray-600 mt-1">Manage warehouse outbound plans and shipping</p>
            </div>
        <Link
          to="/warehouse/outbound/new"
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
        >
          <Truck className="w-4 h-4" />
          <span>New Outbound Plan</span>
        </Link>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-4 gap-4">
        {Object.entries(statusCounts).map(([status, count]) => (
          <Card
            key={status}
            className={`cursor-pointer transition-all ${
              statusFilter === status ? 'ring-2 ring-green-500' : ''
            }`}
            onClick={() => setStatusFilter(statusFilter === status ? 'all' : status as OutboundStatus)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-1">{status}</p>
                  <p className="text-2xl font-bold text-gray-900">{count}</p>
                </div>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getStatusColor(status as OutboundStatus)}`}>
                  <Truck className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by plan number, warehouse, sales order..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as OutboundStatus | 'all')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              {Object.keys(statusCounts).map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <select
              value={warehouseFilter}
              onChange={(e) => setWarehouseFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Warehouses</option>
              {warehouses.map(wh => (
                <option key={wh.id} value={wh.id}>{wh.name}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Plans List */}
      <div className="space-y-4">
        {filteredPlans.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Truck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No outbound plans found</p>
            </CardContent>
          </Card>
        ) : (
          filteredPlans.map(plan => (
            <Card key={plan.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{plan.planNumber}</h3>
                      <StatusBadge status={plan.status} />
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                      <div>
                        <span className="font-medium">Warehouse:</span> {plan.warehouseName}
                      </div>
                      <div>
                        <span className="font-medium">Sales Orders:</span> {plan.salesOrderCount} ({plan.salesOrderIds.join(', ')})
                      </div>
                      <div>
                        <span className="font-medium">Planned Ship:</span> {formatDate(plan.plannedShipDate)}
                      </div>
                      {plan.actualShipDate && (
                        <div>
                          <span className="font-medium">Actual Ship:</span> {formatDate(plan.actualShipDate)}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-600">Total:</span>
                        <span className="font-medium text-gray-900">{plan.totalQuantity}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-600">Picked:</span>
                        <span className="font-medium text-yellow-600">{plan.pickedQuantity}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-600">Packed:</span>
                        <span className="font-medium text-purple-600">{plan.packedQuantity}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-600">Shipped:</span>
                        <span className="font-medium text-green-600">{plan.shippedQuantity}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <Link
                      to={`/warehouse/outbound/${plan.id}`}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
        </div>
      </div>
    </div>
  )
}

