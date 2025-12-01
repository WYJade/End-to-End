import React from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup, Line } from 'react-simple-maps'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { X, AlertTriangle, Clock, DollarSign, TrendingDown, AlertCircle } from 'lucide-react'
import { mockShipments } from '@/data/mockData'
import type { ExceptionRecord } from '@/types/scope1'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

interface ExceptionMapProps {
  exceptions: ExceptionRecord[]
  selectedExceptionId?: string
  onSelectException?: (exceptionId: string | null) => void
}

// 获取异常位置信息
const getExceptionLocation = (exception: ExceptionRecord): { coordinates: [number, number], locationName: string } | null => {
  // 根据 referenceId 查找对应的 Shipment
  if (exception.referenceType === 'SHIPMENT' || exception.referenceType === 'CONTAINER') {
    const shipment = mockShipments.find(s => 
      s.id === exception.referenceId || 
      s.containerNo === exception.referenceId ||
      s.shipmentNumber === exception.referenceId
    )
    
    if (shipment) {
      // 根据异常类型确定位置
      if (exception.exceptionType === 'CUSTOMS_DELAY' || exception.exceptionType === 'CUSTOMS_HOLD') {
        // 清关异常：显示目的港位置
        const destPort = shipment.ports?.find(p => p.type === 'destination')
        if (destPort) {
          return {
            coordinates: getPortCoordinates(destPort.code),
            locationName: destPort.name
          }
        }
      } else if (exception.exceptionType === 'ETA_DELAY') {
        // ETA延误：显示起运港或中转港
        const originPort = shipment.ports?.[0]
        if (originPort) {
          return {
            coordinates: getPortCoordinates(originPort.code),
            locationName: originPort.name
          }
        }
      } else if (exception.exceptionType === 'DETENTION_RISK' || exception.exceptionType === 'DEMURRAGE_RISK') {
        // 滞箱费：显示目的港
        const destPort = shipment.ports?.find(p => p.type === 'destination')
        if (destPort) {
          return {
            coordinates: getPortCoordinates(destPort.code),
            locationName: destPort.name
          }
        }
      }
      
      // 默认：显示起运港
      const originPort = shipment.ports?.[0]
      if (originPort) {
        return {
          coordinates: getPortCoordinates(originPort.code),
          locationName: originPort.name
        }
      }
    }
  }
  
  return null
}

// 港口代码到坐标的映射
const getPortCoordinates = (portCode: string): [number, number] => {
  const portCoordinates: Record<string, [number, number]> = {
    'CNSZX': [113.88, 22.54],  // Shenzhen
    'CNSGH': [121.47, 31.23],  // Shanghai
    'CNNGB': [121.55, 29.87],  // Ningbo
    'HKHKG': [114.17, 22.32],  // Hong Kong
    'SGSIN': [103.85, 1.29],   // Singapore
    'JPTYO': [139.77, 35.65],  // Tokyo
    'USALAX': [-118.24, 33.74], // Los Angeles
    'USNYC': [-74.0, 40.7],    // New York
    'USHOU': [-95.36, 29.76],  // Houston
  }
  return portCoordinates[portCode] || [0, 0]
}

// 获取异常严重程度的颜色
const getSeverityColor = (severity: string): string => {
  switch (severity) {
    case 'Critical': return '#dc2626' // red-600
    case 'High': return '#ea580c'     // orange-600
    case 'Medium': return '#ca8a04'   // yellow-600
    case 'Low': return '#2563eb'      // blue-600
    default: return '#6b7280'         // gray-500
  }
}

// 获取异常类型图标
const getExceptionIcon = (type: string) => {
  switch (type) {
    case 'ETA_DELAY':
    case 'CUSTOMS_DELAY':
    case 'WAREHOUSE_DELAY':
      return Clock
    case 'DETENTION_RISK':
    case 'DEMURRAGE_RISK':
      return DollarSign
    case 'STOCK_OUT_RISK':
      return TrendingDown
    case 'CUSTOMS_HOLD':
      return AlertTriangle
    default:
      return AlertCircle
  }
}

// 格式化异常类型
const formatExceptionType = (type: string) => {
  return type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
}

