import React from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup, Line } from 'react-simple-maps'
import { Card, CardContent } from '@/components/ui/Card'
import { Truck, MapPin, Package, Search, X, TrendingUp, Clock } from 'lucide-react'
import type { LTLFTLShipment } from '@/types/outbound'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

interface LTLFTLMapViewProps {
  shipments: LTLFTLShipment[]
  selectedShipmentId?: string
  onShipmentSelect: (id: string | null) => void
  filterType: 'all' | 'LTL' | 'FTL'
  onFilterTypeChange: (type: 'all' | 'LTL' | 'FTL') => void
  filterStatus: string
  onFilterStatusChange: (status: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  stats: {
    total: number
    byType: Record<string, number>
    byStatus: Record<string, number>
  }
}

export function LTLFTLMapView({
  shipments,
  selectedShipmentId,
  onShipmentSelect,
  filterType,
  onFilterTypeChange,
  filterStatus,
  onFilterStatusChange,
  searchQuery,
  onSearchChange,
  stats,
}: LTLFTLMapViewProps) {
  const selectedShipment = shipments.find(s => s.id === selectedShipmentId)

  // 获取状态颜色
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'Preparing': '#9ca3af',
      'In Transit': '#3b82f6',
      'At Hub': '#8b5cf6',
      'Out for Delivery': '#06b6d4',
      'Delivered': '#22c55e',
      'Delayed': '#ef4444',
      'Exception': '#f97316',
    }
    return colors[status] || '#6b7280'
  }

  // 获取类型颜色
  const getTypeColor = (type: string) => {
    return type === 'FTL' ? '#10b981' : '#3b82f6'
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
              placeholder="Search by Shipment Number, PRO, or Carrier..."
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
              Found {shipments.length} shipment{shipments.length !== 1 ? 's' : ''}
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

          {/* Shipment Routes and Markers */}
          {shipments.map((shipment) => {
            const color = getStatusColor(shipment.status)
            const isSelected = shipment.id === selectedShipmentId
            
            // Draw route from origin to destination
            const routeLine = shipment.originWarehouse && shipment.destinationHub ? (
              <Line
                from={shipment.originWarehouse.coordinates}
                to={shipment.destinationHub.coordinates}
                stroke={color}
                strokeWidth={isSelected ? 2.5 : 1.5}
                strokeLinecap="round"
                strokeDasharray="5,3"
                opacity={0.6}
              />
            ) : null

            return (
              <React.Fragment key={shipment.id}>
                {routeLine}
                
                {/* Origin Marker */}
                {shipment.originWarehouse && (
                  <Marker coordinates={shipment.originWarehouse.coordinates}>
                    <circle
                      r={6}
                      fill={getTypeColor(shipment.type)}
                      stroke="#fff"
                      strokeWidth={1.5}
                      opacity={0.7}
                    />
                  </Marker>
                )}
                
                {/* Current Location Marker (if in transit) */}
                {shipment.currentLocation && (
                  <Marker
                    coordinates={shipment.currentLocation.coordinates}
                    onClick={() => onShipmentSelect(shipment.id)}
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
                      <Truck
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
                {shipment.destinationHub && (
                  <Marker coordinates={shipment.destinationHub.coordinates}>
                    <circle
                      r={6}
                      fill="#ef4444"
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
        <h3 className="text-sm font-semibold text-gray-900 mb-3">LTL/FTL Shipments Summary</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-blue-600" />
              <span className="text-xs text-gray-600">Total Shipments</span>
            </div>
            <span className="text-sm font-bold text-blue-600">
              {stats.total}
            </span>
          </div>

          {/* Type Distribution */}
          <div className="pt-2 border-t border-gray-200">
            <p className="text-xs font-semibold text-gray-700 mb-2">By Type</p>
            <div className="space-y-1.5">
              {Object.entries(stats.byType).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">{type}</span>
                  <span className="font-medium text-gray-900">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Type Filter */}
        <div className="mt-4 pt-3 border-t border-gray-200">
          <p className="text-xs font-semibold text-gray-700 mb-2">Filter by Type</p>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => onFilterTypeChange('all')}
              className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                filterType === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({stats.total})
            </button>
            <button
              onClick={() => onFilterTypeChange('LTL')}
              className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                filterType === 'LTL'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              LTL ({stats.byType['LTL'] || 0})
            </button>
            <button
              onClick={() => onFilterTypeChange('FTL')}
              className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                filterType === 'FTL'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              FTL ({stats.byType['FTL'] || 0})
            </button>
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
          {['In Transit', 'At Hub', 'Out for Delivery', 'Delivered', 'Delayed'].map((status) => (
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

      {/* Selected Shipment Detail Panel - Left Side */}
      {selectedShipment && (
        <div className="absolute top-4 left-4 z-10 w-96">
          <Card className="bg-white/95 backdrop-blur-sm shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Truck className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-bold text-gray-900">
                      {selectedShipment.shipmentNumber}
                    </h3>
                  </div>
                  <p className="text-xs text-gray-600">{selectedShipment.id}</p>
                </div>
                <button
                  onClick={() => onShipmentSelect(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                {/* Type and Status */}
                <div className="flex items-center gap-2">
                  <span 
                    className="px-3 py-1 text-xs font-semibold rounded-full"
                    style={{ 
                      backgroundColor: `${getTypeColor(selectedShipment.type)}20`,
                      color: getTypeColor(selectedShipment.type)
                    }}
                  >
                    {selectedShipment.type}
                  </span>
                  <span 
                    className="px-3 py-1 text-xs font-semibold rounded-full"
                    style={{ 
                      backgroundColor: `${getStatusColor(selectedShipment.status)}20`,
                      color: getStatusColor(selectedShipment.status)
                    }}
                  >
                    {selectedShipment.status}
                  </span>
                </div>

                {/* Carrier and PRO */}
                <div className="bg-blue-50 p-3 rounded">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-gray-600">Carrier</p>
                      <p className="font-medium text-gray-900">{selectedShipment.carrier}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">PRO Number</p>
                      <p className="font-medium text-gray-900">{selectedShipment.proNumber}</p>
                    </div>
                  </div>
                </div>

                {/* Route Info */}
                <div className="bg-gray-50 p-3 rounded">
                  <div className="space-y-2 text-xs">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-gray-600">Origin</p>
                        <p className="font-medium text-gray-900">
                          {selectedShipment.originWarehouse.name}
                        </p>
                        <p className="text-gray-500">
                          {selectedShipment.originWarehouse.city}, {selectedShipment.originWarehouse.state}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3 h-3 text-red-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-gray-600">Destination</p>
                        <p className="font-medium text-gray-900">
                          {selectedShipment.destinationHub?.name || 'N/A'}
                        </p>
                        <p className="text-gray-500">
                          {selectedShipment.destinationHub?.city || 'N/A'}, {selectedShipment.destinationHub?.state || 'N/A'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Current Location */}
                {selectedShipment.currentLocation && (
                  <div className="bg-purple-50 p-2 rounded">
                    <p className="text-xs text-gray-600 mb-1">Current Location</p>
                    <p className="text-sm font-medium text-gray-900">
                      {selectedShipment.currentLocation.city}, {selectedShipment.currentLocation.state}
                    </p>
                    <p className="text-xs text-gray-500">
                      {selectedShipment.currentLocation?.timestamp ? new Date(selectedShipment.currentLocation.timestamp).toLocaleString() : 'N/A'}
                    </p>
                  </div>
                )}

                {/* Shipment Details */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white p-2 rounded border border-gray-200">
                    <p className="text-xs text-gray-600">Pallets</p>
                    <p className="text-lg font-bold text-gray-900">{selectedShipment.pallets}</p>
                  </div>
                  <div className="bg-white p-2 rounded border border-gray-200">
                    <p className="text-xs text-gray-600">Weight</p>
                    <p className="text-lg font-bold text-gray-900">{selectedShipment.weight?.toLocaleString() || '0'} lbs</p>
                  </div>
                  <div className="bg-white p-2 rounded border border-gray-200">
                    <p className="text-xs text-gray-600">Volume</p>
                    <p className="text-sm font-bold text-gray-900">{selectedShipment.volume} cu.ft</p>
                  </div>
                  <div className="bg-white p-2 rounded border border-gray-200">
                    <p className="text-xs text-gray-600">Packages</p>
                    <p className="text-sm font-bold text-gray-900">{selectedShipment.totalPackages}</p>
                  </div>
                </div>

                {/* ETA and Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-gray-600" />
                      <span className="text-gray-600">ETA</span>
                    </div>
                    <span className="font-medium text-gray-900">
                      {selectedShipment.estimatedArrival ? new Date(selectedShipment.estimatedArrival).toLocaleString() : 'N/A'}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-gray-900">{selectedShipment.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${selectedShipment.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Related Sales Orders */}
                {selectedShipment.salesOrderIds && selectedShipment.salesOrderIds.length > 0 && (
                  <div className="pt-3 border-t border-gray-200">
                    <p className="text-xs font-semibold text-gray-700 mb-2">
                      Related Sales Orders ({selectedShipment.salesOrderCount})
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {selectedShipment.salesOrderIds.map(soId => (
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
