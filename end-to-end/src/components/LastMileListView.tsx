import React from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Package, MapPin, Search, X, TrendingUp, Clock, User, Truck } from 'lucide-react'
import type { LastMileDelivery } from '@/types/outbound'

interface LastMileListViewProps {
  deliveries: LastMileDelivery[]
  selectedDeliveryId?: string
  onDeliverySelect: (id: string | null) => void
  filterCarrier: string
  onFilterCarrierChange: (carrier: string) => void
  filterStatus: string
  onFilterStatusChange: (status: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  stats: {
    total: number
    byCarrier: Record<string, number>
    byStatus: Record<string, number>
  }
}

export function LastMileListView({
  deliveries,
  selectedDeliveryId,
  onDeliverySelect,
  filterCarrier,
  onFilterCarrierChange,
  filterStatus,
  onFilterStatusChange,
  searchQuery,
  onSearchChange,
  stats,
}: LastMileListViewProps) {
  
  // 获取状态颜色
  const getStatusColor = (status: string) => {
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

  // 计算汇总数据
  const totalPackages = deliveries.reduce((sum, d) => sum + (d.packages || 0), 0)
  const totalWeight = deliveries.reduce((sum, d) => sum + (d.weight || 0), 0)

  return (
    <div className="h-full flex flex-col bg-gray-50">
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
                    {totalPackages}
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
                    {totalWeight.toFixed(1)}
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
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-10 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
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
            onClick={() => onFilterCarrierChange('all')}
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
              onClick={() => onFilterCarrierChange(carrier)}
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
            onClick={() => onFilterStatusChange('all')}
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
              onClick={() => onFilterStatusChange(status)}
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
          {deliveries.map((delivery) => {
            const statusColors = getStatusColor(delivery.status)
            const isSelected = delivery.id === selectedDeliveryId

            return (
              <Card 
                key={delivery.id} 
                className={`hover:shadow-lg transition-shadow cursor-pointer ${
                  isSelected ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => onDeliverySelect(delivery.id)}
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

        {deliveries.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No deliveries found for the selected filters.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
