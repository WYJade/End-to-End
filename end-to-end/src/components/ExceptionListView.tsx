import React from 'react'
import { Badge } from '@/components/ui/Badge'
import { 
  Clock, 
  DollarSign, 
  Package, 
  TrendingDown,
  CheckCircle2,
  XCircle,
  AlertCircle,
  AlertTriangle,
} from 'lucide-react'
import type { ExceptionRecord, ExceptionSeverity, ExceptionStatus } from '@/types/scope1'

interface ExceptionListViewProps {
  exceptions: ExceptionRecord[]
  selectedExceptionId?: string
  onSelectException: (id: string | null) => void
  filterStatus: 'all' | ExceptionStatus
  onFilterStatusChange: (status: 'all' | ExceptionStatus) => void
  filterSeverity: 'all' | ExceptionSeverity
  onFilterSeverityChange: (severity: 'all' | ExceptionSeverity) => void
  stats: {
    total: number
    open: number
    inProgress: number
    critical: number
    high: number
    statusStats: Record<ExceptionStatus, number>
    severityStats: Record<ExceptionSeverity, number>
  }
}

export function ExceptionListView({
  exceptions,
  selectedExceptionId,
  onSelectException,
  filterStatus,
  onFilterStatusChange,
  filterSeverity,
  onFilterSeverityChange,
  stats,
}: ExceptionListViewProps) {
  const getStatusBadge = (status: ExceptionStatus) => {
    switch (status) {
      case 'Open':
        return <Badge variant="warning" className="flex items-center space-x-1">
          <AlertCircle className="w-3 h-3" />
          <span>Open</span>
        </Badge>
      case 'In_Progress':
        return <Badge className="bg-blue-100 text-blue-800 flex items-center space-x-1">
          <Clock className="w-3 h-3" />
          <span>In Progress</span>
        </Badge>
      case 'Resolved':
        return <Badge variant="success" className="flex items-center space-x-1">
          <CheckCircle2 className="w-3 h-3" />
          <span>Resolved</span>
        </Badge>
      case 'Closed':
        return <Badge className="bg-gray-100 text-gray-800 flex items-center space-x-1">
          <XCircle className="w-3 h-3" />
          <span>Closed</span>
        </Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getSeverityBadge = (severity: ExceptionSeverity) => {
    switch (severity) {
      case 'Critical':
        return <Badge className="bg-red-600 text-white">Critical</Badge>
      case 'High':
        return <Badge className="bg-orange-600 text-white">High</Badge>
      case 'Medium':
        return <Badge className="bg-yellow-600 text-white">Medium</Badge>
      case 'Low':
        return <Badge className="bg-blue-600 text-white">Low</Badge>
      default:
        return <Badge>{severity}</Badge>
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'ETA_DELAY':
      case 'CUSTOMS_DELAY':
        return <Clock className="w-5 h-5 text-orange-600" />
      case 'DETENTION_RISK':
      case 'DEMURRAGE_RISK':
        return <DollarSign className="w-5 h-5 text-red-600" />
      case 'STOCK_OUT_RISK':
        return <TrendingDown className="w-5 h-5 text-red-600" />
      case 'CUSTOMS_HOLD':
      case 'WAREHOUSE_DELAY':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />
    }
  }

  const formatExceptionType = (type: string) => {
    return type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusColor = (status: ExceptionStatus) => {
    switch (status) {
      case 'Open':
        return 'bg-orange-500 hover:bg-orange-600'
      case 'In_Progress':
        return 'bg-blue-500 hover:bg-blue-600'
      case 'Resolved':
        return 'bg-green-500 hover:bg-green-600'
      case 'Closed':
        return 'bg-gray-500 hover:bg-gray-600'
      default:
        return 'bg-gray-500 hover:bg-gray-600'
    }
  }

  const getSeverityColor = (severity: ExceptionSeverity) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-600 hover:bg-red-700'
      case 'High':
        return 'bg-orange-600 hover:bg-orange-700'
      case 'Medium':
        return 'bg-yellow-600 hover:bg-yellow-700'
      case 'Low':
        return 'bg-blue-600 hover:bg-blue-700'
      default:
        return 'bg-gray-600 hover:bg-gray-700'
    }
  }

  const formatStatusLabel = (status: ExceptionStatus) => {
    return status === 'In_Progress' ? 'In Progress' : status
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header with Filters */}
      <div className="flex-shrink-0 bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Exception Monitoring</h2>
            <p className="text-sm text-gray-600 mt-1">
              Showing {exceptions.length} of {stats.total} exceptions
            </p>
          </div>
        </div>

        {/* Status Filter */}
        <div className="mb-3">
          <div className="text-xs text-gray-600 mb-2 font-medium">Status</div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onFilterStatusChange('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filterStatus === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({stats.total})
            </button>
            {(['Open', 'In_Progress', 'Resolved', 'Closed'] as ExceptionStatus[]).map((status) => (
              <button
                key={status}
                onClick={() => onFilterStatusChange(status)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  filterStatus === status
                    ? getStatusColor(status).replace('hover:', '')
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {formatStatusLabel(status)} ({stats.statusStats[status] || 0})
              </button>
            ))}
          </div>
        </div>

        {/* Severity Filter */}
        <div>
          <div className="text-xs text-gray-600 mb-2 font-medium">Severity</div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onFilterSeverityChange('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filterSeverity === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({stats.total})
            </button>
            {(['Critical', 'High', 'Medium', 'Low'] as ExceptionSeverity[]).map((severity) => (
              <button
                key={severity}
                onClick={() => onFilterSeverityChange(severity)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium text-white transition-colors ${
                  filterSeverity === severity
                    ? getSeverityColor(severity).replace('hover:', '')
                    : getSeverityColor(severity)
                }`}
              >
                {severity} ({stats.severityStats[severity] || 0})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Exception List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-1 gap-4">
          {exceptions.map((exception) => (
            <div
              key={exception.exceptionId}
              onClick={() => onSelectException(exception.exceptionId)}
              className={`p-4 rounded-lg border-2 bg-white hover:shadow-lg transition-all cursor-pointer ${
                selectedExceptionId === exception.exceptionId
                  ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-200'
                  : exception.severity === 'Critical'
                  ? 'border-red-200 hover:border-red-300'
                  : exception.severity === 'High'
                  ? 'border-orange-200 hover:border-orange-300'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {/* Header Row */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start space-x-3 flex-1">
                  {getTypeIcon(exception.exceptionType)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{exception.title}</h4>
                      {getSeverityBadge(exception.severity)}
                      {getStatusBadge(exception.status)}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{exception.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span className="flex items-center space-x-1">
                        <Package className="w-3 h-3" />
                        <span>{exception.referenceType}: {exception.referenceId}</span>
                      </span>
                      <span>Type: {formatExceptionType(exception.exceptionType)}</span>
                      <span>Detected: {formatDate(exception.detectedAt)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Impact Section */}
              {exception.impact && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3 p-3 bg-gray-50 rounded border border-gray-200">
                  <div>
                    <div className="text-xs text-gray-500">Impact Type</div>
                    <div className="text-sm font-medium text-gray-900">{exception.impact.impactType}</div>
                  </div>
                  
                  {exception.impact.estimatedDelay !== undefined && (
                    <div>
                      <div className="text-xs text-gray-500">Estimated Delay</div>
                      <div className="text-sm font-bold text-orange-600">{exception.impact.estimatedDelay} days</div>
                    </div>
                  )}
                  
                  {exception.impact.estimatedCost !== undefined && (
                    <div>
                      <div className="text-xs text-gray-500">Estimated Cost</div>
                      <div className="text-sm font-bold text-red-600">${exception.impact.estimatedCost}</div>
                    </div>
                  )}
                  
                  {exception.impact.stockOutRisk !== undefined && (
                    <div>
                      <div className="text-xs text-gray-500">Stock Out Risk</div>
                      <div className={`text-sm font-bold ${
                        exception.impact.stockOutRisk >= 80 ? 'text-red-600' : 
                        exception.impact.stockOutRisk >= 50 ? 'text-orange-600' : 'text-yellow-600'
                      }`}>
                        {exception.impact.stockOutRisk}%
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Action Row */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <div className="flex items-center space-x-4 text-sm">
                  {exception.assignedTo && (
                    <div>
                      <span className="text-gray-500">Assigned to:</span>
                      <span className="ml-2 font-medium text-gray-900">{exception.assignedTo}</span>
                    </div>
                  )}
                  {exception.expectedResolutionDate && (
                    <div>
                      <span className="text-gray-500">Expected Resolution:</span>
                      <span className="ml-2 font-medium text-gray-900">
                        {new Date(exception.expectedResolutionDate).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Notes */}
              {exception.notes && exception.notes.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="text-xs font-medium text-gray-700 mb-2">Recent Updates:</div>
                  <div className="space-y-1">
                    {exception.notes.map((note, idx) => (
                      <div key={idx} className="text-xs text-gray-600 flex items-start">
                        <span className="mr-2">•</span>
                        <span>{note}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {exceptions.length === 0 && (
          <div className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No exceptions found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  )
}

