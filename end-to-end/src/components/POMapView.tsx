import React from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup, Line } from 'react-simple-maps'
import { Card, CardContent } from '@/components/ui/Card'
import { Package, MapPin, TrendingUp, AlertCircle, Search, X, Ship, Container, Building2 } from 'lucide-react'
import type { PO, Shipment } from '@/types'
import { mockShipments } from '@/data/mockData'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

interface POMapViewProps {
  pos: PO[]
  selectedPOId?: string
  onPOSelect: (id: string | null) => void
  filterStatus: string
  onFilterStatusChange: (status: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  stats: {
    totalPOs: number
    totalValue: number
    totalQuantity: number
    byStatus: Record<string, number>
  }
}

export function POMapView({
  pos,
  selectedPOId,
  onPOSelect,
  filterStatus,
  onFilterStatusChange,
  searchQuery,
  onSearchChange,
  stats,
}: POMapViewProps) {
  const selectedPO = pos.find(po => po.id === selectedPOId)
  
  // 获取关联的 Shipment 数据
  const getRelatedShipment = (po: PO): Shipment | undefined => {
    if (!po.shipmentId) return undefined
    return mockShipments.find(ship => ship.id === po.shipmentId)
  }
  
  const relatedShipment = selectedPO ? getRelatedShipment(selectedPO) : undefined

  // 获取状态颜色
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'Draft': '#9ca3af',
      'Confirmed': '#3b82f6',
      'Ready': '#8b5cf6',
      'Shipped': '#10b981',
      'In Transit': '#06b6d4',
      'Arrived': '#84cc16',
      'Delivered': '#22c55e',
      'Completed': '#14b8a6',
      'Cancelled': '#ef4444',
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
              placeholder="Search by PO Number or Supplier..."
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
              Found {pos.length} PO{pos.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>
      </div>

      {/* Map Component */}
      <ComposableMap
        projection="geoMercator"
        className="w-full h-full"
        projectionConfig={{
          scale: 180,
          center: [30, 20]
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

          {/* PO Markers with Routes */}
          {pos.map((po) => {
            if (!po.location) return null
            
            const color = getStatusColor(po.status)
            const isSelected = po.id === selectedPOId
            
            // Draw route from origin to destination if available
            const routeLines = po.location.origin && po.location.destination ? (
              <Line
                from={po.location.origin.coordinates}
                to={po.location.destination.coordinates}
                stroke={color}
                strokeWidth={isSelected ? 2 : 1}
                strokeLinecap="round"
                strokeDasharray="4,2"
                opacity={0.5}
              />
            ) : null

            return (
              <React.Fragment key={po.id}>
                {routeLines}
                
                {/* Origin Marker */}
                {po.location.origin && (
                  <Marker coordinates={po.location.origin.coordinates}>
                    <circle
                      r={5}
                      fill={color}
                      stroke="#fff"
                      strokeWidth={1.5}
                      opacity={0.8}
                    />
                  </Marker>
                )}
                
                {/* Destination Marker */}
                {po.location.destination && (
                  <Marker
                    coordinates={po.location.destination.coordinates}
                    onClick={() => onPOSelect(po.id)}
                    style={{ cursor: 'pointer' }}
                  >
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
                  </Marker>
                )}
              </React.Fragment>
            )
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* Statistics Overlay - Top Right */}
      <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 w-80">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Purchase Orders Summary</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-blue-600" />
              <span className="text-xs text-gray-600">Total POs</span>
            </div>
            <span className="text-sm font-bold text-blue-600">
              {stats.totalPOs}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-xs text-gray-600">Total Value</span>
            </div>
            <span className="text-sm font-bold text-green-600">
              ${(stats.totalValue / 1000).toFixed(0)}K
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-gray-600">Total Quantity</span>
            </div>
            <span className="text-sm font-bold text-purple-600">
              {stats.totalQuantity.toLocaleString()}
            </span>
          </div>

          {/* Status Filter Buttons */}
          <div className="pt-3 border-t border-gray-200">
            <p className="text-xs font-semibold text-gray-700 mb-2">Filter by Status</p>
            <div className="flex flex-wrap gap-1">
              <button
                onClick={() => onFilterStatusChange('all')}
                className={`px-2 py-1 text-xs rounded ${
                  filterStatus === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All ({stats.totalPOs})
              </button>
              {Object.entries(stats.byStatus).map(([status, count]) => (
                <button
                  key={status}
                  onClick={() => onFilterStatusChange(status)}
                  className={`px-2 py-1 text-xs rounded ${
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
      </div>

      {/* Legend - Bottom Right */}
      <div className="absolute bottom-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4">
        <h3 className="text-xs font-semibold text-gray-900 mb-2">Status</h3>
        <div className="space-y-1.5">
          {['Draft', 'Confirmed', 'Ready', 'Shipped', 'In Transit', 'Delivered'].map((status) => (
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

      {/* Selected PO Detail Panel - Left Side */}
      {selectedPO && (
        <div className="absolute top-4 left-4 z-10 w-96">
          <Card className="bg-white/95 backdrop-blur-sm shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{selectedPO.poNumber}</h3>
                  <p className="text-sm text-gray-600">{selectedPO.supplier}</p>
                  {selectedPO.location?.destination && (
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {selectedPO.location.destination.locationName}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => onPOSelect(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Status</span>
                  <span 
                    className="px-2 py-1 text-xs font-semibold rounded"
                    style={{ 
                      backgroundColor: `${getStatusColor(selectedPO.status)}20`,
                      color: getStatusColor(selectedPO.status)
                    }}
                  >
                    {selectedPO.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Value</span>
                  <span className="text-lg font-bold text-green-600">
                    ${(selectedPO.totalValue / 1000).toFixed(1)}K
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-600">Quantity</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {selectedPO.quantity.toLocaleString()}
                  </p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-600">Items</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {selectedPO.items.length} SKUs
                  </p>
                </div>
              </div>

              <div className="text-xs text-gray-600 space-y-1 mb-3">
                <div className="flex justify-between">
                  <span>Created:</span>
                  <span className="font-medium text-gray-900">
                    {new Date(selectedPO.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>ETA:</span>
                  <span className="font-medium text-gray-900">
                    {new Date(selectedPO.eta).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {selectedPO.location?.origin && selectedPO.location?.destination && (
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-700 mb-2">Route</p>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="flex-1">
                      <p className="text-gray-600">From</p>
                      <p className="font-medium text-gray-900">{selectedPO.location.origin.locationName}</p>
                    </div>
                    <div className="text-gray-400">→</div>
                    <div className="flex-1 text-right">
                      <p className="text-gray-600">To</p>
                      <p className="font-medium text-gray-900">{selectedPO.location.destination.locationName}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Related Shipment Info */}
              {relatedShipment && (
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1">
                    <Ship className="w-3 h-3" />
                    Shipment Details
                  </p>
                  <div className="space-y-2">
                    <div className="bg-blue-50 p-2 rounded">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-gray-600">Shipment #</span>
                        <span className="font-semibold text-blue-600">{relatedShipment.shipmentNumber}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-600">
                        <Container className="w-3 h-3" />
                        <span>{relatedShipment.containerNo}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="text-gray-600">Vessel</p>
                        <p className="font-medium text-gray-900 truncate" title={relatedShipment.vessel}>
                          {relatedShipment.vessel}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Voyage</p>
                        <p className="font-medium text-gray-900">{relatedShipment.voyage}</p>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-2 rounded">
                      <p className="text-xs text-gray-600 mb-1">Status</p>
                      <p className="text-xs font-semibold text-cyan-600">{relatedShipment.currentStatus}</p>
                    </div>

                    <div className="text-xs">
                      <p className="text-gray-600">ETD - ETA</p>
                      <p className="font-medium text-gray-900">
                        {new Date(relatedShipment.route.etd).toLocaleDateString()} - {new Date(relatedShipment.route.eta).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* PO List Panel - Bottom */}
      <div className="absolute bottom-4 left-4 right-4 z-10 max-h-48">
        <Card className="bg-white/95 backdrop-blur-sm shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Package className="w-4 h-4 text-blue-600" />
                Purchase Orders ({pos.length})
              </h3>
              {searchQuery && (
                <span className="text-xs text-gray-600">
                  Filtered: {pos.length} of {stats.totalPOs}
                </span>
              )}
            </div>
            
            <div className="overflow-x-auto">
              <div className="flex gap-3">
                {pos.length === 0 ? (
                  <div className="w-full text-center py-4 text-sm text-gray-500">
                    No POs found
                  </div>
                ) : (
                  pos.map((po) => {
                    const isSelected = po.id === selectedPOId
                    const statusColor = getStatusColor(po.status)
                    const shipment = getRelatedShipment(po)
                    
                    return (
                      <div
                        key={po.id}
                        onClick={() => onPOSelect(po.id)}
                        className={`flex-shrink-0 w-64 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                          isSelected 
                            ? 'border-blue-500 bg-blue-50' 
                            : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-900 truncate">{po.poNumber}</p>
                            <p className="text-xs text-gray-600 truncate">{po.supplier}</p>
                          </div>
                          <span 
                            className="px-2 py-0.5 text-xs font-semibold rounded-full flex-shrink-0 ml-2"
                            style={{ 
                              backgroundColor: `${statusColor}20`,
                              color: statusColor
                            }}
                          >
                            {po.status}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                          <div>
                            <p className="text-gray-600">Value</p>
                            <p className="font-semibold text-green-600">${(po.totalValue / 1000).toFixed(1)}K</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Qty</p>
                            <p className="font-semibold text-gray-900">{po.quantity.toLocaleString()}</p>
                          </div>
                        </div>

                        {shipment && (
                          <div className="pt-2 border-t border-gray-200">
                            <div className="flex items-center gap-1 text-xs text-gray-600">
                              <Container className="w-3 h-3" />
                              <span className="truncate">{shipment.containerNo}</span>
                            </div>
                          </div>
                        )}

                        {po.location?.destination && (
                          <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                            <MapPin className="w-3 h-3 flex-shrink-0" />
                            <span className="truncate">{po.location.destination.locationName}</span>
                          </div>
                        )}
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

