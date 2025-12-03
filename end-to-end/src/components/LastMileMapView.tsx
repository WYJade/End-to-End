import React, { useState } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup, Line } from 'react-simple-maps'
import { Package, Truck, MapPin } from 'lucide-react'
import type { LastMileDelivery, OutboundShipmentStatus } from '@/types/outbound'
import { LastMilePanel } from './LastMilePanel'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

interface LastMileMapViewProps {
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

// 获取状态对应的颜色
const getStatusColor = (status: OutboundShipmentStatus): string => {
  const colorMap: Record<OutboundShipmentStatus, string> = {
    'Pending': '#9CA3AF',
    'In Transit': '#F59E0B',
    'At Hub': '#3B82F6',
    'Out for Delivery': '#FCD34D',
    'Delivered': '#10B981',
    'Exception': '#EF4444',
  }
  return colorMap[status] || '#9CA3AF'
}

// 获取承运商颜色
const getCarrierColor = (carrier: string): string => {
  const colors: Record<string, string> = {
    'UPS': '#351C15',
    'FedEx': '#4D148C',
    'Amazon Logistics': '#FF9900',
    'USPS': '#004B87',
    'DHL eCommerce': '#D40511',
  }
  return colors[carrier] || '#6B7280'
}

export function LastMileMapView({
  deliveries,
  selectedDelivery,
  onDeliverySelect,
  filterStatus,
  onFilterStatusChange,
  filterCarrier,
  onFilterCarrierChange,
  carriers,
  stats,
}: LastMileMapViewProps) {
  const [tooltipContent, setTooltipContent] = useState('')

  return (
    <div className="flex-1 relative bg-gradient-to-br from-green-50 to-slate-100">
      {/* Top Title */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20">
        <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold text-gray-900">Last Mile Deliveries</h2>
          <p className="text-sm text-gray-600 mt-1">
            {deliveries.length} of {stats.total} deliveries
          </p>
        </div>
      </div>

      {/* Carrier Filter Buttons - Top Right */}
      <div className="absolute top-4 right-4 z-10 flex gap-2 max-w-md flex-wrap justify-end">
        {carriers.slice(0, 3).map((carrier) => (
          <button
            key={carrier}
            onClick={() => onFilterCarrierChange(filterCarrier === carrier ? 'all' : carrier)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md transition-all text-xs ${
              filterCarrier === carrier 
                ? 'text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
            style={{
              backgroundColor: filterCarrier === carrier ? getCarrierColor(carrier) : undefined
            }}
          >
            <Truck className="w-3.5 h-3.5" />
            <span className="font-medium">{carrier}</span>
            <span className="opacity-75">{stats.carrierStats[carrier] || 0}</span>
          </button>
        ))}
      </div>

      {/* Status Filter Buttons - Right Side (Middle) */}
      <div className="absolute bottom-80 right-4 z-10 flex flex-col gap-2">
        <button
          onClick={() => onFilterStatusChange(filterStatus === 'Pending' ? 'all' : 'Pending')}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md transition-all ${
            filterStatus === 'Pending' 
              ? 'bg-gray-500 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <div className="w-3 h-3 rounded-full bg-gray-500" />
          <span className="text-sm font-medium">Pending</span>
          <span className="text-xs opacity-75">{stats.pending}</span>
        </button>
        
        <button
          onClick={() => onFilterStatusChange(filterStatus === 'In Transit' ? 'all' : 'In Transit')}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md transition-all ${
            filterStatus === 'In Transit' 
              ? 'bg-orange-500 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <div className="w-3 h-3 rounded-full bg-orange-500" />
          <span className="text-sm font-medium">In Transit</span>
          <span className="text-xs opacity-75">{stats.inTransit}</span>
        </button>
        
        <button
          onClick={() => onFilterStatusChange(filterStatus === 'Out for Delivery' ? 'all' : 'Out for Delivery')}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md transition-all ${
            filterStatus === 'Out for Delivery' 
              ? 'bg-yellow-400 text-gray-900' 
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <span className="text-sm font-medium">Out for Delivery</span>
          <span className="text-xs opacity-75">{stats.outForDelivery}</span>
        </button>
        
        <button
          onClick={() => onFilterStatusChange(filterStatus === 'Delivered' ? 'all' : 'Delivered')}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md transition-all ${
            filterStatus === 'Delivered' 
              ? 'bg-green-500 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-sm font-medium">Delivered</span>
          <span className="text-xs opacity-75">{stats.delivered}</span>
        </button>
      </div>

      {/* Map */}
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 150,
          center: [-98, 39]
        }}
        className="w-full h-full"
      >
        <ZoomableGroup>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#E5E7EB"
                  stroke="#D1D5DB"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: 'none' },
                    hover: { fill: '#D1D5DB', outline: 'none' },
                    pressed: { outline: 'none' },
                  }}
                />
              ))
            }
          </Geographies>

          {/* Routes */}
          {deliveries.map((delivery) => {
            const originCoords = delivery.originHub.coordinates
            const destCoords = delivery.destination.coordinates
            const currentCoords = delivery.currentLocation?.coordinates
            
            // 如果配送中且有当前位置，绘制到当前位置；否则绘制到目的地
            const toCoords = (delivery.status === 'In Transit' || delivery.status === 'Out for Delivery') && currentCoords
              ? currentCoords
              : destCoords
            
            const isSelected = selectedDelivery?.id === delivery.id
            const color = isSelected ? '#8B5CF6' : getStatusColor(delivery.status)
            
            return (
              <Line
                key={`route-${delivery.id}`}
                from={originCoords}
                to={toCoords}
                stroke={color}
                strokeWidth={isSelected ? 3 : 2}
                strokeLinecap="round"
                opacity={delivery.status === 'Delivered' ? 0.5 : 0.7}
                style={{ pointerEvents: 'none' }}
              />
            )
          })}

          {/* Delivery Markers */}
          {deliveries.map((delivery) => {
            const isSelected = selectedDelivery?.id === delivery.id
            const statusColor = getStatusColor(delivery.status)
            
            return (
              <React.Fragment key={delivery.id}>
                {/* Origin Hub */}
                <Marker
                  coordinates={delivery.originHub.coordinates}
                  onClick={() => onDeliverySelect(isSelected ? null : delivery)}
                  onMouseEnter={() => setTooltipContent(`${delivery.deliveryNumber} - ${delivery.originHub.name}`)}
                  onMouseLeave={() => setTooltipContent('')}
                >
                  <g transform="translate(-12, -12)">
                    {isSelected && (
                      <circle r="12" fill="#3B82F6" opacity={0.3}>
                        <animate
                          attributeName="r"
                          from="12"
                          to="20"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.5"
                          to="0"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                    <circle
                      r={isSelected ? '10' : '8'}
                      fill="#3B82F6"
                      stroke="white"
                      strokeWidth="2"
                      style={{ cursor: 'pointer' }}
                    />
                    <text textAnchor="middle" y="4" fontSize="12" fill="white">🏢</text>
                  </g>
                </Marker>

                {/* Current Location (if in transit or out for delivery) */}
                {(delivery.status === 'In Transit' || delivery.status === 'Out for Delivery') && delivery.currentLocation && (
                  <Marker
                    coordinates={delivery.currentLocation.coordinates}
                    onClick={() => onDeliverySelect(isSelected ? null : delivery)}
                    onMouseEnter={() => setTooltipContent(`${delivery.deliveryNumber} - ${delivery.currentLocation?.city}`)}
                    onMouseLeave={() => setTooltipContent('')}
                  >
                    <g transform="translate(-12, -12)">
                      <circle r="10" fill={statusColor} opacity={0.3}>
                        <animate
                          attributeName="r"
                          from="10"
                          to="18"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.6"
                          to="0"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle
                        r={isSelected ? '10' : '8'}
                        fill={statusColor}
                        stroke="white"
                        strokeWidth="2"
                        style={{ cursor: 'pointer' }}
                      />
                      <text textAnchor="middle" y="4" fontSize="14" fill="white">🚚</text>
                    </g>
                  </Marker>
                )}

                {/* Destination */}
                <Marker
                  coordinates={delivery.destination.coordinates}
                  onClick={() => onDeliverySelect(isSelected ? null : delivery)}
                  onMouseEnter={() => setTooltipContent(`${delivery.deliveryNumber} - ${delivery.destination.name}`)}
                  onMouseLeave={() => setTooltipContent('')}
                >
                  <g transform="translate(-12, -12)">
                    {isSelected && (
                      <circle r="12" fill={statusColor} opacity={0.3}>
                        <animate
                          attributeName="r"
                          from="12"
                          to="20"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.5"
                          to="0"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                    <circle
                      r={isSelected ? '10' : '8'}
                      fill={statusColor}
                      stroke="white"
                      strokeWidth="2"
                      style={{ cursor: 'pointer' }}
                    />
                    <text textAnchor="middle" y="4" fontSize="12" fill="white">📍</text>
                  </g>
                </Marker>
              </React.Fragment>
            )
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* Tooltip */}
      {tooltipContent && (
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm pointer-events-none shadow-xl z-10">
          {tooltipContent}
        </div>
      )}

      {/* Selected Delivery Panel */}
      {selectedDelivery && (
        <div className="absolute bottom-4 left-4 z-20">
          <LastMilePanel
            delivery={selectedDelivery}
            position="bottom-left"
            onClose={() => onDeliverySelect(null)}
          />
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 text-sm max-w-xs">
        <h4 className="font-semibold text-gray-900 mb-3">Legend</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-base">🏢</span>
            <span className="text-gray-700">Origin Hub</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-base">🚚</span>
            <span className="text-gray-700">Current Location</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-base">📍</span>
            <span className="text-gray-700">Customer Destination</span>
          </div>
        </div>
        
        <div className="mt-4 pt-3 border-t border-gray-200">
          <h5 className="font-semibold text-gray-900 mb-2 text-xs">Status</h5>
          <div className="space-y-1.5">
            {[
              { status: 'Pending', color: '#9CA3AF' },
              { status: 'In Transit', color: '#F59E0B' },
              { status: 'Out for Delivery', color: '#FCD34D' },
              { status: 'Delivered', color: '#10B981' },
            ].map(({ status, color }) => (
              <div key={status} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                <span className="text-gray-600 text-xs">{status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-200">
          <h5 className="font-semibold text-gray-900 mb-2 text-xs">Top Carriers</h5>
          <div className="space-y-1.5">
            {carriers.slice(0, 3).map((carrier) => (
              <div key={carrier} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getCarrierColor(carrier) }} />
                <span className="text-gray-600 text-xs">{carrier}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
