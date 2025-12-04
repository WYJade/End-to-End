import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup, Line } from 'react-simple-maps'
import { Package, MapPin, Search, X, TrendingUp, Clock, User, Truck, Plane, AlertCircle, BarChart3 } from 'lucide-react'
import { mockLastMileDeliveries } from '@/data/mockOutbound'
import type { LastMileDelivery } from '@/types/outbound'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

export function LastMileView() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list', 'report'] // Last Mile 支持 map, list, report
  
  const [filterCarrier, setFilterCarrier] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [selectedDeliveryId, setSelectedDeliveryId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')

  // 过滤后的配送单（承运商 + 状态 + 搜索）
  const filteredDeliveries = useMemo(() => {
    let result = mockLastMileDeliveries

    // 承运商过滤
    if (filterCarrier !== 'all') {
      result = result.filter(delivery => delivery.carrier === filterCarrier)
    }

    // 状态过滤
    if (filterStatus !== 'all') {
      result = result.filter(delivery => delivery.status === filterStatus)
    }

    // 搜索过滤
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(delivery => 
        delivery.deliveryNumber.toLowerCase().includes(query) ||
        delivery.trackingNumber.toLowerCase().includes(query) ||
        delivery.carrier.toLowerCase().includes(query) ||
        delivery.destination.name.toLowerCase().includes(query) ||
        delivery.destination.city.toLowerCase().includes(query)
      )
    }

    return result
  }, [filterCarrier, filterStatus, searchQuery])

  // 统计数据
  const stats = useMemo(() => {
    const byCarrier = mockLastMileDeliveries.reduce((acc, d) => {
      if (!acc[d.carrier]) acc[d.carrier] = 0
      acc[d.carrier]++
      return acc
    }, {} as Record<string, number>)

    const byStatus = mockLastMileDeliveries.reduce((acc, d) => {
      if (!acc[d.status]) acc[d.status] = 0
      acc[d.status]++
      return acc
    }, {} as Record<string, number>)

    return {
      total: mockLastMileDeliveries.length,
      byCarrier,
      byStatus,
    }
  }, [])

  // 获取状态颜色
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'Pending': '#9ca3af',
      'Picked Up': '#3b82f6',
      'In Transit': '#8b5cf6',
      'Out for Delivery': '#06b6d4',
      'Delivered': '#22c55e',
      'Failed Delivery': '#ef4444',
      'Returned': '#f97316',
    }
    return colors[status] || '#6b7280'
  }

  const getStatusColorClasses = (status: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      'Pending': { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-300' },
      'Picked Up': { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300' },
      'In Transit': { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-300' },
      'Out for Delivery': { bg: 'bg-cyan-100', text: 'text-cyan-700', border: 'border-cyan-300' },
      'Delivered': { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300' },
      'Failed Delivery': { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' },
      'Returned': { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-300' },
    }
    return colors[status] || { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-300' }
  }

  const selectedDelivery = filteredDeliveries.find(d => d.id === selectedDeliveryId)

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
                    placeholder="Search by Delivery Number, Tracking, or Carrier..."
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
                    Found {filteredDeliveries.length} deliver{filteredDeliveries.length !== 1 ? 'ies' : 'y'}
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

                {/* Delivery Routes and Markers */}
                {filteredDeliveries.map((delivery) => {
                  const color = getStatusColor(delivery.status)
                  const isSelected = delivery.id === selectedDeliveryId
                  
                  // Draw route from origin to destination
                  const routeLine = delivery.originHub && delivery.destination ? (
                    <Line
                      from={delivery.originHub.coordinates}
                      to={delivery.destination.coordinates}
                      stroke={color}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                      strokeLinecap="round"
                      strokeDasharray="5,3"
                      opacity={0.6}
                    />
                  ) : null

                  return (
                    <React.Fragment key={delivery.id}>
                      {routeLine}
                      
                      {/* Origin Hub Marker */}
                      {delivery.originHub && (
                        <Marker coordinates={delivery.originHub.coordinates}>
                          <circle
                            r={6}
                            fill="#3b82f6"
                            stroke="#fff"
                            strokeWidth={1.5}
                            opacity={0.7}
                          />
                        </Marker>
                      )}
                      
                      {/* Current Location Marker (if in transit) */}
                      {delivery.currentLocation && (
                        <Marker
                          coordinates={delivery.currentLocation.coordinates}
                          onClick={() => setSelectedDeliveryId(delivery.id)}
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
                            <Package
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
                      
                      {/* Destination Marker */}
                      {delivery.destination && (
                        <Marker coordinates={delivery.destination.coordinates}>
                          <circle
                            r={6}
                            fill="#22c55e"
                            stroke="#fff"
                            strokeWidth={1.5}
                            opacity={0.7}
                          />
                        </Marker>
                      )}
                    </React.Fragment>
                  )
                })}
              </ZoomableGroup>
            </ComposableMap>

            {/* Statistics Overlay - Top Right */}
            <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 w-80">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Last Mile Deliveries Summary</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-blue-600" />
                    <span className="text-xs text-gray-600">Total Deliveries</span>
                  </div>
                  <span className="text-sm font-bold text-blue-600">
                    {stats.total}
                  </span>
                </div>

                {/* Carrier Distribution */}
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-700 mb-2">By Carrier</p>
                  <div className="space-y-1.5">
                    {Object.entries(stats.byCarrier).slice(0, 3).map(([carrier, count]) => (
                      <div key={carrier} className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 truncate">{carrier}</span>
                        <span className="font-medium text-gray-900">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Carrier Filter */}
              <div className="mt-4 pt-3 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-700 mb-2">Filter by Carrier</p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setFilterCarrier('all')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      filterCarrier === 'all'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All ({stats.total})
                  </button>
                  {Object.entries(stats.byCarrier).slice(0, 3).map(([carrier, count]) => (
                    <button
                      key={carrier}
                      onClick={() => setFilterCarrier(carrier)}
                      className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors truncate max-w-[100px] ${
                        filterCarrier === carrier
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                      title={`${carrier} (${count})`}
                    >
                      {carrier.split(' ')[0]} ({count})
                    </button>
                  ))}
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
                    All
                  </button>
                  {Object.entries(stats.byStatus).map(([status, count]) => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status)}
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
            </div>

            {/* Legend - Bottom Right */}
            <div className="absolute bottom-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3">
              <h3 className="text-xs font-semibold text-gray-900 mb-2">Status Legend</h3>
              <div className="space-y-1.5">
                {['In Transit', 'Out for Delivery', 'Delivered', 'Failed Delivery'].map((status) => (
                  <div key={status} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: getStatusColor(status) }}
                    ></div>
                    <span className="text-xs text-gray-600">{status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Delivery Detail Panel - Left Side */}
            {selectedDelivery && (
              <div className="absolute top-4 left-4 z-10 w-96">
                <Card className="bg-white/95 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Package className="w-5 h-5 text-blue-600" />
                          <h3 className="text-lg font-bold text-gray-900">
                            {selectedDelivery.deliveryNumber}
                          </h3>
                        </div>
                        <p className="text-xs text-gray-600">{selectedDelivery.id}</p>
                      </div>
                      <button
                        onClick={() => setSelectedDeliveryId(null)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-3">
                      {/* Status */}
                      <div className="flex items-center gap-2">
                        <span 
                          className="px-3 py-1 text-xs font-semibold rounded-full"
                          style={{ 
                            backgroundColor: `${getStatusColor(selectedDelivery.status)}20`,
                            color: getStatusColor(selectedDelivery.status)
                          }}
                        >
                          {selectedDelivery.status}
                        </span>
                      </div>

                      {/* Carrier and Tracking */}
                      <div className="bg-blue-50 p-3 rounded">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <p className="text-gray-600">Carrier</p>
                            <p className="font-medium text-gray-900">{selectedDelivery.carrier}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Tracking Number</p>
                            <p className="font-medium text-gray-900 truncate" title={selectedDelivery.trackingNumber}>
                              {selectedDelivery.trackingNumber}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Route Info */}
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="space-y-2 text-xs">
                          <div className="flex items-start gap-2">
                            <MapPin className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                              <p className="text-gray-600">Origin Hub</p>
                              <p className="font-medium text-gray-900">
                                {selectedDelivery.originHub.name}
                              </p>
                              <p className="text-gray-500">
                                {selectedDelivery.originHub.city}, {selectedDelivery.originHub.state}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <MapPin className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                              <p className="text-gray-600">Destination</p>
                              <p className="font-medium text-gray-900">
                                {selectedDelivery.destination.name}
                              </p>
                              <p className="text-gray-500">
                                {selectedDelivery.destination.address}
                              </p>
                              <p className="text-gray-500">
                                {selectedDelivery.destination.city}, {selectedDelivery.destination.state} {selectedDelivery.destination.zipCode}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Current Location */}
                      {selectedDelivery.currentLocation && (
                        <div className="bg-purple-50 p-2 rounded">
                          <p className="text-xs text-gray-600 mb-1">Current Location</p>
                          <p className="text-sm font-medium text-gray-900">
                            {selectedDelivery.currentLocation.city}, {selectedDelivery.currentLocation.state}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(selectedDelivery.currentLocation.timestamp).toLocaleString()}
                          </p>
                        </div>
                      )}

                      {/* Delivery Details */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white p-2 rounded border border-gray-200">
                          <p className="text-xs text-gray-600">Packages</p>
                          <p className="text-lg font-bold text-gray-900">{selectedDelivery.packages}</p>
                        </div>
                        <div className="bg-white p-2 rounded border border-gray-200">
                          <p className="text-xs text-gray-600">Weight</p>
                          <p className="text-lg font-bold text-gray-900">{selectedDelivery.weight} lbs</p>
                        </div>
                      </div>

                      {/* Driver Info */}
                      {selectedDelivery.driverName && (
                        <div className="bg-gray-50 p-2 rounded">
                          <div className="flex items-center gap-2 text-xs">
                            <User className="w-3 h-3 text-gray-600" />
                            <div className="flex-1">
                              <p className="text-gray-600">Driver</p>
                              <p className="font-medium text-gray-900">{selectedDelivery.driverName}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Vehicle</p>
                              <p className="font-medium text-gray-900">{selectedDelivery.vehicleNumber}</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* ETA and Progress */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-gray-600" />
                            <span className="text-gray-600">Estimated Delivery</span>
                          </div>
                          <span className="font-medium text-gray-900">
                            {new Date(selectedDelivery.estimatedDelivery).toLocaleString()}
                          </span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium text-gray-900">{selectedDelivery.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div 
                              className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all"
                              style={{ width: `${selectedDelivery.progress}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Related Sales Orders */}
                      {selectedDelivery.salesOrderIds && selectedDelivery.salesOrderIds.length > 0 && (
                        <div className="pt-3 border-t border-gray-200">
                          <p className="text-xs font-semibold text-gray-700 mb-2">
                            Related Sales Orders ({selectedDelivery.salesOrderCount})
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {selectedDelivery.salesOrderIds.map(soId => (
                              <span key={soId} className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded">
                                {soId.toUpperCase()}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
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
                <h2 className="text-xl font-bold text-gray-900">Last Mile Deliveries</h2>
                <p className="text-sm text-gray-600 mt-1">
                  最后一公里配送管理
                </p>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Total Deliveries</p>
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
                        <p className="text-xs font-medium text-gray-600">Total Packages</p>
                        <p className="text-2xl font-bold text-green-600 mt-1">
                          {filteredDeliveries.reduce((sum, d) => sum + (d.packages || 0), 0)}
                        </p>
                      </div>
                      <Package className="w-8 h-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Total Weight</p>
                        <p className="text-2xl font-bold text-purple-600 mt-1">
                          {filteredDeliveries.reduce((sum, d) => sum + (d.weight || 0), 0).toFixed(1)}
                        </p>
                        <p className="text-xs text-gray-500">lbs</p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Carriers</p>
                        <p className="text-2xl font-bold text-orange-600 mt-1">
                          {Object.keys(stats.byCarrier).length}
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
                    placeholder="Search by Delivery Number, Tracking, or Carrier..."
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

              {/* Carrier Filter Buttons */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-3">
                <button
                  onClick={() => setFilterCarrier('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    filterCarrier === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Carriers ({stats.total})
                </button>
                {Object.entries(stats.byCarrier).map(([carrier, count]) => (
                  <button
                    key={carrier}
                    onClick={() => setFilterCarrier(carrier)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      filterCarrier === carrier
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {carrier} ({count})
                  </button>
                ))}
              </div>

              {/* Status Filter Buttons */}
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
                {Object.entries(stats.byStatus).map(([status, count]) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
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

            {/* Delivery List */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-1 gap-4">
                {filteredDeliveries.map((delivery) => {
                  const statusColors = getStatusColorClasses(delivery.status)
                  const isSelected = delivery.id === selectedDeliveryId

                  return (
                    <Card 
                      key={delivery.id} 
                      className={`hover:shadow-lg transition-shadow cursor-pointer ${
                        isSelected ? 'ring-2 ring-blue-500' : ''
                      }`}
                      onClick={() => setSelectedDeliveryId(delivery.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Package className="w-5 h-5 text-blue-600" />
                              <h3 className="text-lg font-bold text-gray-900">
                                {delivery.deliveryNumber}
                              </h3>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColors.bg} ${statusColors.text}`}>
                                {delivery.status}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-600">Tracking</p>
                            <p className="text-sm font-semibold text-gray-900 truncate max-w-[150px]" title={delivery.trackingNumber}>
                              {delivery.trackingNumber}
                            </p>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent>
                        {/* Carrier Info */}
                        <div className="bg-blue-50 p-3 rounded mb-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs text-gray-600">Carrier</p>
                              <p className="text-sm font-semibold text-blue-900">{delivery.carrier}</p>
                            </div>
                            {delivery.driverName && (
                              <div className="text-right">
                                <p className="text-xs text-gray-600">Driver</p>
                                <p className="text-sm font-medium text-gray-900">{delivery.driverName}</p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Route Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                          <div className="bg-gray-50 p-3 rounded">
                            <div className="flex items-start gap-2">
                              <MapPin className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                              <div className="flex-1 min-w-0">
                                <p className="text-xs text-gray-600">Origin Hub</p>
                                <p className="text-sm font-medium text-gray-900 truncate">
                                  {delivery.originHub.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {delivery.originHub.city}, {delivery.originHub.state}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="bg-gray-50 p-3 rounded">
                            <div className="flex items-start gap-2">
                              <MapPin className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <div className="flex-1 min-w-0">
                                <p className="text-xs text-gray-600">Destination</p>
                                <p className="text-sm font-medium text-gray-900 truncate">
                                  {delivery.destination.name}
                                </p>
                                <p className="text-xs text-gray-500 truncate">
                                  {delivery.destination.address}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {delivery.destination.city}, {delivery.destination.state} {delivery.destination.zipCode}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Current Location */}
                        {delivery.currentLocation && (
                          <div className="bg-purple-50 p-3 rounded mb-3">
                            <p className="text-xs text-gray-600 mb-1 flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              Current Location
                            </p>
                            <p className="text-sm font-medium text-gray-900">
                              {delivery.currentLocation.city}, {delivery.currentLocation.state}
                            </p>
                            <p className="text-xs text-gray-500">
                              Updated: {new Date(delivery.currentLocation.timestamp).toLocaleString()}
                            </p>
                          </div>
                        )}

                        {/* Delivery Metrics */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-3">
                          <div className="bg-white p-2 rounded border border-gray-200 text-center">
                            <p className="text-xs text-gray-600">Packages</p>
                            <p className="text-lg font-bold text-gray-900">{delivery.packages}</p>
                          </div>
                          <div className="bg-white p-2 rounded border border-gray-200 text-center">
                            <p className="text-xs text-gray-600">Weight</p>
                            <p className="text-sm font-bold text-gray-900">{delivery.weight}</p>
                            <p className="text-xs text-gray-500">lbs</p>
                          </div>
                          {delivery.vehicleNumber && (
                            <div className="bg-white p-2 rounded border border-gray-200 text-center">
                              <p className="text-xs text-gray-600">Vehicle</p>
                              <p className="text-sm font-bold text-gray-900">{delivery.vehicleNumber}</p>
                            </div>
                          )}
                        </div>

                        {/* ETA and Progress */}
                        <div className="bg-gray-50 p-3 rounded mb-3">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4 text-gray-600" />
                              <span className="text-xs text-gray-600">Estimated Delivery</span>
                            </div>
                            <span className="text-sm font-medium text-gray-900">
                              {new Date(delivery.estimatedDelivery).toLocaleString()}
                            </span>
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-600">Progress</span>
                              <span className="font-medium text-gray-900">{delivery.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                              <div 
                                className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all"
                                style={{ width: `${delivery.progress}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Related Sales Orders */}
                        {delivery.salesOrderIds && delivery.salesOrderIds.length > 0 && (
                          <div className="pt-3 border-t border-gray-200">
                            <p className="text-xs font-semibold text-gray-700 mb-2">
                              Related Sales Orders ({delivery.salesOrderCount})
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {delivery.salesOrderIds.map(soId => (
                                <span key={soId} className="px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded font-mono">
                                  {soId.toUpperCase()}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {filteredDeliveries.length === 0 && (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No deliveries found for the selected filters.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Report View */}
        {viewMode === 'report' && (() => {
          // 计算额外的统计数据
          const activeDeliveries = mockLastMileDeliveries.filter(d => 
            ['Picked Up', 'In Transit', 'Out for Delivery'].includes(d.status)
          ).length

          const totalPackages = mockLastMileDeliveries.reduce((sum, d) => sum + (d.packages || 0), 0)
          const totalWeight = mockLastMileDeliveries.reduce((sum, d) => sum + (d.weight || 0), 0)

          const avgPackages = stats.total > 0 ? totalPackages / stats.total : 0
          const avgWeight = stats.total > 0 ? totalWeight / stats.total : 0

          // 按承运商分组
          const byCarrier = mockLastMileDeliveries.reduce((acc, delivery) => {
            const carrier = delivery.carrier
            if (!acc[carrier]) {
              acc[carrier] = { count: 0, packages: 0, weight: 0 }
            }
            acc[carrier].count++
            acc[carrier].packages += delivery.packages || 0
            acc[carrier].weight += delivery.weight || 0
            return acc
          }, {} as Record<string, { count: number; packages: number; weight: number }>)

          const topCarriers = Object.entries(byCarrier)
            .sort((a, b) => b[1].count - a[1].count)
            .slice(0, 5)

          // 计算进度百分比用于可视化
          const getPercentage = (value: number, max: number) => {
            return max > 0 ? (value / max) * 100 : 0
          }

          const maxCarrierCount = Math.max(...Object.values(byCarrier).map(c => c.count), 1)

          return (
            <div className="h-full overflow-y-auto bg-gray-50 p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Last Mile Delivery Report</h2>
                <p className="text-sm text-gray-600 mt-1">
                  Comprehensive last mile delivery analysis and insights
                </p>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total Deliveries</p>
                        <p className="text-3xl font-bold text-blue-600 mt-2">
                          {stats.total}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {activeDeliveries} active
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
                        <p className="text-sm font-medium text-gray-600">Total Packages</p>
                        <p className="text-3xl font-bold text-green-600 mt-2">
                          {totalPackages}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Avg: {avgPackages.toFixed(1)}
                        </p>
                      </div>
                      <Package className="w-10 h-10 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total Weight</p>
                        <p className="text-3xl font-bold text-purple-600 mt-2">
                          {totalWeight.toFixed(1)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          lbs | Avg: {avgWeight.toFixed(1)}
                        </p>
                      </div>
                      <TrendingUp className="w-10 h-10 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Carriers</p>
                        <p className="text-3xl font-bold text-orange-600 mt-2">
                          {Object.keys(byCarrier).length}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Active partners
                        </p>
                      </div>
                      <MapPin className="w-10 h-10 text-orange-600" />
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
                    {Object.entries(stats.byStatus).map(([status, count]) => {
                      const percentage = getPercentage(count, stats.total)
                      const statusColors: Record<string, string> = {
                        'Pending': 'bg-gray-500',
                        'Picked Up': 'bg-blue-500',
                        'In Transit': 'bg-purple-500',
                        'Out for Delivery': 'bg-cyan-500',
                        'Delivered': 'bg-green-500',
                        'Failed Delivery': 'bg-red-500',
                        'Returned': 'bg-orange-500',
                      }
                      const color = statusColors[status] || 'bg-gray-500'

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
                              className={`${color} h-2.5 rounded-full transition-all duration-300`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Top Carriers */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    Top 5 Carriers by Delivery Count
                  </h3>
                  <div className="space-y-4">
                    {topCarriers.map(([carrier, data], index) => {
                      const percentage = getPercentage(data.count, maxCarrierCount)

                      return (
                        <div key={carrier} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-gray-900">
                                #{index + 1} {carrier}
                              </span>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-green-600">
                                {data.count} deliveries
                              </p>
                              <p className="text-xs text-gray-500">
                                {data.packages} packages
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
                            Weight: {data.weight.toFixed(1)} lbs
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
                          Average Packages per Delivery: {avgPackages.toFixed(1)}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Typical package count across all deliveries
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {activeDeliveries} Active Deliveries
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Currently in transit or out for delivery
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Top Carrier: {topCarriers[0]?.[0] || 'N/A'}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          {topCarriers[0]?.[1]?.count || 0} deliveries, {topCarriers[0]?.[1]?.packages || 0} packages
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


