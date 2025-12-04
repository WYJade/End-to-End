import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { Package, MapPin, Search, X, TrendingUp, Clock, Warehouse, Truck, AlertCircle, BarChart3, Calendar, CheckCircle2, ShoppingCart } from 'lucide-react'
import { mockOutboundPlans } from '@/data/mockWarehouse'
import { StatusBadge } from '@/components/StatusBadge'
import { formatDate } from '@/lib/utils'
import { Link } from 'react-router-dom'
import type { OutboundPlan, OutboundStatus } from '@/types/warehouse'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

export function OutboundView() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list', 'report'] // Outbound 支持 map, list, report
  
  const [filterStatus, setFilterStatus] = useState<OutboundStatus | 'all'>('all')
  const [filterWarehouse, setFilterWarehouse] = useState<string>('all')
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')

  // 过滤后的出库计划
  const filteredPlans = useMemo(() => {
    let result = mockOutboundPlans

    // 状态过滤
    if (filterStatus !== 'all') {
      result = result.filter(plan => plan.status === filterStatus)
    }

    // 仓库过滤
    if (filterWarehouse !== 'all') {
      result = result.filter(plan => plan.warehouseId === filterWarehouse)
    }

    // 搜索过滤
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(plan => 
        plan.planNumber.toLowerCase().includes(query) ||
        plan.warehouseName.toLowerCase().includes(query) ||
        plan.salesOrderIds.some(id => id.toLowerCase().includes(query))
      )
    }

    return result
  }, [filterStatus, filterWarehouse, searchQuery])

  // 统计数据
  const stats = useMemo(() => {
    const statusCounts = mockOutboundPlans.reduce((acc, plan) => {
      acc[plan.status] = (acc[plan.status] || 0) + 1
      return acc
    }, {} as Record<OutboundStatus, number>)

    const warehouseCounts = mockOutboundPlans.reduce((acc, plan) => {
      acc[plan.warehouseId] = (acc[plan.warehouseId] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const totalQuantity = mockOutboundPlans.reduce((sum, plan) => sum + plan.totalQuantity, 0)
    const pickedQuantity = mockOutboundPlans.reduce((sum, plan) => sum + plan.pickedQuantity, 0)
    const packedQuantity = mockOutboundPlans.reduce((sum, plan) => sum + plan.packedQuantity, 0)
    const shippedQuantity = mockOutboundPlans.reduce((sum, plan) => sum + plan.shippedQuantity, 0)

    return {
      total: mockOutboundPlans.length,
      statusCounts,
      warehouseCounts,
      totalQuantity,
      pickedQuantity,
      packedQuantity,
      shippedQuantity,
    }
  }, [])

  // 获取状态颜色
  const getStatusColor = (status: OutboundStatus): string => {
    const colors: Record<OutboundStatus, string> = {
      'Planned': '#9ca3af',
      'Allocated': '#3b82f6',
      'Picking': '#eab308',
      'Packing': '#8b5cf6',
      'Ready': '#22c55e',
      'Shipped': '#22c55e',
      'Exception': '#ef4444',
    }
    return colors[status] || '#6b7280'
  }

  const getStatusColorClasses = (status: OutboundStatus): { bg: string; text: string } => {
    const colors: Record<OutboundStatus, { bg: string; text: string }> = {
      'Planned': { bg: 'bg-gray-100', text: 'text-gray-700' },
      'Allocated': { bg: 'bg-blue-100', text: 'text-blue-700' },
      'Picking': { bg: 'bg-yellow-100', text: 'text-yellow-700' },
      'Packing': { bg: 'bg-purple-100', text: 'text-purple-700' },
      'Ready': { bg: 'bg-green-100', text: 'text-green-700' },
      'Shipped': { bg: 'bg-green-100', text: 'text-green-700' },
      'Exception': { bg: 'bg-red-100', text: 'text-red-700' },
    }
    return colors[status] || { bg: 'bg-gray-100', text: 'text-gray-700' }
  }

  const selectedPlan = filteredPlans.find(p => p.id === selectedPlanId)
  const warehouses = useMemo(() => {
    const unique = new Set(mockOutboundPlans.map(p => p.warehouseId))
    return Array.from(unique).map(id => {
      const plan = mockOutboundPlans.find(p => p.warehouseId === id)
      return { id, name: plan?.warehouseName || id }
    })
  }, [])

  return (
    <div className="h-full flex">
      {/* Left Sidebar - View Switcher */}
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Map View */}
        {viewMode === 'map' && (
          <div className="relative h-full w-full">
            {/* Search Bar - Top Center */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10 w-96">
              <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by Plan Number, Warehouse, Sales Order..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {searchQuery && (
                  <div className="mt-2 text-xs text-gray-600">
                    Found {filteredPlans.length} plan{filteredPlans.length !== 1 ? 's' : ''}
                  </div>
                )}
              </div>
            </div>

            {/* Map Component */}
            <ComposableMap
              projection="geoMercator"
              className="w-full h-full"
              projectionConfig={{
                scale: 400,
                center: [-95, 38] // 美国中心
              }}
            >
              <ZoomableGroup>
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill="#E5E7EB"
                        stroke="#9CA3AF"
                        strokeWidth={0.5}
                        style={{
                          default: { outline: 'none' },
                          hover: { outline: 'none', fill: '#D1D5DB' },
                          pressed: { outline: 'none' },
                        }}
                      />
                    ))
                  }
                </Geographies>

                {/* Warehouse Markers */}
                {filteredPlans.map((plan) => {
                  if (!plan.warehouseCoordinates) return null
                  
                  const color = getStatusColor(plan.status)
                  const isSelected = plan.id === selectedPlanId
                  
                  return (
                    <Marker
                      key={plan.id}
                      coordinates={plan.warehouseCoordinates}
                      onClick={() => setSelectedPlanId(plan.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <g>
                        <circle
                          r={isSelected ? 14 : 10}
                          fill={color}
                          stroke="#fff"
                          strokeWidth={isSelected ? 3 : 2}
                          opacity={0.9}
                          className="transition-all duration-200"
                        />
                        {isSelected && (
                          <circle
                            r={18}
                            fill="none"
                            stroke={color}
                            strokeWidth={2}
                            opacity={0.4}
                            className="animate-ping"
                          />
                        )}
                        <Warehouse
                          x={-6}
                          y={-6}
                          width={12}
                          height={12}
                          fill="#fff"
                          stroke="none"
                        />
                      </g>
                    </Marker>
                  )
                })}
              </ZoomableGroup>
            </ComposableMap>

            {/* Statistics Overlay - Top Right */}
            <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 w-80">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Outbound Plans Summary</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-blue-600" />
                    <span className="text-xs text-gray-600">Total Plans</span>
                  </div>
                  <span className="text-sm font-bold text-blue-600">
                    {stats.total}
                  </span>
                </div>

                {/* Status Distribution */}
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-700 mb-2">By Status</p>
                  <div className="space-y-1.5">
                    {Object.entries(stats.statusCounts).slice(0, 4).map(([status, count]) => (
                      <div key={status} className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 truncate">{status}</span>
                        <span className="font-medium text-gray-900">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Status Filter */}
              <div className="mt-4 pt-3 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-700 mb-2">Filter by Status</p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setFilterStatus('all')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      filterStatus === 'all'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All ({stats.total})
                  </button>
                  {Object.entries(stats.statusCounts).map(([status, count]) => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status as OutboundStatus)}
                      className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                        filterStatus === status
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {status} ({count})
                    </button>
                  ))}
                </div>
              </div>

              {/* Warehouse Filter */}
              <div className="mt-4 pt-3 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-700 mb-2">Filter by Warehouse</p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setFilterWarehouse('all')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      filterWarehouse === 'all'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All
                  </button>
                  {warehouses.map((wh) => (
                    <button
                      key={wh.id}
                      onClick={() => setFilterWarehouse(wh.id)}
                      className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors truncate max-w-[100px] ${
                        filterWarehouse === wh.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                      title={`${wh.name} (${stats.warehouseCounts[wh.id] || 0})`}
                    >
                      {wh.name.split(' ')[0]} ({stats.warehouseCounts[wh.id] || 0})
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Legend - Bottom Right */}
            <div className="absolute bottom-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3">
              <h3 className="text-xs font-semibold text-gray-900 mb-2">Status Legend</h3>
              <div className="space-y-1.5">
                {['Allocated', 'Picking', 'Packing', 'Ready', 'Shipped'].map((status) => (
                  <div key={status} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: getStatusColor(status as OutboundStatus) }}
                    ></div>
                    <span className="text-xs text-gray-600">{status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Plan Detail Panel - Left Side */}
            {selectedPlan && (
              <div className="absolute top-4 left-4 z-10 w-96">
                <Card className="bg-white/95 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Truck className="w-5 h-5 text-green-600" />
                          <h3 className="text-lg font-bold text-gray-900">
                            {selectedPlan.planNumber}
                          </h3>
                        </div>
                        <p className="text-xs text-gray-600">{selectedPlan.salesOrderCount} Sales Order{selectedPlan.salesOrderCount !== 1 ? 's' : ''}</p>
                      </div>
                      <button
                        onClick={() => setSelectedPlanId(null)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-3">
                      {/* Status */}
                      <div className="flex items-center gap-2">
                        <StatusBadge status={selectedPlan.status} />
                      </div>

                      {/* Warehouse Info */}
                      <div className="bg-green-50 p-3 rounded">
                        <div className="flex items-start gap-2 text-xs">
                          <Warehouse className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-gray-600">Warehouse</p>
                            <p className="font-medium text-gray-900">
                              {selectedPlan.warehouseName}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Sales Orders */}
                      <div className="bg-blue-50 p-3 rounded">
                        <p className="text-xs text-gray-600 mb-2">Sales Orders</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedPlan.salesOrderIds.map(soId => (
                            <span key={soId} className="px-2 py-0.5 text-xs bg-white text-blue-700 rounded font-mono">
                              {soId.toUpperCase()}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Dates */}
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-gray-600" />
                              <span className="text-gray-600">Planned Ship Date</span>
                            </div>
                            <span className="font-medium text-gray-900">
                              {formatDate(selectedPlan.plannedShipDate)}
                            </span>
                          </div>
                          {selectedPlan.actualShipDate && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-green-600" />
                                <span className="text-gray-600">Actual Ship Date</span>
                              </div>
                              <span className="font-medium text-gray-900">
                                {formatDate(selectedPlan.actualShipDate)}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Quantities */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white p-2 rounded border border-gray-200">
                          <p className="text-xs text-gray-600">Total</p>
                          <p className="text-lg font-bold text-gray-900">{selectedPlan.totalQuantity}</p>
                        </div>
                        <div className="bg-white p-2 rounded border border-gray-200">
                          <p className="text-xs text-gray-600">Picked</p>
                          <p className="text-lg font-bold text-yellow-600">{selectedPlan.pickedQuantity}</p>
                        </div>
                        <div className="bg-white p-2 rounded border border-gray-200">
                          <p className="text-xs text-gray-600">Packed</p>
                          <p className="text-lg font-bold text-purple-600">{selectedPlan.packedQuantity}</p>
                        </div>
                        <div className="bg-white p-2 rounded border border-gray-200">
                          <p className="text-xs text-gray-600">Shipped</p>
                          <p className="text-lg font-bold text-green-600">{selectedPlan.shippedQuantity}</p>
                        </div>
                      </div>

                      {/* Progress */}
                      {selectedPlan.totalQuantity > 0 && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium text-gray-900">
                              {Math.round((selectedPlan.shippedQuantity / selectedPlan.totalQuantity) * 100)}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div 
                              className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all"
                              style={{ width: `${(selectedPlan.shippedQuantity / selectedPlan.totalQuantity) * 100}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {/* View Details Link */}
                      <Link
                        to={`/warehouse/outbound/${selectedPlan.id}`}
                        className="block w-full px-4 py-2 bg-green-600 text-white text-center rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                      >
                        View Details
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <div className="h-full flex flex-col bg-gray-50 overflow-hidden">
            {/* Header with Summary */}
            <div className="flex-shrink-0 bg-white border-b border-gray-200 p-4">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900">Outbound Plans</h2>
                <p className="text-sm text-gray-600 mt-1">
                  出库计划管理
                </p>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Total Plans</p>
                        <p className="text-2xl font-bold text-blue-600 mt-1">
                          {stats.total}
                        </p>
                      </div>
                      <Package className="w-8 h-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Total Quantity</p>
                        <p className="text-2xl font-bold text-green-600 mt-1">
                          {stats.totalQuantity}
                        </p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Packed</p>
                        <p className="text-2xl font-bold text-purple-600 mt-1">
                          {stats.packedQuantity}
                        </p>
                      </div>
                      <CheckCircle2 className="w-8 h-8 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Shipped</p>
                        <p className="text-2xl font-bold text-orange-600 mt-1">
                          {stats.shippedQuantity}
                        </p>
                      </div>
                      <Truck className="w-8 h-8 text-orange-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Search Bar */}
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by Plan Number, Warehouse, Sales Order..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Filter Buttons */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    filterStatus === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Status ({stats.total})
                </button>
                {Object.entries(stats.statusCounts).map(([status, count]) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status as OutboundStatus)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      filterStatus === status
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {status} ({count})
                  </button>
                ))}
              </div>
            </div>

            {/* Plans List */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-1 gap-4">
                {filteredPlans.map((plan) => {
                  const statusColors = getStatusColorClasses(plan.status)
                  const isSelected = plan.id === selectedPlanId
                  const progress = plan.totalQuantity > 0 
                    ? Math.round((plan.shippedQuantity / plan.totalQuantity) * 100)
                    : 0

                  return (
                    <Card 
                      key={plan.id} 
                      className={`hover:shadow-lg transition-shadow cursor-pointer ${
                        isSelected ? 'ring-2 ring-blue-500' : ''
                      }`}
                      onClick={() => setSelectedPlanId(plan.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Truck className="w-5 h-5 text-green-600" />
                              <h3 className="text-lg font-bold text-gray-900">
                                {plan.planNumber}
                              </h3>
                            </div>
                            <div className="flex items-center gap-2">
                              <StatusBadge status={plan.status} />
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-600">Sales Orders</p>
                            <p className="text-sm font-semibold text-gray-900">
                              {plan.salesOrderCount}
                            </p>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent>
                        {/* Warehouse Info */}
                        <div className="bg-green-50 p-3 rounded mb-3">
                          <div className="flex items-center gap-2">
                            <Warehouse className="w-4 h-4 text-green-600" />
                            <div>
                              <p className="text-xs text-gray-600">Warehouse</p>
                              <p className="text-sm font-semibold text-green-900">{plan.warehouseName}</p>
                            </div>
                          </div>
                        </div>

                        {/* Sales Orders */}
                        <div className="bg-blue-50 p-3 rounded mb-3">
                          <p className="text-xs text-gray-600 mb-2">Sales Orders</p>
                          <div className="flex flex-wrap gap-1">
                            {plan.salesOrderIds.map(soId => (
                              <span key={soId} className="px-2 py-1 text-xs bg-white text-blue-700 rounded font-mono">
                                {soId.toUpperCase()}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Dates */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                          <div className="bg-gray-50 p-3 rounded">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-gray-600" />
                              <div>
                                <p className="text-xs text-gray-600">Planned Ship Date</p>
                                <p className="text-sm font-medium text-gray-900">
                                  {formatDate(plan.plannedShipDate)}
                                </p>
                              </div>
                            </div>
                          </div>
                          {plan.actualShipDate && (
                            <div className="bg-gray-50 p-3 rounded">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                <div>
                                  <p className="text-xs text-gray-600">Actual Ship Date</p>
                                  <p className="text-sm font-medium text-gray-900">
                                    {formatDate(plan.actualShipDate)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Quantities */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                          <div className="bg-white p-2 rounded border border-gray-200 text-center">
                            <p className="text-xs text-gray-600">Total</p>
                            <p className="text-lg font-bold text-gray-900">{plan.totalQuantity}</p>
                          </div>
                          <div className="bg-white p-2 rounded border border-gray-200 text-center">
                            <p className="text-xs text-gray-600">Picked</p>
                            <p className="text-sm font-bold text-yellow-600">{plan.pickedQuantity}</p>
                          </div>
                          <div className="bg-white p-2 rounded border border-gray-200 text-center">
                            <p className="text-xs text-gray-600">Packed</p>
                            <p className="text-sm font-bold text-purple-600">{plan.packedQuantity}</p>
                          </div>
                          <div className="bg-white p-2 rounded border border-gray-200 text-center">
                            <p className="text-xs text-gray-600">Shipped</p>
                            <p className="text-sm font-bold text-green-600">{plan.shippedQuantity}</p>
                          </div>
                        </div>

                        {/* Progress */}
                        {plan.totalQuantity > 0 && (
                          <div className="bg-gray-50 p-3 rounded mb-3">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-gray-600">Progress</span>
                              <span className="font-medium text-gray-900">{progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                              <div 
                                className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all"
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          </div>
                        )}

                        {/* View Details Link */}
                        <Link
                          to={`/warehouse/outbound/${plan.id}`}
                          className="block w-full px-4 py-2 bg-green-600 text-white text-center rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                          onClick={(e) => e.stopPropagation()}
                        >
                          View Details
                        </Link>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {filteredPlans.length === 0 && (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Truck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No outbound plans found for the selected filters.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Report View */}
        {viewMode === 'report' && (() => {
          const shippedCount = mockOutboundPlans.filter(p => p.status === 'Shipped').length
          const pickingCount = mockOutboundPlans.filter(p => p.status === 'Picking').length
          const packingCount = mockOutboundPlans.filter(p => p.status === 'Packing').length
          const readyCount = mockOutboundPlans.filter(p => p.status === 'Ready').length
          
          const avgQuantity = stats.total > 0 ? stats.totalQuantity / stats.total : 0
          const completionRate = stats.totalQuantity > 0 ? (stats.shippedQuantity / stats.totalQuantity) * 100 : 0
          const pickingRate = stats.totalQuantity > 0 ? (stats.pickedQuantity / stats.totalQuantity) * 100 : 0
          const packingRate = stats.totalQuantity > 0 ? (stats.packedQuantity / stats.totalQuantity) * 100 : 0

          // 按仓库分组
          const byWarehouse = mockOutboundPlans.reduce((acc, plan) => {
            const warehouse = plan.warehouseName
            if (!acc[warehouse]) {
              acc[warehouse] = { count: 0, quantity: 0, shipped: 0 }
            }
            acc[warehouse].count++
            acc[warehouse].quantity += plan.totalQuantity
            acc[warehouse].shipped += plan.shippedQuantity
            return acc
          }, {} as Record<string, { count: number; quantity: number; shipped: number }>)

          const topWarehouses = Object.entries(byWarehouse)
            .sort((a, b) => b[1].count - a[1].count)
            .slice(0, 5)

          const getPercentage = (value: number, max: number) => {
            return max > 0 ? (value / max) * 100 : 0
          }

          const maxWarehouseCount = Math.max(...Object.values(byWarehouse).map(w => w.count), 1)

          return (
            <div className="h-full overflow-y-auto bg-gray-50 p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Outbound Plans Report</h2>
                <p className="text-sm text-gray-600 mt-1">
                  Comprehensive outbound plans analysis and insights
                </p>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total Plans</p>
                        <p className="text-3xl font-bold text-blue-600 mt-2">
                          {stats.total}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {shippedCount} shipped
                        </p>
                      </div>
                      <Package className="w-10 h-10 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total Quantity</p>
                        <p className="text-3xl font-bold text-green-600 mt-2">
                          {stats.totalQuantity}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Avg: {avgQuantity.toFixed(0)}
                        </p>
                      </div>
                      <TrendingUp className="w-10 h-10 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Shipped</p>
                        <p className="text-3xl font-bold text-purple-600 mt-2">
                          {stats.shippedQuantity}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {completionRate.toFixed(1)}% completion
                        </p>
                      </div>
                      <Truck className="w-10 h-10 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Packed</p>
                        <p className="text-3xl font-bold text-orange-600 mt-2">
                          {stats.packedQuantity}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {packingRate.toFixed(1)}% packed
                        </p>
                      </div>
                      <CheckCircle2 className="w-10 h-10 text-orange-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Status Distribution */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-purple-600" />
                    Status Distribution
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(stats.statusCounts).map(([status, count]) => {
                      const percentage = getPercentage(count, stats.total)
                      const color = getStatusColor(status as OutboundStatus)

                      return (
                        <div key={status} className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium text-gray-900">{status}</span>
                            <span className="text-gray-600">
                              {count} ({percentage.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                            <div 
                              className="h-2.5 rounded-full transition-all duration-300"
                              style={{ width: `${percentage}%`, backgroundColor: color }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Top Warehouses */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Warehouse className="w-5 h-5 text-green-600" />
                    Top 5 Warehouses by Plan Count
                  </h3>
                  <div className="space-y-4">
                    {topWarehouses.map(([warehouse, data], index) => {
                      const percentage = getPercentage(data.count, maxWarehouseCount)

                      return (
                        <div key={warehouse} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-gray-900">
                                #{index + 1} {warehouse}
                              </span>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-green-600">
                                {data.count} plans
                              </p>
                              <p className="text-xs text-gray-500">
                                {data.quantity} units
                              </p>
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                            <div 
                              className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <div className="text-xs text-gray-600">
                            Shipped: {data.shipped} units ({data.quantity > 0 ? ((data.shipped / data.quantity) * 100).toFixed(1) : 0}%)
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Key Insights */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-orange-600" />
                    Key Insights
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Average Quantity per Plan: {avgQuantity.toFixed(0)} units
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Typical quantity across all outbound plans
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {pickingCount} Plans in Picking
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Currently being picked from warehouse
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {packingCount} Plans in Packing
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Currently being packed for shipment
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-orange-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Completion Rate: {completionRate.toFixed(1)}%
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          {stats.shippedQuantity} of {stats.totalQuantity} units shipped
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-yellow-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Picking Rate: {pickingRate.toFixed(1)}%
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          {stats.pickedQuantity} of {stats.totalQuantity} units picked
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )
        })()}
      </div>
    </div>
  )
}


