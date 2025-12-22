import React from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { Package, AlertTriangle, Calendar, MapPin, Clock, DollarSign } from 'lucide-react'
import type { CargoReadyDateException } from '@/types/cargoReadyDateException'
import { formatDate } from '@/lib/utils'

interface CargoReadyDateExceptionListViewProps {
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

export function CargoReadyDateExceptionListView({
  exceptions,
  selectedExceptionId,
  onExceptionSelect,
  filterSeverity,
  onFilterSeverityChange,
  filterStatus,
  onFilterStatusChange,
  stats,
}: CargoReadyDateExceptionListViewProps) {
  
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
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header with Summary */}
      <div className="flex-shrink-0 bg-white border-b border-gray-200 p-4">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900">Cargo Ready Date Exceptions</h2>
          <p className="text-sm text-gray-600 mt-1">
            货物准备日期异常监控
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
                <Package className="w-8 h-8 text-blue-600" />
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
                  <p className="text-xs font-medium text-gray-600">Open</p>
                  <p className="text-2xl font-bold text-orange-600 mt-1">
                    {stats.byStatus['Open'] || 0}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Financial Impact</p>
                  <p className="text-2xl font-bold text-yellow-600 mt-1">
                    ${(exceptions.reduce((sum, ex) => sum + (ex.financialImpact || 0), 0) / 1000).toFixed(0)}K
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => onFilterSeverityChange('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              filterSeverity === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Severity ({stats.total})
          </button>
          {Object.entries(stats.bySeverity).map(([severity, count]) => (
            <button
              key={severity}
              onClick={() => onFilterSeverityChange(severity)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filterSeverity === severity
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {severity} ({count})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 mt-2">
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
              {status.replace('_', ' ')} ({count})
            </button>
          ))}
        </div>
      </div>

      {/* Exceptions List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-1 gap-4">
          {exceptions.map((exception) => {
            const severityColors = getSeverityColors(exception.severity)
            const isSelected = exception.exceptionId === selectedExceptionId

            return (
              <Card 
                key={exception.exceptionId} 
                className={`hover:shadow-lg transition-shadow cursor-pointer ${
                  isSelected ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => onExceptionSelect(exception.exceptionId)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle 
                          className="w-5 h-5" 
                          style={{ color: severityColors.text.replace('text-', '').replace('-700', '') }}
                        />
                        <h3 className="text-lg font-bold text-gray-900">{exception.title}</h3>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${severityColors.bg} ${severityColors.text}`}>
                          {exception.severity}
                        </span>
                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700">
                          {getExceptionTypeName(exception.exceptionType)}
                        </span>
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          exception.status === 'Open' ? 'bg-red-100 text-red-700' :
                          exception.status === 'In_Progress' ? 'bg-blue-100 text-blue-700' :
                          exception.status === 'Resolved' ? 'bg-green-100 text-green-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {exception.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      {exception.financialImpact && (
                        <>
                          <p className="text-xs text-gray-600">Impact</p>
                          <p className="text-lg font-bold text-red-600">
                            ${(exception.financialImpact / 1000).toFixed(1)}K
                          </p>
                        </>
                      )}
                    </div>
                  </div>

                  {/* PO and Shipment Info */}
                  <div className="bg-blue-50 p-3 rounded mb-3">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <p className="text-xs text-gray-600">PO Number</p>
                        <p className="text-sm font-semibold text-blue-900">{exception.poNumber}</p>
                      </div>
                      {exception.shipmentNumber && (
                        <div>
                          <p className="text-xs text-gray-600">Shipment</p>
                          <p className="text-sm font-medium text-gray-900">{exception.shipmentNumber}</p>
                        </div>
                      )}
                      {exception.containerNumber && (
                        <div>
                          <p className="text-xs text-gray-600">Container</p>
                          <p className="text-sm font-medium text-gray-900">{exception.containerNumber}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Date Information */}
                  <div className="bg-yellow-50 p-3 rounded mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-yellow-600" />
                      <p className="text-xs font-semibold text-yellow-900">Date Information</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                      <div>
                        <p className="text-gray-600">Planned Ready</p>
                        <p className="font-medium text-gray-900">{formatDate(exception.plannedReadyDate)}</p>
                      </div>
                      {exception.actualReadyDate && (
                        <div>
                          <p className="text-gray-600">Actual Ready</p>
                          <p className={`font-medium ${
                            exception.delayDays && exception.delayDays > 0 ? 'text-red-600' : 
                            exception.delayDays && exception.delayDays < 0 ? 'text-green-600' : 
                            'text-gray-900'
                          }`}>
                            {formatDate(exception.actualReadyDate)}
                          </p>
                        </div>
                      )}
                      {exception.scheduledPickupDate && (
                        <div>
                          <p className="text-gray-600">Pickup Date</p>
                          <p className="font-medium text-gray-900">{formatDate(exception.scheduledPickupDate)}</p>
                        </div>
                      )}
                      {exception.delayDays !== undefined && (
                        <div>
                          <p className="text-gray-600">Delay</p>
                          <p className={`font-bold ${
                            exception.delayDays > 0 ? 'text-red-600' : 
                            exception.delayDays < 0 ? 'text-green-600' : 
                            'text-gray-900'
                          }`}>
                            {exception.delayDays > 0 ? '+' : ''}{exception.delayDays} days
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-3">
                    <p className="text-xs font-semibold text-gray-700 mb-1">Description</p>
                    <p className="text-sm text-gray-600">{exception.description}</p>
                  </div>

                  {/* Impact and Location */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    {exception.affectedQuantity && (
                      <div className="bg-blue-50 p-2 rounded">
                        <p className="text-xs text-gray-600">Affected Quantity</p>
                        <p className="text-lg font-bold text-blue-600">{exception.affectedQuantity.toLocaleString()}</p>
                      </div>
                    )}
                    {exception.location && (
                      <div className="bg-gray-50 p-2 rounded">
                        <p className="text-xs text-gray-600 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          Location
                        </p>
                        <p className="text-sm font-medium text-gray-900">{exception.location.locationName}</p>
                        <p className="text-xs text-gray-500 capitalize">{exception.location.locationType.replace('_', ' ')}</p>
                      </div>
                    )}
                  </div>

                  {/* Supplier and Carrier */}
                  {(exception.supplier || exception.carrier) && (
                    <div className="bg-purple-50 p-3 rounded mb-3">
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        {exception.supplier && (
                          <div>
                            <p className="text-gray-600">Supplier</p>
                            <p className="font-medium text-gray-900">{exception.supplier}</p>
                          </div>
                        )}
                        {exception.carrier && (
                          <div>
                            <p className="text-gray-600">Carrier</p>
                            <p className="font-medium text-gray-900">{exception.carrier}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Risk Assessment */}
                  {exception.riskLevel && (
                    <div className="bg-orange-50 p-3 rounded mb-3">
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <p className="text-gray-600">Risk Level</p>
                          <p className={`font-semibold ${
                            exception.riskLevel === 'High' ? 'text-red-600' :
                            exception.riskLevel === 'Medium' ? 'text-orange-600' :
                            'text-blue-600'
                          }`}>
                            {exception.riskLevel}
                          </p>
                        </div>
                        {exception.impactOnSchedule && (
                          <div>
                            <p className="text-gray-600">Schedule Impact</p>
                            <p className="font-medium text-gray-900">{exception.impactOnSchedule}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Mitigation Plan */}
                  {exception.mitigationPlan && (
                    <div className="bg-green-50 p-3 rounded mb-3">
                      <p className="text-xs font-semibold text-gray-700 mb-1">Mitigation Plan</p>
                      <p className="text-xs text-gray-600">{exception.mitigationPlan}</p>
                    </div>
                  )}

                  {/* Status and Assignment */}
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Status</span>
                      <span className={`font-semibold ${
                        exception.status === 'Open' ? 'text-red-600' :
                        exception.status === 'In_Progress' ? 'text-blue-600' :
                        exception.status === 'Resolved' ? 'text-green-600' : 'text-gray-600'
                      }`}>
                        {exception.status.replace('_', ' ')}
                      </span>
                    </div>
                    {exception.assignedTo && (
                      <div className="flex items-center justify-between text-xs mt-1">
                        <span className="text-gray-600">Assigned To</span>
                        <span className="font-medium text-gray-900">{exception.assignedTo}</span>
                      </div>
                    )}
                    {exception.resolvedAt && (
                      <div className="flex items-center justify-between text-xs mt-1">
                        <span className="text-gray-600">Resolved At</span>
                        <span className="font-medium text-gray-900">{formatDate(exception.resolvedAt)}</span>
                      </div>
                    )}
                  </div>

                  {/* Notes */}
                  {exception.notes && exception.notes.length > 0 && (
                    <div className="pt-3 border-t border-gray-200">
                      <p className="text-xs font-semibold text-gray-700 mb-1">Notes</p>
                      <div className="space-y-1">
                        {exception.notes.map((note, idx) => (
                          <p key={idx} className="text-xs text-gray-600">• {note}</p>
                        ))}
                      </div>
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
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No exceptions found for the selected filters.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

