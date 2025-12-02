import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, X, Search, MapPin, Ship, Package, Clock, CheckCircle2, ExternalLink, Filter, ChevronDown, ChevronUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { getCriticalExceptions, mockExceptions } from '@/data/mockDataExtended'
import type { ExceptionRecord, ExceptionType } from '@/types/scope1'
import { formatDate } from '@/lib/utils'

interface ExceptionPanelSummaryProps {
  onClose?: () => void
  onExceptionSelect?: (exceptionId: string) => void
}

type SeverityFilter = 'all' | 'Critical' | 'High' | 'Medium' | 'Low'
type StatusFilter = 'all' | 'Open' | 'In_Progress' | 'Resolved' | 'Closed'
type TypeFilter = 'all' | ExceptionType
type SortBy = 'date' | 'severity' | 'type' | 'status'
type SortOrder = 'asc' | 'desc'

const exceptionTypeLabels: Record<ExceptionType, string> = {
  'ETA_DELAY': 'ETA Delay',
  'CUSTOMS_DELAY': 'Customs Delay',
  'CUSTOMS_HOLD': 'Customs Hold',
  'DETENTION_RISK': 'Detention Risk',
  'DEMURRAGE_RISK': 'Demurrage Risk',
  'STOCK_OUT_RISK': 'Stock Out Risk',
  'WAREHOUSE_DELAY': 'Warehouse Delay',
  'REPLENISHMENT_DELAY': 'Replenishment Delay',
  'CRD_RISK': 'CRD Risk',
  'CRD_DELAY': 'CRD Delay',
}

const severityColors = {
  Critical: 'bg-red-600 text-white',
  High: 'bg-orange-600 text-white',
  Medium: 'bg-yellow-600 text-white',
  Low: 'bg-blue-600 text-white',
}

const severityBgColors = {
  Critical: 'bg-red-50 border-red-500',
  High: 'bg-orange-50 border-orange-500',
  Medium: 'bg-yellow-50 border-yellow-500',
  Low: 'bg-blue-50 border-blue-500',
}

