import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { 
  AlertTriangle, 
  Clock, 
  DollarSign, 
  Package, 
  Ship, 
  TrendingDown,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Map as MapIcon,
  BarChart3
} from 'lucide-react'
import { mockExceptions, getOpenExceptions, getCriticalExceptions } from '@/data/mockDataExtended'
import type { ExceptionRecord, ExceptionType } from '@/types/scope1'
import { ExceptionMap } from '@/components/ExceptionMap'
import { ExceptionChart } from '@/components/ExceptionChart'

type ViewMode = 'map' | 'chart'

export function ExceptionDashboard() {
  const [filterStatus, setFilterStatus] = React.useState<string>('all')
  const [filterSeverity, setFilterSeverity] = React.useState<string>('all')
  const [filterType, setFilterType] = React.useState<ExceptionType | null>(null)
  const [viewMode, setViewMode] = React.useState<ViewMode>('map')
  const [selectedExceptionId, setSelectedExceptionId] = React.useState<string | null>(null)

  const openExceptions = getOpenExceptions()
  const criticalExceptions = getCriticalExceptions()

  // 过滤异常
  const filteredExceptions = mockExceptions.filter(exc => {
    if (filterStatus !== 'all' && exc.status !== filterStatus) return false
    if (filterSeverity !== 'all' && exc.severity !== filterSeverity) return false
    if (filterType && exc.exceptionType !== filterType) return false
    return true
  })

  // 点击异常项处理
  const handleExceptionClick = (exceptionId: string) => {
    setSelectedExceptionId(exceptionId)
    setViewMode('map') // 自动切换到地图视图
  }

  // 从图表选择类型处理
  const handleTypeSelect = (type: ExceptionType | null) => {
    setFilterType(type)
  }

  const getStatusBadge = (status: string) => {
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

  const getSeverityBadge = (severity: string) => {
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

  return (
    <div className="space-y-4 h-full flex flex-col">
      {/* Page Header */}
      <div className="flex-shrink-0">
        <h1 className="text-3xl font-bold text-gray-900">Exception Monitoring Center</h1>
        <p className="text-gray-500 mt-2">Real-time supply chain exception tracking and management</p>
      </div>

      {/* View Mode Toggle */}
      <div className="flex-shrink-0">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('map')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    viewMode === 'map'
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <MapIcon className="w-4 h-4" />
                  <span className="font-medium">Map View</span>
                </button>
                <button
                  onClick={() => setViewMode('chart')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    viewMode === 'chart'
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span className="font-medium">Chart View</span>
                </button>
              </div>

              {/* Active Filter Badge */}
              {filterType && (
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-sm">
                    Filtered: {formatExceptionType(filterType)}
                  </Badge>
                  <button
                    onClick={() => setFilterType(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map/Chart View */}
      <div className="flex-1 min-h-0">
        <Card className="h-full">
          <CardContent className="p-0 h-full">
            {viewMode === 'map' ? (
              <ExceptionMap
                exceptions={filteredExceptions}
                selectedExceptionId={selectedExceptionId}
                onSelectException={setSelectedExceptionId}
              />
            ) : (
              <ExceptionChart
                exceptions={filteredExceptions}
                onSelectType={handleTypeSelect}
              />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 flex-shrink-0">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Exceptions</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{mockExceptions.length}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Critical</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{criticalExceptions.length}</p>
                <p className="text-xs text-gray-500 mt-1">Requires immediate action</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Open/In Progress</p>
                <p className="text-3xl font-bold text-orange-600 mt-2">{openExceptions.length}</p>
                <p className="text-xs text-gray-500 mt-1">Active exceptions</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Resolved Today</p>
                <p className="text-3xl font-bold text-green-600 mt-2">1</p>
                <p className="text-xs text-gray-500 mt-1">18.5hrs avg resolution</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex-shrink-0">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700">Status:</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="all">All</option>
                  <option value="Open">Open</option>
                  <option value="In_Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700">Severity:</label>
                <select
                  value={filterSeverity}
                  onChange={(e) => setFilterSeverity(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="all">All</option>
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div className="text-sm text-gray-600 ml-auto">
                Showing <span className="font-semibold">{filteredExceptions.length}</span> of{' '}
                <span className="font-semibold">{mockExceptions.length}</span> exceptions
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Exceptions List */}
      <div className="flex-shrink-0">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Exception Details</span>
              <span className="text-sm font-normal text-gray-500">
                Click on an exception to view on map
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="max-h-96 overflow-y-auto">
            <div className="space-y-4">
              {filteredExceptions.map((exception) => (
                <div
                  key={exception.exceptionId}
                  onClick={() => handleExceptionClick(exception.exceptionId)}
                  className={`p-4 rounded-lg border-2 hover:shadow-lg transition-all cursor-pointer ${
                    selectedExceptionId === exception.exceptionId
                      ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-200'
                      : exception.severity === 'Critical'
                      ? 'border-red-200 bg-red-50 hover:border-red-300'
                      : exception.severity === 'High'
                      ? 'border-orange-200 bg-orange-50 hover:border-orange-300'
                      : 'border-gray-200 bg-white hover:border-gray-300'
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
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3 p-3 bg-white rounded border border-gray-200">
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
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation()
                      handleExceptionClick(exception.exceptionId)
                    }}
                    className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                      selectedExceptionId === exception.exceptionId
                        ? 'bg-purple-700 text-white'
                        : 'bg-purple-600 text-white hover:bg-purple-700'
                    }`}
                  >
                    {selectedExceptionId === exception.exceptionId ? 'Viewing on Map' : 'View on Map'}
                  </button>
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
        </CardContent>
      </Card>
      </div>
    </div>
  )
}

