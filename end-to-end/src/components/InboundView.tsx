import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup, Line } from 'react-simple-maps'
import { Package, MapPin, Search, X, TrendingUp, Clock, Warehouse, Truck, AlertCircle, BarChart3, Calendar, CheckCircle2 } from 'lucide-react'
import { mockInboundPlans } from '@/data/mockWarehouse'
import { StatusBadge } from '@/components/StatusBadge'
import { formatDate } from '@/lib/utils'
import { Link } from 'react-router-dom'
import type { InboundPlan, InboundStatus } from '@/types/warehouse'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

export function InboundView() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list', 'report'] // Inbound 支持 map, list, report
  
  const [filterStatus, setFilterStatus] = useState<InboundStatus | 'all'>('all')
  const [filterWarehouse, setFilterWarehouse] = useState<string>('all')
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')

  // 过滤后的入库计划
  const filteredPlans = useMemo(() => {
    let result = mockInboundPlans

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
        plan.poNumber.toLowerCase().includes(query) ||
        plan.warehouseName.toLowerCase().includes(query) ||
        plan.supplierName.toLowerCase().includes(query)
      )
    }

    return result
  }, [filterStatus, filterWarehouse, searchQuery])

  // 统计数据
  const stats = useMemo(() => {
    const statusCounts = mockInboundPlans.reduce((acc, plan) => {
      acc[plan.status] = (acc[plan.status] || 0) + 1
      return acc
    }, {} as Record<InboundStatus, number>)

    const warehouseCounts = mockInboundPlans.reduce((acc, plan) => {
      acc[plan.warehouseId] = (acc[plan.warehouseId] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const totalQuantity = mockInboundPlans.reduce((sum, plan) => sum + plan.totalQuantity, 0)
    const receivedQuantity = mockInboundPlans.reduce((sum, plan) => sum + plan.receivedQuantity, 0)
    const totalValue = mockInboundPlans.reduce((sum, plan) => {
      return sum + plan.items.reduce((itemSum, item) => itemSum + (item.plannedQuantity * item.unitPrice), 0)
    }, 0)

    return {
      total: mockInboundPlans.length,
      statusCounts,
      warehouseCounts,
      totalQuantity,
      receivedQuantity,
      totalValue,
    }
  }, [])

  // 获取状态颜色
  const getStatusColor = (status: InboundStatus): string => {
    const colors: Record<InboundStatus, string> = {
      'Planned': '#9ca3af',
      'In Transit': '#3b82f6',
      'Arrived': '#22c55e',
      'Receiving': '#eab308',
      'QC': '#8b5cf6',
      'Putaway': '#6366f1',
      'Completed': '#22c55e',
      'Exception': '#ef4444',
    }
    return colors[status] || '#6b7280'
  }

  const getStatusColorClasses = (status: InboundStatus): { bg: string; text: string } => {
    const colors: Record<InboundStatus, { bg: string; text: string }> = {
      'Planned': { bg: 'bg-gray-100', text: 'text-gray-700' },
      'In Transit': { bg: 'bg-blue-100', text: 'text-blue-700' },
      'Arrived': { bg: 'bg-green-100', text: 'text-green-700' },
      'Receiving': { bg: 'bg-yellow-100', text: 'text-yellow-700' },
      'QC': { bg: 'bg-purple-100', text: 'text-purple-700' },
      'Putaway': { bg: 'bg-indigo-100', text: 'text-indigo-700' },
      'Completed': { bg: 'bg-green-100', text: 'text-green-700' },
      'Exception': { bg: 'bg-red-100', text: 'text-red-700' },
    }
    return colors[status] || { bg: 'bg-gray-100', text: 'text-gray-700' }
  }

  const selectedPlan = filteredPlans.find(p => p.id === selectedPlanId)
  const warehouses = useMemo(() => {
    const unique = new Set(mockInboundPlans.map(p => p.warehouseId))
    return Array.from(unique).map(id => {
      const plan = mockInboundPlans.find(p => p.warehouseId === id)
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
                    placeholder="Search by Plan Number, PO Number, Warehouse..."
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
                scale: 150,
                center: [120, 35] // 中国和美国之间的中心点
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

                {/* Routes and Markers */}
                {filteredPlans.map((plan) => {
                  const color = getStatusColor(plan.status)
                  const isSelected = plan.id === selectedPlanId
                  
                  // Draw route from supplier to warehouse
                  const routeLine = plan.supplierLocation && plan.warehouseCoordinates ? (
                    <Line
                      from={plan.supplierLocation.coordinates}
                      to={plan.warehouseCoordinates}
                      stroke={color}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                      strokeLinecap="round"
                      strokeDasharray="5,3"
                      opacity={0.6}
                    />
                  ) : null

                  return (
                    <React.Fragment key={plan.id}>
                      {routeLine}
                      
                      {/* Supplier Marker */}
                      {plan.supplierLocation && (
                        <Marker coordinates={plan.supplierLocation.coordinates}>
                          <circle
                            r={6}
                            fill="#f97316"
                            stroke="#fff"
                            strokeWidth={1.5}
                            opacity={0.7}
                          />
                        </Marker>
                      )}
                      
                      {/* Warehouse Marker */}
                      {plan.warehouseCoordinates && (
                        <Marker
                          coordinates={plan.warehouseCoordinates}
                          onClick={() => setSelectedPlanId(plan.id)}
                          style={{ cursor: 'pointer' }}
                        >
                          <g>
                            <circle
                              r={isSelected ? 12 : 8}
                              fill={color}
                              stroke="#fff"
                              strokeWidth={isSelected ? 3 : 2}
                              opacity={0.9}
                              className="transition-all duration-200"
                            />
                            {isSelected && (
                              <circle
                                r={16}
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
                      )}
                    </React.Fragment>
                  )
                })}
              </ZoomableGroup>
            </ComposableMap>

            {/* Statistics Overlay - Top Right */}
            <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 w-80">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Inbound Plans Summary</h3>
              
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
                      onClick={() => setFilterStatus(status as InboundStatus)}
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
                {['In Transit', 'Arrived', 'Receiving', 'Completed'].map((status) => (
                  <div key={status} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: getStatusColor(status as InboundStatus) }}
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
                          <Package className="w-5 h-5 text-blue-600" />
                          <h3 className="text-lg font-bold text-gray-900">
                            {selectedPlan.planNumber}
                          </h3>
                        </div>
                        <p className="text-xs text-gray-600">{selectedPlan.poNumber}</p>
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

                      {/* Warehouse and Supplier Info */}
                      <div className="bg-blue-50 p-3 rounded">
                        <div className="space-y-2 text-xs">
                          <div className="flex items-start gap-2">
                            <Warehouse className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                              <p className="text-gray-600">Warehouse</p>
                              <p className="font-medium text-gray-900">
                                {selectedPlan.warehouseName}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <Truck className="w-3 h-3 text-orange-600 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                              <p className="text-gray-600">Supplier</p>
                              <p className="font-medium text-gray-900">
                                {selectedPlan.supplierName}
                              </p>
                              <p className="text-gray-500">
                                {selectedPlan.supplierLocation?.city || 'N/A'}, {selectedPlan.supplierLocation?.country || 'N/A'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Dates */}
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-gray-600" />
                              <span className="text-gray-600">Planned Arrival</span>
                            </div>
                            <span className="font-medium text-gray-900">
                              {formatDate(selectedPlan.plannedArrivalDate)}
                            </span>
                          </div>
                          {selectedPlan.actualArrivalDate && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-green-600" />
                                <span className="text-gray-600">Actual Arrival</span>
                              </div>
                              <span className="font-medium text-gray-900">
                                {formatDate(selectedPlan.actualArrivalDate)}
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
                          <p className="text-xs text-gray-600">Received</p>
                          <p className="text-lg font-bold text-green-600">{selectedPlan.receivedQuantity}</p>
                        </div>
                        <div className="bg-white p-2 rounded border border-gray-200">
                          <p className="text-xs text-gray-600">QC Passed</p>
                          <p className="text-lg font-bold text-blue-600">{selectedPlan.qcPassedQuantity}</p>
                        </div>
                        <div className="bg-white p-2 rounded border border-gray-200">
                          <p className="text-xs text-gray-600">Putaway</p>
                          <p className="text-lg font-bold text-purple-600">{selectedPlan.putawayQuantity}</p>
                        </div>
                      </div>

                      {/* View Details Link */}
                      <Link
                        to={`/warehouse/inbound/${selectedPlan.id}`}
                        className="block w-full px-4 py-2 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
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
                <h2 className="text-xl font-bold text-gray-900">Inbound Plans</h2>
                <p className="text-sm text-gray-600 mt-1">
                  入库计划管理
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
                        <p className="text-xs font-medium text-gray-600">Received</p>
                        <p className="text-2xl font-bold text-purple-600 mt-1">
                          {stats.receivedQuantity}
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
                        <p className="text-xs font-medium text-gray-600">Warehouses</p>
                        <p className="text-2xl font-bold text-orange-600 mt-1">
                          {warehouses.length}
                        </p>
                      </div>
                      <Warehouse className="w-8 h-8 text-orange-600" />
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
                    placeholder="Search by Plan Number, PO Number, Warehouse..."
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
                    onClick={() => setFilterStatus(status as InboundStatus)}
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
                              <Package className="w-5 h-5 text-blue-600" />
                              <h3 className="text-lg font-bold text-gray-900">
                                {plan.planNumber}
                              </h3>
                            </div>
                            <div className="flex items-center gap-2">
                              <StatusBadge status={plan.status} />
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-600">PO Number</p>
                            <p className="text-sm font-semibold text-gray-900">
                              {plan.poNumber}
                            </p>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent>
                        {/* Warehouse and Supplier Info */}
                        <div className="bg-blue-50 p-3 rounded mb-3">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <p className="text-xs text-gray-600">Warehouse</p>
                              <p className="text-sm font-semibold text-blue-900">{plan.warehouseName}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-600">Supplier</p>
                              <p className="text-sm font-semibold text-gray-900">{plan.supplierName}</p>
                            </div>
                          </div>
                        </div>

                        {/* Dates */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                          <div className="bg-gray-50 p-3 rounded">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-gray-600" />
                              <div>
                                <p className="text-xs text-gray-600">Planned Arrival</p>
                                <p className="text-sm font-medium text-gray-900">
                                  {formatDate(plan.plannedArrivalDate)}
                                </p>
                              </div>
                            </div>
                          </div>
                          {plan.actualArrivalDate && (
                            <div className="bg-gray-50 p-3 rounded">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                <div>
                                  <p className="text-xs text-gray-600">Actual Arrival</p>
                                  <p className="text-sm font-medium text-gray-900">
                                    {formatDate(plan.actualArrivalDate)}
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
                            <p className="text-xs text-gray-600">Received</p>
                            <p className="text-sm font-bold text-green-600">{plan.receivedQuantity}</p>
                          </div>
                          <div className="bg-white p-2 rounded border border-gray-200 text-center">
                            <p className="text-xs text-gray-600">QC Passed</p>
                            <p className="text-sm font-bold text-blue-600">{plan.qcPassedQuantity}</p>
                          </div>
                          <div className="bg-white p-2 rounded border border-gray-200 text-center">
                            <p className="text-xs text-gray-600">Putaway</p>
                            <p className="text-sm font-bold text-purple-600">{plan.putawayQuantity}</p>
                          </div>
                        </div>

                        {/* View Details Link */}
                        <Link
                          to={`/warehouse/inbound/${plan.id}`}
                          className="block w-full px-4 py-2 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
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
                    <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No inbound plans found for the selected filters.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Report View */}
        {viewMode === 'report' && (() => {
          const completedCount = mockInboundPlans.filter(p => p.status === 'Completed').length
          const inTransitCount = mockInboundPlans.filter(p => p.status === 'In Transit').length
          const receivingCount = mockInboundPlans.filter(p => ['Receiving', 'QC', 'Putaway'].includes(p.status)).length
          
          const avgQuantity = stats.total > 0 ? stats.totalQuantity / stats.total : 0
          const completionRate = stats.totalQuantity > 0 ? (stats.receivedQuantity / stats.totalQuantity) * 100 : 0

          // 按供应商分组
          const bySupplier = mockInboundPlans.reduce((acc, plan) => {
            const supplier = plan.supplierName
            if (!acc[supplier]) {
              acc[supplier] = { count: 0, quantity: 0, value: 0 }
            }
            acc[supplier].count++
            acc[supplier].quantity += plan.totalQuantity
            acc[supplier].value += plan.items.reduce((sum, item) => sum + (item.plannedQuantity * item.unitPrice), 0)
            return acc
          }, {} as Record<string, { count: number; quantity: number; value: number }>)

          const topSuppliers = Object.entries(bySupplier)
            .sort((a, b) => b[1].count - a[1].count)
            .slice(0, 5)

          const getPercentage = (value: number, max: number) => {
            return max > 0 ? (value / max) * 100 : 0
          }

          const maxSupplierCount = Math.max(...Object.values(bySupplier).map(s => s.count), 1)

          return (
            <div className="h-full overflow-y-auto bg-gray-50 p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Inbound Plans Report</h2>
                <p className="text-sm text-gray-600 mt-1">
                  Comprehensive inbound plans analysis and insights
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
                          {completedCount} completed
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
                        <p className="text-sm font-medium text-gray-600">Received</p>
                        <p className="text-3xl font-bold text-purple-600 mt-2">
                          {stats.receivedQuantity}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {completionRate.toFixed(1)}% completion
                        </p>
                      </div>
                      <CheckCircle2 className="w-10 h-10 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total Value</p>
                        <p className="text-3xl font-bold text-orange-600 mt-2">
                          ${(stats.totalValue / 1000).toFixed(1)}K
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Estimated value
                        </p>
                      </div>
                      <BarChart3 className="w-10 h-10 text-orange-600" />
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
                      const color = getStatusColor(status as InboundStatus)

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

              {/* Top Suppliers */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Truck className="w-5 h-5 text-green-600" />
                    Top 5 Suppliers by Plan Count
                  </h3>
                  <div className="space-y-4">
                    {topSuppliers.map(([supplier, data], index) => {
                      const percentage = getPercentage(data.count, maxSupplierCount)

                      return (
                        <div key={supplier} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-gray-900">
                                #{index + 1} {supplier}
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
                            Value: ${(data.value / 1000).toFixed(1)}K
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
                          Typical quantity across all inbound plans
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {inTransitCount} Plans In Transit
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Currently being shipped to warehouses
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {receivingCount} Plans in Receiving Process
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Currently being received, QC checked, or put away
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
                          {stats.receivedQuantity} of {stats.totalQuantity} units received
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