export function ExceptionPanelSummary({ onClose, onExceptionSelect }: ExceptionPanelSummaryProps) {
  // 状态管理
  const [searchQuery, setSearchQuery] = useState('')
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')
  const [sortBy, setSortBy] = useState<SortBy>('date')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [expanded, setExpanded] = useState(false)

  // 获取所有异常数据（使用mockExceptions显示所有异常，不仅仅是Critical）
  const allExceptions = mockExceptions || getCriticalExceptions()

  // 过滤和排序异常列表
  const filteredAndSortedExceptions = useMemo(() => {
    let filtered = allExceptions

    // 搜索过滤
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(exc => 
        exc.title.toLowerCase().includes(query) ||
        exc.description.toLowerCase().includes(query) ||
        exc.referenceId.toLowerCase().includes(query) ||
        exc.exceptionId.toLowerCase().includes(query)
      )
    }

    // 严重程度过滤
    if (severityFilter !== 'all') {
      filtered = filtered.filter(exc => exc.severity === severityFilter)
    }

    // 状态过滤
    if (statusFilter !== 'all') {
      filtered = filtered.filter(exc => exc.status === statusFilter)
    }

    // 类型过滤
    if (typeFilter !== 'all') {
      filtered = filtered.filter(exc => exc.exceptionType === typeFilter)
    }

    // 排序
    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.detectedAt).getTime() - new Date(b.detectedAt).getTime()
          break
        case 'severity':
          const severityOrder = { Critical: 4, High: 3, Medium: 2, Low: 1 }
          comparison = (severityOrder[a.severity] || 0) - (severityOrder[b.severity] || 0)
          break
        case 'type':
          comparison = a.exceptionType.localeCompare(b.exceptionType)
          break
        case 'status':
          comparison = a.status.localeCompare(b.status)
          break
      }
      return sortOrder === 'asc' ? comparison : -comparison
    })

    return sorted
  }, [allExceptions, searchQuery, severityFilter, statusFilter, typeFilter, sortBy, sortOrder])

  // 显示的异常列表（考虑展开/收起）
  const displayedExceptions = expanded ? filteredAndSortedExceptions : filteredAndSortedExceptions.slice(0, 5)

  // 计算汇总数据
  const totalExceptions = filteredAndSortedExceptions.length
  const criticalCount = allExceptions.filter(e => e.severity === 'Critical').length
  const highCount = allExceptions.filter(e => e.severity === 'High').length
  const mediumCount = allExceptions.filter(e => e.severity === 'Medium').length
  const lowCount = allExceptions.filter(e => e.severity === 'Low').length
  const openCount = allExceptions.filter(e => e.status === 'Open' || e.status === 'In_Progress').length

  // 按类型分组
  const typeCounts = allExceptions.reduce((acc, exc) => {
    acc[exc.exceptionType] = (acc[exc.exceptionType] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const handleExceptionClick = (exceptionId: string) => {
    if (onExceptionSelect) {
      onExceptionSelect(exceptionId)
    }
  }

  const handleSeverityCardClick = (severity: SeverityFilter) => {
    if (severityFilter === severity) {
      setSeverityFilter('all')
    } else {
      setSeverityFilter(severity)
    }
  }

  const handleStatusCardClick = (status: StatusFilter) => {
    if (statusFilter === status) {
      setStatusFilter('all')
    } else {
      setStatusFilter(status)
    }
  }

  const handleSortChange = (newSortBy: SortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(newSortBy)
      setSortOrder('desc')
    }
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSeverityFilter('all')
    setStatusFilter('all')
    setTypeFilter('all')
  }

  const hasActiveFilters = severityFilter !== 'all' || statusFilter !== 'all' || typeFilter !== 'all' || searchQuery

  return (
    <Card className="shadow-xl border-2 border-red-100 w-96 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col">
      <CardContent className="p-4 flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="text-sm font-bold text-gray-900">Order Exceptions</h3>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/exceptions"
              className="text-xs text-red-600 hover:text-red-800 font-medium"
            >
              View All
            </Link>
            {onClose && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                title="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-3">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search exception..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="space-y-3 mb-4 flex-shrink-0">
          {/* Total Exceptions */}
          <div className="bg-red-50 p-3 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-600">Total Exceptions</span>
              <AlertTriangle className="w-4 h-4 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {totalExceptions}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {openCount} open • {criticalCount + highCount} require action
            </p>
          </div>

          {/* Severity Breakdown - Clickable Cards */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleSeverityCardClick('Critical')}
              className={`p-2 rounded transition-all ${
                severityFilter === 'Critical' 
                  ? 'bg-red-100 border-2 border-red-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Critical</span>
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
              </div>
              <p className="text-lg font-bold text-gray-900">{criticalCount}</p>
            </button>
            <button
              onClick={() => handleSeverityCardClick('High')}
              className={`p-2 rounded transition-all ${
                severityFilter === 'High' 
                  ? 'bg-orange-100 border-2 border-orange-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">High</span>
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              </div>
              <p className="text-lg font-bold text-gray-900">{highCount}</p>
            </button>
            <button
              onClick={() => handleStatusCardClick('Open')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'Open' 
                  ? 'bg-yellow-100 border-2 border-yellow-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Open</span>
                <Clock className="w-3 h-3 text-yellow-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{openCount}</p>
            </button>
            <button
              onClick={() => handleStatusCardClick('In_Progress')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'In_Progress' 
                  ? 'bg-blue-100 border-2 border-blue-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">In Progress</span>
                <CheckCircle2 className="w-3 h-3 text-blue-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">
                {allExceptions.filter(e => e.status === 'In_Progress').length}
              </p>
            </button>
          </div>
        </div>

        {/* Filter & Sort Controls */}
        {hasActiveFilters && (
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center space-x-2 flex-wrap gap-1">
              {severityFilter !== 'all' && (
                <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded flex items-center space-x-1">
                  <span>{severityFilter}</span>
                  <button onClick={() => setSeverityFilter('all')} className="hover:text-red-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {statusFilter !== 'all' && (
                <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded flex items-center space-x-1">
                  <span>{statusFilter}</span>
                  <button onClick={() => setStatusFilter('all')} className="hover:text-red-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {typeFilter !== 'all' && (
                <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded flex items-center space-x-1">
                  <span>{exceptionTypeLabels[typeFilter as ExceptionType]}</span>
                  <button onClick={() => setTypeFilter('all')} className="hover:text-red-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {searchQuery && (
                <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded flex items-center space-x-1">
                  <span>Search: {searchQuery}</span>
                  <button onClick={() => setSearchQuery('')} className="hover:text-red-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
            <button
              onClick={clearFilters}
              className="text-xs text-red-600 hover:text-red-800 font-medium"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Sort Controls */}
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="text-gray-600">Sort by:</span>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => handleSortChange('date')}
              className={`px-2 py-1 rounded ${
                sortBy === 'date' 
                  ? 'bg-red-100 text-red-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Date {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              onClick={() => handleSortChange('severity')}
              className={`px-2 py-1 rounded ${
                sortBy === 'severity' 
                  ? 'bg-red-100 text-red-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Severity {sortBy === 'severity' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              onClick={() => handleSortChange('type')}
              className={`px-2 py-1 rounded ${
                sortBy === 'type' 
                  ? 'bg-red-100 text-red-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Type {sortBy === 'type' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
          </div>
        </div>

        {/* Exception List */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold text-gray-700">
              {hasActiveFilters ? 'Filtered Exceptions' : 'Recent Exceptions'}
            </h4>
            <span className="text-xs text-gray-500">
              Showing {displayedExceptions.length} of {filteredAndSortedExceptions.length}
            </span>
          </div>
          {displayedExceptions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-gray-400" />
              <p className="text-xs">No exceptions found</p>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-red-600 hover:text-red-800 mt-2"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              {displayedExceptions.map((exception) => (
                <div
                  key={exception.exceptionId}
                  className="group p-2 border border-gray-200 rounded-lg hover:bg-red-50 hover:border-red-300 cursor-pointer transition-all"
                >
                  <div className="flex items-start justify-between mb-1">
                    <div 
                      className="flex items-center space-x-2 flex-1"
                      onClick={() => handleExceptionClick(exception.exceptionId)}
                    >
                      <AlertTriangle className={`w-3.5 h-3.5 flex-shrink-0 ${
                        exception.severity === 'Critical' ? 'text-red-600' :
                        exception.severity === 'High' ? 'text-orange-600' :
                        exception.severity === 'Medium' ? 'text-yellow-600' :
                        'text-blue-600'
                      }`} />
                      <span className="text-xs font-semibold text-gray-900 flex-1 line-clamp-1">
                        {exception.title}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Badge className={`text-[10px] px-1.5 py-0.5 ${severityColors[exception.severity]}`}>
                        {exception.severity}
                      </Badge>
                      <Link
                        to={`/exceptions/${exception.exceptionId}`}
                        onClick={(e) => e.stopPropagation()}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-200 rounded"
                        title="View Details"
                      >
                        <ExternalLink className="w-3 h-3 text-red-600" />
                      </Link>
                    </div>
                  </div>
                  <div 
                    className="text-xs text-gray-600 mt-1"
                    onClick={() => handleExceptionClick(exception.exceptionId)}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-gray-500">
                        {exceptionTypeLabels[exception.exceptionType]}
                      </span>
                      <span className="text-[10px] text-gray-500">
                        {formatDate(exception.detectedAt)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {exception.referenceType === 'SHIPMENT' && (
                          <div className="flex items-center space-x-1 text-gray-500">
                            <Ship className="w-3 h-3" />
                            <span className="text-[10px]">{exception.referenceId}</span>
                          </div>
                        )}
                        {exception.referenceType === 'CONTAINER' && (
                          <div className="flex items-center space-x-1 text-gray-500">
                            <Package className="w-3 h-3" />
                            <span className="text-[10px]">{exception.referenceId}</span>
                          </div>
                        )}
                        {exception.referenceType === 'SKU' && (
                          <div className="flex items-center space-x-1 text-gray-500">
                            <Package className="w-3 h-3" />
                            <span className="text-[10px]">{exception.referenceId}</span>
                          </div>
                        )}
                      </div>
                      <Badge className={`text-[10px] px-1.5 py-0.5 ${
                        exception.status === 'Open' ? 'bg-yellow-100 text-yellow-700' :
                        exception.status === 'In_Progress' ? 'bg-blue-100 text-blue-700' :
                        exception.status === 'Resolved' ? 'bg-green-100 text-green-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {exception.status}
                      </Badge>
                    </div>
                    {exception.impact && (
                      <div className="mt-1 text-[10px] text-gray-500">
                        {exception.impact.impactType === 'ETA' && exception.impact.estimatedDelay && (
                          <span>Delay: {exception.impact.estimatedDelay} days</span>
                        )}
                        {exception.impact.impactType === 'Cost' && exception.impact.estimatedCost && (
                          <span>Cost: ${exception.impact.estimatedCost}</span>
                        )}
                        {exception.impact.impactType === 'Stock' && exception.impact.stockOutRisk && (
                          <span>Stock Out Risk: {exception.impact.stockOutRisk}%</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* Show More/Less Button */}
          {filteredAndSortedExceptions.length > 5 && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <button
                onClick={() => setExpanded(!expanded)}
                className="w-full text-center text-xs text-red-600 hover:text-red-800 font-medium flex items-center justify-center space-x-1"
              >
                <span>{expanded ? 'Show Less' : `Show More (${filteredAndSortedExceptions.length - 5} more)`}</span>
                {expanded ? (
                  <ChevronUp className="w-3 h-3" />
                ) : (
                  <ChevronDown className="w-3 h-3" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-3 pt-3 border-t border-gray-200 flex-shrink-0">
          <Link
            to="/exceptions"
            className="block w-full text-center px-3 py-2 bg-red-600 text-white text-xs font-medium rounded-lg hover:bg-red-700 transition-colors"
          >
            View All Exceptions
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