export function ExceptionMap({ exceptions, selectedExceptionId, onSelectException }: ExceptionMapProps) {
  // 为每个异常添加位置信息
  const exceptionsWithLocation = exceptions
    .map(exc => ({
      ...exc,
      location: getExceptionLocation(exc)
    }))
    .filter(exc => exc.location !== null)

  const selectedException = exceptionsWithLocation.find(exc => exc.exceptionId === selectedExceptionId)

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-blue-50 to-slate-100">
      {/* Selected Exception Detail Card */}
      {selectedException && (
        <Card className="absolute top-4 left-4 z-20 w-80 shadow-2xl">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3">
                {React.createElement(getExceptionIcon(selectedException.exceptionType), {
                  className: 'w-5 h-5 mt-0.5',
                  style: { color: getSeverityColor(selectedException.severity) }
                })}
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-gray-900 mb-1">{selectedException.title}</h3>
                  <div className="flex gap-2 mb-2">
                    <Badge 
                      className="text-xs"
                      style={{ 
                        backgroundColor: getSeverityColor(selectedException.severity),
                        color: 'white'
                      }}
                    >
                      {selectedException.severity}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {formatExceptionType(selectedException.exceptionType)}
                    </Badge>
                  </div>
                </div>
              </div>
              <button
                onClick={() => onSelectException?.(null)}
                className="text-gray-400 hover:text-gray-600 flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <span className="text-gray-600">Description:</span>
                <p className="text-gray-900 mt-1">{selectedException.description}</p>
              </div>
              
              <div className="flex justify-between pt-2 border-t">
                <span className="text-gray-600">Location:</span>
                <span className="font-medium text-gray-900">{selectedException.location?.locationName}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Reference:</span>
                <span className="font-mono text-gray-800">{selectedException.referenceId}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Detected:</span>
                <span className="text-gray-800">
                  {new Date(selectedException.detectedAt).toLocaleDateString()}
                </span>
              </div>
              
              {selectedException.impact.estimatedDelay && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Delay:</span>
                  <span className="font-medium text-red-600">
                    {selectedException.impact.estimatedDelay} days
                  </span>
                </div>
              )}
              
              {selectedException.impact.estimatedCost && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Cost Impact:</span>
                  <span className="font-medium text-red-600">
                    ${selectedException.impact.estimatedCost.toLocaleString()}
                  </span>
                </div>
              )}
              
              {selectedException.impact.stockOutRisk && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Stock-out Risk:</span>
                  <span className="font-medium text-orange-600">
                    {selectedException.impact.stockOutRisk}%
                  </span>
                </div>
              )}
              
              {selectedException.impact.affectedSKUs && selectedException.impact.affectedSKUs.length > 0 && (
                <div className="pt-2 border-t">
                  <span className="text-gray-600">Affected SKUs:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedException.impact.affectedSKUs.map(sku => (
                      <Badge key={sku} variant="outline" className="text-[10px]">
                        {sku}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Map */}
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 150,
          center: [20, 20]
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

          {/* Exception Markers */}
          {exceptionsWithLocation.map((exception) => {
            if (!exception.location) return null
            
            const isSelected = exception.exceptionId === selectedExceptionId
            const color = getSeverityColor(exception.severity)
            
            return (
              <Marker
                key={exception.exceptionId}
                coordinates={exception.location.coordinates}
                onClick={() => onSelectException?.(exception.exceptionId)}
              >
                <g transform="translate(-12, -12)">
                  {/* Pulsing ring for selected or critical exceptions */}
                  {(isSelected || exception.severity === 'Critical') && (
                    <circle r="10" fill={color} opacity={0.3}>
                      <animate
                        attributeName="r"
                        from="10"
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
                  
                  {/* Main marker circle */}
                  <circle
                    r={isSelected ? '12' : '8'}
                    fill={color}
                    stroke="white"
                    strokeWidth="2"
                    style={{ cursor: 'pointer' }}
                  />
                  
                  {/* Alert icon */}
                  <text
                    textAnchor="middle"
                    y={isSelected ? '5' : '4'}
                    fontSize={isSelected ? '12' : '10'}
                    fill="white"
                    fontWeight="bold"
                  >
                    ⚠️
                  </text>
                </g>
              </Marker>
            )
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 z-10">
        <h4 className="text-xs font-bold text-gray-900 mb-2">Exception Severity</h4>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getSeverityColor('Critical') }} />
            <span className="text-xs text-gray-700">Critical</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getSeverityColor('High') }} />
            <span className="text-xs text-gray-700">High</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getSeverityColor('Medium') }} />
            <span className="text-xs text-gray-700">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getSeverityColor('Low') }} />
            <span className="text-xs text-gray-700">Low</span>
          </div>
        </div>
      </div>

      {/* Stats overlay */}
      <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 z-10">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">{exceptionsWithLocation.length}</div>
          <div className="text-xs text-gray-600">Total Exceptions</div>
        </div>
      </div>
    </div>
  )
}

