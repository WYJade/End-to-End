import React from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup, Line } from 'react-simple-maps'
import { Card, CardContent } from '@/components/ui/Card'
import { Package, MapPin, Search, X, TrendingUp, Clock, User, Truck } from 'lucide-react'
import type { LastMileDelivery } from '@/types/outbound'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

interface LastMileMapViewProps {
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

export function LastMileMapView({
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
}: LastMileMapViewProps) {
  const selectedDelivery = deliveries.find(d => d.id === selectedDeliveryId)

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

  return (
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
          {searchQuery && (
            <div className="mt-2 text-xs text-gray-600">
              Found {deliveries.length} deliver{deliveries.length !== 1 ? 'ies' : 'y'}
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
          {deliveries.map((delivery) => {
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
                    onClick={() => onDeliverySelect(delivery.id)}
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
              onClick={() => onFilterCarrierChange('all')}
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
                onClick={() => onFilterCarrierChange(carrier)}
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
              onClick={() => onFilterStatusChange('all')}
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
                onClick={() => onFilterStatusChange(status)}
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
                  onClick={() => onDeliverySelect(null)}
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
  )
}
