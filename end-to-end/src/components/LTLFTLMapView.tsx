import React, { useState } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup, Line } from 'react-simple-maps'
import { Truck, Package } from 'lucide-react'
import type { LTLFTLShipment, OutboundShipmentStatus } from '@/types/outbound'
import { LTLFTLPanel } from './LTLFTLPanel'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

interface LTLFTLMapViewProps {
  shipments: LTLFTLShipment[]
  selectedShipment: LTLFTLShipment | null
  onShipmentSelect: (shipment: LTLFTLShipment | null) => void
  filterType: 'all' | 'LTL' | 'FTL'
  onFilterTypeChange: (type: 'all' | 'LTL' | 'FTL') => void
  filterStatus: 'all' | OutboundShipmentStatus
  onFilterStatusChange: (status: 'all' | OutboundShipmentStatus) => void
  stats: {
    total: number
    ltl: number
    ftl: number
    inTransit: number
    atHub: number
    delivered: number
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

// 获取运输类型颜色
const getTypeColor = (type: 'LTL' | 'FTL'): string => {
  return type === 'LTL' ? '#3B82F6' : '#1e40af'
}

export function LTLFTLMapView({
  shipments,
  selectedShipment,
  onShipmentSelect,
  filterType,
  onFilterTypeChange,
  filterStatus,
  onFilterStatusChange,
  stats,
}: LTLFTLMapViewProps) {
  const [tooltipContent, setTooltipContent] = useState('')

  return (
    <div className="flex-1 relative bg-gradient-to-br from-blue-50 to-slate-100">
      {/* Top Title */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20">
        <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold text-gray-900">LTL/FTL Shipments</h2>
          <p className="text-sm text-gray-600 mt-1">
            {shipments.length} of {stats.total} shipments
          </p>
        </div>
      </div>

      {/* Type Filter Buttons - Top Right */}
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <button
          onClick={() => onFilterTypeChange(filterType === 'LTL' ? 'all' : 'LTL')}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md transition-all ${
            filterType === 'LTL' 
              ? 'bg-blue-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Truck className="w-4 h-4" />
          <span className="text-sm font-medium">LTL</span>
          <span className="text-xs opacity-75">{stats.ltl}</span>
        </button>
        <button
          onClick={() => onFilterTypeChange(filterType === 'FTL' ? 'all' : 'FTL')}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md transition-all ${
            filterType === 'FTL' 
              ? 'bg-blue-800 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Package className="w-4 h-4" />
          <span className="text-sm font-medium">FTL</span>
          <span className="text-xs opacity-75">{stats.ftl}</span>
        </button>
      </div>

      {/* Status Filter Buttons - Bottom Right (above Legend) */}
      <div className="absolute bottom-60 right-4 z-10 flex flex-col gap-2">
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
          onClick={() => onFilterStatusChange(filterStatus === 'At Hub' ? 'all' : 'At Hub')}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md transition-all ${
            filterStatus === 'At Hub' 
              ? 'bg-blue-500 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-sm font-medium">At Hub</span>
          <span className="text-xs opacity-75">{stats.atHub}</span>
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
          {shipments.map((shipment) => {
            const originCoords = shipment.originWarehouse.coordinates
            const destCoords = shipment.destinationHub?.coordinates || shipment.finalDestination?.coordinates
            const currentCoords = shipment.currentLocation?.coordinates
            
            // 如果运输中且有当前位置，绘制到当前位置；否则绘制到目的地
            const toCoords = (shipment.status === 'In Transit' || shipment.status === 'Out for Delivery') && currentCoords
              ? currentCoords
              : destCoords
            
            if (!toCoords) return null

            const isSelected = selectedShipment?.id === shipment.id
            const color = isSelected ? '#8B5CF6' : getStatusColor(shipment.status)
            
            return (
              <Line
                key={`route-${shipment.id}`}
                from={originCoords}
                to={toCoords}
                stroke={color}
                strokeWidth={isSelected ? 3 : 2}
                strokeLinecap="round"
                opacity={shipment.status === 'Delivered' ? 0.5 : 0.7}
                style={{ pointerEvents: 'none' }}
              />
            )
          })}

          {/* Shipment Markers */}
          {shipments.map((shipment) => {
            const isSelected = selectedShipment?.id === shipment.id
            const statusColor = getStatusColor(shipment.status)
            const typeColor = getTypeColor(shipment.type)
            
            return (
              <React.Fragment key={shipment.id}>
                {/* Origin Warehouse */}
                <Marker
                  coordinates={shipment.originWarehouse.coordinates}
                  onClick={() => onShipmentSelect(isSelected ? null : shipment)}
                  onMouseEnter={() => setTooltipContent(`${shipment.shipmentNumber} - ${shipment.originWarehouse.name}`)}
                  onMouseLeave={() => setTooltipContent('')}
                >
                  <g transform="translate(-12, -12)">
                    {isSelected && (
                      <circle r="12" fill={typeColor} opacity={0.3}>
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
                      fill={typeColor}
                      stroke="white"
                      strokeWidth="2"
                      style={{ cursor: 'pointer' }}
                    />
                    <text textAnchor="middle" y="4" fontSize="12" fill="white">🏭</text>
                  </g>
                </Marker>

                {/* Current Location (if in transit) */}
                {(shipment.status === 'In Transit' || shipment.status === 'Out for Delivery') && shipment.currentLocation && (
                  <Marker
                    coordinates={shipment.currentLocation.coordinates}
                    onClick={() => onShipmentSelect(isSelected ? null : shipment)}
                    onMouseEnter={() => setTooltipContent(`${shipment.shipmentNumber} - ${shipment.currentLocation?.city}`)}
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
                      <text textAnchor="middle" y="4" fontSize="14" fill="white">🚛</text>
                    </g>
                  </Marker>
                )}

                {/* Destination Hub */}
                {shipment.destinationHub && (
                  <Marker
                    coordinates={shipment.destinationHub.coordinates}
                    onClick={() => onShipmentSelect(isSelected ? null : shipment)}
                    onMouseEnter={() => setTooltipContent(`${shipment.shipmentNumber} - ${shipment.destinationHub?.name}`)}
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
                      <text textAnchor="middle" y="4" fontSize="12" fill="white">🏢</text>
                    </g>
                  </Marker>
                )}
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

      {/* Selected Shipment Panel */}
      {selectedShipment && (
        <div className="absolute bottom-4 left-4 z-20">
          <LTLFTLPanel
            shipment={selectedShipment}
            position="bottom-left"
            onClose={() => onShipmentSelect(null)}
          />
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 text-sm">
        <h4 className="font-semibold text-gray-900 mb-3">Legend</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-base">🏭</span>
            <span className="text-gray-700">Origin (Warehouse)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-base">🚛</span>
            <span className="text-gray-700">Current Location</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-base">🏢</span>
            <span className="text-gray-700">Destination (Hub)</span>
          </div>
        </div>
        
        <div className="mt-4 pt-3 border-t border-gray-200">
          <h5 className="font-semibold text-gray-900 mb-2 text-xs">Status</h5>
          <div className="space-y-1.5">
            {[
              { status: 'In Transit', color: '#F59E0B' },
              { status: 'At Hub', color: '#3B82F6' },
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
          <h5 className="font-semibold text-gray-900 mb-2 text-xs">Type</h5>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#3B82F6' }} />
              <span className="text-gray-600 text-xs">LTL</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#1e40af' }} />
              <span className="text-gray-600 text-xs">FTL</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
