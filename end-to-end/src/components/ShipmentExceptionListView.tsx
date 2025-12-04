import React from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { Ship, AlertTriangle, Container, MapPin, TrendingDown, DollarSign } from 'lucide-react'
import type { ShipmentException } from '@/types/exceptions'

interface ShipmentExceptionListViewProps {
  exceptions: ShipmentException[]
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

export function ShipmentExceptionListView({
  exceptions,
  selectedExceptionId,
  onExceptionSelect,
  filterSeverity,
  onFilterSeverityChange,
  filterStatus,
  onFilterStatusChange,
  stats,
}: ShipmentExceptionListViewProps) {
  
  // 获取严重程度颜色
  const getSeverityColors = (severity: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      'Critical': { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' },
      'High': { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-300' },
      'Medium': { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-300' },
      'Low': { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300' },
    }
    return colors[severity] || { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-300' }
  }

  // 获取异常类型中文名
  const getExceptionTypeName = (type: string) => {
    const names: Record<string, string> = {
      'VESSEL_DELAY': '船期延误',
      'PORT_CONGESTION': '港口拥堵',
      'CUSTOMS_HOLD': '海关扣留',
      'DOCUMENTATION_ERROR': '文档错误',
      'CONTAINER_DAMAGE': '集装箱损坏',
      'CARGO_DAMAGE': '货物损坏',
      'WEATHER_DELAY': '天气延误',
      'ROUTING_CHANGE': '路线变更',
      'DEMURRAGE_RISK': '滞期费风险',
      'DETENTION_RISK': '滞箱费风险',
    }
    return names[type] || type
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header with Summary */}
      <div className="flex-shrink-0 bg-white border-b border-gray-200 p-4">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900">Shipment Exceptions</h2>
          <p className="text-sm text-gray-600 mt-1">
            国际段运输异常监控
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Total Exceptions</p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">
                    {stats.total}
                  </p>
                </div>
                <AlertTriangle className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Critical</p>
                  <p className="text-2xl font-bold text-red-600 mt-1">
                    {stats.bySeverity['Critical'] || 0}
                  </p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">High</p>
                  <p className="text-2xl font-bold text-orange-600 mt-1">
                    {stats.bySeverity['High'] || 0}
                  </p>
                </div>
                <AlertTriangle className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Open</p>
                  <p className="text-2xl font-bold text-yellow-600 mt-1">
                    {stats.byStatus['Open'] || 0}
                  </p>
                </div>
                <Ship className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Buttons */}
        <div className="space-y-3">
          <div>
            <p className="text-xs font-semibold text-gray-700 mb-2">Severity</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onFilterSeverityChange('all')}
                className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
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
                  className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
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

          <div>
            <p className="text-xs font-semibold text-gray-700 mb-2">Status</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onFilterStatusChange('all')}
                className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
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
                  className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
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
      </div>

      {/* Exception List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-1 gap-4">
          {exceptions.map((exception) => {
            const severityColors = getSeverityColors(exception.severity)
            const isSelected = exception.exceptionId === selectedExceptionId

            return (
              <Card 
                key={exception.exceptionId} 
                className={`${severityColors.bg} border-2 ${severityColors.border} cursor-pointer hover:shadow-lg transition-all ${
                  isSelected ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => onExceptionSelect(exception.exceptionId)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className={`w-5 h-5 ${severityColors.text}`} />
                        <h3 className="text-lg font-bold text-gray-900">{exception.title}</h3>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{exception.description}</p>
                    </div>
                    <div className="flex flex-col gap-2 items-end ml-4">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${severityColors.bg} ${severityColors.text}`}>
                        {exception.severity}
                      </span>
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-700">
                        {getExceptionTypeName(exception.exceptionType)}
                      </span>
                    </div>
                  </div>

                  {/* Shipment Info */}
                  <div className="bg-white p-3 rounded mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Ship className="w-4 h-4 text-blue-600" />
                      <p className="text-sm font-semibold text-blue-900">{exception.shipmentNumber}</p>
                      <span className="text-xs text-gray-500">({exception.exceptionId})</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      <div>
                        <p className="text-xs text-gray-600">Container</p>
                        <p className="text-sm font-medium text-gray-900 flex items-center gap-1">
                          <Container className="w-3 h-3" />
                          {exception.containerNo}
                        </p>
                      </div>
                      {exception.vessel && (
                        <div>
                          <p className="text-xs text-gray-600">Vessel</p>
                          <p className="text-sm font-medium text-gray-900">{exception.vessel}</p>
                        </div>
                      )}
                      {exception.currentPort && (
                        <div>
                          <p className="text-xs text-gray-600">Current Port</p>
                          <p className="text-sm font-medium text-gray-900">{exception.currentPort}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Impact Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                    {exception.delayDays !== undefined && exception.delayDays > 0 && (
                      <div className="bg-white p-3 rounded">
                        <p className="text-xs text-gray-600 mb-1 flex items-center gap-1">
                          <TrendingDown className="w-3 h-3" />
                          Delay
                        </p>
                        <p className="text-lg font-bold text-orange-600">{exception.delayDays}d</p>
                      </div>
                    )}
                    {exception.estimatedDelay !== undefined && exception.estimatedDelay > 0 && (
                      <div className="bg-white p-3 rounded">
                        <p className="text-xs text-gray-600 mb-1">Est. Delay</p>
                        <p className="text-lg font-bold text-yellow-600">{exception.estimatedDelay}d</p>
                      </div>
                    )}
                    {exception.financialImpact && (
                      <div className="bg-white p-3 rounded">
                        <p className="text-xs text-gray-600 mb-1 flex items-center gap-1">
                          <DollarSign className="w-3 h-3" />
                          Impact
                        </p>
                        <p className="text-lg font-bold text-red-600">${(exception.financialImpact / 1000).toFixed(1)}K</p>
                      </div>
                    )}
                    <div className="bg-white p-3 rounded">
                      <p className="text-xs text-gray-600 mb-1">Status</p>
                      <p className={`text-sm font-bold ${
                        exception.status === 'Open' ? 'text-red-600' :
                        exception.status === 'In_Progress' ? 'text-blue-600' :
                        exception.status === 'Resolved' ? 'text-green-600' : 'text-gray-600'
                      }`}>
                        {exception.status.replace('_', ' ')}
                      </p>
                    </div>
                  </div>

                  {/* Location and ETA */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exception.location && (
                      <div className="bg-white p-2 rounded text-xs">
                        <p className="text-gray-600 mb-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          Location
                        </p>
                        <p className="font-medium text-gray-900">{exception.location.locationName}</p>
                      </div>
                    )}
                    {exception.eta && (
                      <div className="bg-white p-2 rounded text-xs">
                        <p className="text-gray-600 mb-1">ETA</p>
                        <p className="font-medium text-gray-900">
                          {new Date(exception.eta).toLocaleDateString()}
                          {exception.originalETA && exception.originalETA !== exception.eta && (
                            <span className="text-red-600 ml-1">
                              (was {new Date(exception.originalETA).toLocaleDateString()})
                            </span>
                          )}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Assigned To and Notes */}
                  {(exception.assignedTo || exception.notes) && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      {exception.assignedTo && (
                        <div className="text-xs text-gray-600 mb-2">
                          <span className="font-semibold">Assigned To:</span> {exception.assignedTo}
                        </div>
                      )}
                      {exception.notes && (
                        <div className="text-xs text-gray-700 bg-white p-2 rounded italic">
                          {exception.notes}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {exceptions.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Ship className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No shipment exceptions found for this filter.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}


