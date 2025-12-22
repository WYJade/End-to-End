import React from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { Card, CardContent } from '@/components/ui/Card'
import { Package, AlertTriangle, Calendar, MapPin, X, Clock, DollarSign } from 'lucide-react'
import type { CargoReadyDateException } from '@/types/cargoReadyDateException'
import { formatDate } from '@/lib/utils'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

interface CargoReadyDateExceptionMapViewProps {
  exceptions: CargoReadyDateException[]
  selectedExceptionId?: string
  onExceptionSelect: (id: string | null) => void
  filterSeverity: string
  onFilterSeverityChange: (severity: string) => void
  filterStatus: string
  onFilterStatusChange: (status: string) => void
  stats: {
    total: number
    bySeverity: Record<string, number>
    byStatus: Record<string, number>
  }
}

export function CargoReadyDateExceptionMapView({
  exceptions,
  selectedExceptionId,
  onExceptionSelect,
  filterSeverity,
  onFilterSeverityChange,
  filterStatus,
  onFilterStatusChange,
  stats,
}: CargoReadyDateExceptionMapViewProps) {
  const selectedEx = exceptions.find(ex => ex.exceptionId === selectedExceptionId)

  // 获取严重程度颜色
  const getSeverityColor = (severity: string) => {
    const colors: Record<string, string> = {
      'Critical': '#ef4444',
      'High': '#f97316',
      'Medium': '#f59e0b',
      'Low': '#3b82f6',
    }
    return colors[severity] || '#6b7280'
  }

  // 获取异常类型中文名
  const getExceptionTypeName = (type: string) => {
    const names: Record<string, string> = {
      'EARLY_READY': '提前准备',
      'DELAYED_READY': '延迟准备',
      'MISSING_DATE': '日期缺失',
      'DATE_MISMATCH': '日期不匹配',
      'SCHEDULE_CONFLICT': '计划冲突',
      'DOCUMENTATION_ISSUE': '文档问题',
    }
    return names[type] || type
  }

  return (
    <div className="relative h-full w-full">
      {/* Map Component */}
      <ComposableMap
        projection="geoMercator"
        className="w-full h-full"
        projectionConfig={{
          scale: 400,
          center: [105, 35] // 中国中心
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

          {/* Exception Markers */}
          {exceptions.map((exception) => {
            if (!exception.location) return null
            
            const color = getSeverityColor(exception.severity)
            const isSelected = exception.exceptionId === selectedExceptionId
            
            return (
              <Marker
                key={exception.exceptionId}
                coordinates={exception.location.coordinates}
                onClick={() => onExceptionSelect(exception.exceptionId)}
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
                  {/* Package icon */}
                  <g transform="translate(-6, -6)">
                    <Package
                      x={0}
                      y={0}
                      width={12}
                      height={12}
                      fill="#fff"
                      stroke="none"
                    />
                  </g>
                </g>
              </Marker>
            )
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* Statistics Overlay - Top Right */}
      <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 w-80">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Cargo Ready Date Exceptions</h3>
        
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-blue-600" />
              <span className="text-xs text-gray-600">Total Exceptions</span>
            </div>
            <span className="text-sm font-bold text-blue-600">
              {stats.total}
            </span>
          </div>
        </div>

        {/* Severity Filter */}
        <div className="mb-3">
          <p className="text-xs font-semibold text-gray-700 mb-2">By Severity</p>
          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => onFilterSeverityChange('all')}
              className={`px-2 py-1 text-xs rounded ${
                filterSeverity === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({stats.total})
            </button>
            {Object.entries(stats.bySeverity).map(([severity, count]) => (
              <button
                key={severity}
                onClick={() => onFilterSeverityChange(severity)}
                className={`px-2 py-1 text-xs rounded ${
                  filterSeverity === severity
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {severity} ({count})
              </button>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <p className="text-xs font-semibold text-gray-700 mb-2">By Status</p>
          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => onFilterStatusChange('all')}
              className={`px-2 py-1 text-xs rounded ${
                filterStatus === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({stats.total})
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
                {status.replace('_', ' ')} ({count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Legend - Bottom Right */}
      <div className="absolute bottom-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4">
        <h3 className="text-xs font-semibold text-gray-900 mb-2">Severity</h3>
        <div className="space-y-1.5">
          {['Critical', 'High', 'Medium', 'Low'].map((severity) => (
            <div key={severity} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: getSeverityColor(severity) }}
              ></div>
              <span className="text-xs text-gray-600">{severity}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Exception Detail Panel - Left Side */}
      {selectedEx && (
        <div className="absolute top-4 left-4 z-10 w-96">
          <Card className="bg-white/95 backdrop-blur-sm shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle 
                      className="w-5 h-5" 
                      style={{ color: getSeverityColor(selectedEx.severity) }}
                    />
                    <h3 className="text-lg font-bold text-gray-900">{selectedEx.title}</h3>
                  </div>
                  <p className="text-xs text-gray-600">{selectedEx.exceptionId}</p>
                </div>
                <button
                  onClick={() => onExceptionSelect(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                {/* Type and Severity */}
                <div className="flex items-center gap-2">
                  <span 
                    className="px-3 py-1 text-xs font-semibold rounded-full"
                    style={{ 
                      backgroundColor: `${getSeverityColor(selectedEx.severity)}20`,
                      color: getSeverityColor(selectedEx.severity)
                    }}
                  >
                    {selectedEx.severity}
                  </span>
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700">
                    {getExceptionTypeName(selectedEx.exceptionType)}
                  </span>
                </div>

                {/* PO Info */}
                <div className="bg-blue-50 p-3 rounded">
                  <div className="flex items-center gap-2 mb-2">
                    <Package className="w-4 h-4 text-blue-600" />
                    <p className="text-sm font-semibold text-blue-900">{selectedEx.poNumber}</p>
                  </div>
                  {selectedEx.shipmentNumber && (
                    <div className="text-xs text-gray-600">
                      Shipment: {selectedEx.shipmentNumber}
                    </div>
                  )}
                  {selectedEx.containerNumber && (
                    <div className="text-xs text-gray-600">
                      Container: {selectedEx.containerNumber}
                    </div>
                  )}
                </div>

                {/* Date Information */}
                <div className="bg-yellow-50 p-3 rounded">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-yellow-600" />
                    <p className="text-xs font-semibold text-yellow-900">Date Information</p>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Planned Ready</span>
                      <span className="font-medium text-gray-900">
                        {formatDate(selectedEx.plannedReadyDate)}
                      </span>
                    </div>
                    {selectedEx.actualReadyDate && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Actual Ready</span>
                        <span className={`font-medium ${
                          selectedEx.delayDays && selectedEx.delayDays > 0 ? 'text-red-600' : 
                          selectedEx.delayDays && selectedEx.delayDays < 0 ? 'text-green-600' : 
                          'text-gray-900'
                        }`}>
                          {formatDate(selectedEx.actualReadyDate)}
                        </span>
                      </div>
                    )}
                    {selectedEx.scheduledPickupDate && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Scheduled Pickup</span>
                        <span className="font-medium text-gray-900">
                          {formatDate(selectedEx.scheduledPickupDate)}
                        </span>
                      </div>
                    )}
                    {selectedEx.scheduledShipDate && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Scheduled Ship</span>
                        <span className="font-medium text-gray-900">
                          {formatDate(selectedEx.scheduledShipDate)}
                        </span>
                      </div>
                    )}
                    {selectedEx.delayDays !== undefined && (
                      <div className="flex items-center justify-between pt-2 border-t border-yellow-200">
                        <span className="text-gray-600">Delay</span>
                        <span className={`font-bold ${
                          selectedEx.delayDays > 0 ? 'text-red-600' : 
                          selectedEx.delayDays < 0 ? 'text-green-600' : 
                          'text-gray-900'
                        }`}>
                          {selectedEx.delayDays > 0 ? '+' : ''}{selectedEx.delayDays} days
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <p className="text-xs font-semibold text-gray-700 mb-1">Description</p>
                  <p className="text-xs text-gray-600">{selectedEx.description}</p>
                </div>

                {/* Impact */}
                <div className="grid grid-cols-2 gap-2">
                  {selectedEx.affectedQuantity && (
                    <div className="bg-blue-50 p-2 rounded">
                      <p className="text-xs text-gray-600">Affected Qty</p>
                      <p className="text-sm font-bold text-blue-600">{selectedEx.affectedQuantity.toLocaleString()}</p>
                    </div>
                  )}
                  {selectedEx.financialImpact && (
                    <div className="bg-red-50 p-2 rounded">
                      <p className="text-xs text-gray-600">Financial Impact</p>
                      <p className="text-sm font-bold text-red-600">${(selectedEx.financialImpact / 1000).toFixed(1)}K</p>
                    </div>
                  )}
                </div>

                {/* Location */}
                {selectedEx.location && (
                  <div className="bg-gray-50 p-2 rounded">
                    <p className="text-xs text-gray-600 mb-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      Location
                    </p>
                    <p className="text-sm font-medium text-gray-900">{selectedEx.location.locationName}</p>
                    <p className="text-xs text-gray-500 capitalize">{selectedEx.location.locationType.replace('_', ' ')}</p>
                  </div>
                )}

                {/* Supplier and Carrier */}
                {(selectedEx.supplier || selectedEx.carrier) && (
                  <div className="bg-purple-50 p-2 rounded">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {selectedEx.supplier && (
                        <div>
                          <p className="text-gray-600">Supplier</p>
                          <p className="font-medium text-gray-900">{selectedEx.supplier}</p>
                        </div>
                      )}
                      {selectedEx.carrier && (
                        <div>
                          <p className="text-gray-600">Carrier</p>
                          <p className="font-medium text-gray-900">{selectedEx.carrier}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Risk Assessment */}
                {selectedEx.riskLevel && (
                  <div className="bg-orange-50 p-2 rounded">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Risk Level</span>
                      <span className={`font-semibold ${
                        selectedEx.riskLevel === 'High' ? 'text-red-600' :
                        selectedEx.riskLevel === 'Medium' ? 'text-orange-600' :
                        'text-blue-600'
                      }`}>
                        {selectedEx.riskLevel}
                      </span>
                    </div>
                    {selectedEx.impactOnSchedule && (
                      <div className="flex items-center justify-between text-xs mt-1">
                        <span className="text-gray-600">Schedule Impact</span>
                        <span className="font-medium text-gray-900">{selectedEx.impactOnSchedule}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Mitigation Plan */}
                {selectedEx.mitigationPlan && (
                  <div className="bg-green-50 p-2 rounded">
                    <p className="text-xs font-semibold text-gray-700 mb-1">Mitigation Plan</p>
                    <p className="text-xs text-gray-600">{selectedEx.mitigationPlan}</p>
                  </div>
                )}

                {/* Status */}
                <div className="pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Status</span>
                    <span className={`font-semibold ${
                      selectedEx.status === 'Open' ? 'text-red-600' :
                      selectedEx.status === 'In_Progress' ? 'text-blue-600' :
                      selectedEx.status === 'Resolved' ? 'text-green-600' : 'text-gray-600'
                    }`}>
                      {selectedEx.status.replace('_', ' ')}
                    </span>
                  </div>
                  {selectedEx.assignedTo && (
                    <div className="flex items-center justify-between text-xs mt-1">
                      <span className="text-gray-600">Assigned To</span>
                      <span className="font-medium text-gray-900">{selectedEx.assignedTo}</span>
                    </div>
                  )}
                  {selectedEx.resolvedAt && (
                    <div className="flex items-center justify-between text-xs mt-1">
                      <span className="text-gray-600">Resolved At</span>
                      <span className="font-medium text-gray-900">{formatDate(selectedEx.resolvedAt)}</span>
                    </div>
                  )}
                </div>

                {/* Notes */}
                {selectedEx.notes && selectedEx.notes.length > 0 && (
                  <div className="pt-3 border-t border-gray-200">
                    <p className="text-xs font-semibold text-gray-700 mb-1">Notes</p>
                    <div className="space-y-1">
                      {selectedEx.notes.map((note, idx) => (
                        <p key={idx} className="text-xs text-gray-600">• {note}</p>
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

