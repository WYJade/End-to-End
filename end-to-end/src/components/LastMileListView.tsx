import React from 'react'
import { Truck, MapPin, Calendar, Package, User, TrendingUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { LastMileDelivery, OutboundShipmentStatus } from '@/types/outbound'
import { formatDate } from '@/lib/utils'

interface LastMileListViewProps {
  deliveries: LastMileDelivery[]
  selectedDelivery: LastMileDelivery | null
  onDeliverySelect: (delivery: LastMileDelivery | null) => void
  filterStatus: 'all' | OutboundShipmentStatus
  onFilterStatusChange: (status: 'all' | OutboundShipmentStatus) => void
  filterCarrier: 'all' | string
  onFilterCarrierChange: (carrier: 'all' | string) => void
  carriers: string[]
  stats: {
    total: number
    pending: number
    inTransit: number
    outForDelivery: number
    delivered: number
    carrierStats: Record<string, number>
  }
}

// 获取状态 Badge 变体
const getStatusVariant = (status: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
  switch (status) {
    case 'Delivered':
      return 'default' // green
    case 'In Transit':
    case 'Out for Delivery':
      return 'secondary' // yellow/orange
    case 'Exception':
      return 'destructive' // red
    default:
      return 'outline' // gray
  }
}

// 获取承运商颜色
const getCarrierColor = (carrier: string): string => {
  const colors: Record<string, string> = {
    'UPS': 'bg-yellow-700 text-white',
    'FedEx': 'bg-purple-700 text-white',
    'Amazon Logistics': 'bg-orange-500 text-white',
    'USPS': 'bg-blue-700 text-white',
    'DHL eCommerce': 'bg-red-600 text-white',
  }
  return colors[carrier] || 'bg-gray-600 text-white'
}

export function LastMileListView({
  deliveries,
  selectedDelivery,
  onDeliverySelect,
  filterStatus,
  onFilterStatusChange,
  filterCarrier,
  onFilterCarrierChange,
  carriers,
  stats,
}: LastMileListViewProps) {
  return (
    <div className="flex-1 overflow-auto p-6 bg-gray-50">
      {/* Header with Stats and Filters */}
      <div className="mb-6 bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Last Mile Deliveries</h2>
            <p className="text-sm text-gray-600 mt-1">
              Showing <span className="font-semibold text-gray-900">{deliveries.length}</span> of {stats.total} deliveries
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="space-y-3">
          {/* Carrier Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-600 font-medium">Carrier:</span>
            <button
              onClick={() => onFilterCarrierChange('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filterCarrier === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Carriers
              <span className="ml-1.5 opacity-75">({stats.total})</span>
            </button>
            {carriers.map((carrier) => (
              <button
                key={carrier}
                onClick={() => onFilterCarrierChange(carrier)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  filterCarrier === carrier
                    ? getCarrierColor(carrier)
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {carrier}
                <span className="ml-1.5 opacity-75">({stats.carrierStats[carrier] || 0})</span>
              </button>
            ))}
          </div>
          
          {/* Status Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-600 font-medium">Status:</span>
            {(['all', 'Pending', 'In Transit', 'Out for Delivery', 'Delivered'] as const).map((status) => (
              <button
                key={status}
                onClick={() => onFilterStatusChange(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  filterStatus === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status === 'all' ? 'All Status' : status}
                <span className="ml-1.5 opacity-75">
                  ({status === 'all' ? stats.total : 
                    status === 'Pending' ? stats.pending :
                    status === 'In Transit' ? stats.inTransit :
                    status === 'Out for Delivery' ? stats.outForDelivery : stats.delivered})
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Deliveries Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
        {deliveries.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <Truck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No deliveries found</p>
            <p className="text-gray-500 text-sm mt-2">Try adjusting your filters</p>
          </div>
        ) : (
          deliveries.map((delivery) => {
            const isSelected = selectedDelivery?.id === delivery.id

            return (
              <Card
                key={delivery.id}
                className={`hover:shadow-lg transition-all cursor-pointer ${
                  isSelected ? 'ring-2 ring-blue-500 shadow-lg' : ''
                }`}
                onClick={() => onDeliverySelect(isSelected ? null : delivery)}
              >
                <CardContent className="p-5">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-green-50">
                        <Truck className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{delivery.deliveryNumber}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${getCarrierColor(delivery.carrier)}`}>
                            {delivery.carrier}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Badge variant={getStatusVariant(delivery.status)}>
                      {delivery.status}
                    </Badge>
                  </div>

                  {/* Route Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-blue-600 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500">From Hub</p>
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {delivery.originHub.name}
                        </p>
                        <p className="text-xs text-gray-600">
                          {delivery.originHub.city}, {delivery.originHub.state}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-green-600 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500">To Customer</p>
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {delivery.destination.name}
                        </p>
                        <p className="text-xs text-gray-600 truncate">
                          {delivery.destination.address}
                        </p>
                        <p className="text-xs text-gray-600">
                          {delivery.destination.city}, {delivery.destination.state} {delivery.destination.zipCode}
                        </p>
                      </div>
                    </div>

                    {delivery.currentLocation && (delivery.status === 'In Transit' || delivery.status === 'Out for Delivery') && (
                      <div className="flex items-start gap-2">
                        <Truck className="w-4 h-4 text-orange-600 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-500">Current Location</p>
                          <p className="text-sm font-medium text-gray-900">
                            {delivery.currentLocation.city}, {delivery.currentLocation.state}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  {delivery.progress !== undefined && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600">Progress</span>
                        <span className="text-xs font-semibold text-gray-900">{delivery.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full transition-all"
                          style={{ width: `${delivery.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Delivery Info */}
                  <div className="space-y-2 mb-3 pb-3 border-t border-gray-100 pt-3">
                    {delivery.driverName && (
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <User className="w-3.5 h-3.5" />
                        <span>Driver: <span className="font-medium text-gray-900">{delivery.driverName}</span></span>
                      </div>
                    )}
                    {delivery.vehicleNumber && (
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Truck className="w-3.5 h-3.5" />
                        <span>Vehicle: <span className="font-medium text-gray-900">{delivery.vehicleNumber}</span></span>
                      </div>
                    )}
                  </div>

                  {/* Stats Row */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <Package className="w-3.5 h-3.5" />
                        <span>{delivery.packages} pkg{delivery.packages !== 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>{delivery.weight} lbs</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Calendar className="w-3.5 h-3.5" />
                      {delivery.actualDelivery ? (
                        <span className="text-green-600 font-medium">
                          Delivered: {formatDate(delivery.actualDelivery)}
                        </span>
                      ) : delivery.estimatedDelivery ? (
                        <span>ETA: {formatDate(delivery.estimatedDelivery)}</span>
                      ) : null}
                    </div>
                  </div>

                  {/* Tracking Number */}
                  {delivery.trackingNumber && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-500">
                        Tracking: <span className="font-mono text-gray-900">{delivery.trackingNumber}</span>
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}
