import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { CheckCircle2, MapPin, Search, X, TrendingUp, Clock, AlertTriangle, DollarSign, Calendar, FileText, Package, Shield, FileCheck } from 'lucide-react'
import { mockCustomsReleaseStatuses } from '@/data/mockCustomsReleaseStatus'
import { formatDate } from '@/lib/utils'
import type { CustomsReleaseStatus, CustomsReleaseStatusType } from '@/types/customsReleaseStatus'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

export function CustomsReleaseStatusView() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list'] // Customs Release Status 支持 map, list
  
  const [filterStatus, setFilterStatus] = useState<CustomsReleaseStatusType | 'all'>('all')
  const [filterPort, setFilterPort] = useState<string>('all')
  const [selectedStatusId, setSelectedStatusId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')

  // 过滤后的记录
  const filteredStatuses = useMemo(() => {
    let result = mockCustomsReleaseStatuses

    // 状态过滤
    if (filterStatus !== 'all') {
      result = result.filter(status => status.status === filterStatus)
    }

    // 港口过滤
    if (filterPort !== 'all') {
      result = result.filter(status => status.portId === filterPort)
    }

    // 搜索过滤
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(status => 
        status.entryNumber.toLowerCase().includes(query) ||
        status.containerNumber.toLowerCase().includes(query) ||
        status.shipmentNumber?.toLowerCase().includes(query) ||
        status.poNumber?.toLowerCase().includes(query) ||
        status.portName.toLowerCase().includes(query)
      )
    }

    return result
  }, [filterStatus, filterPort, searchQuery])

  // 统计数据
  const stats = useMemo(() => {
    const statusCounts = mockCustomsReleaseStatuses.reduce((acc, status) => {
      acc[status.status] = (acc[status.status] || 0) + 1
      return acc
    }, {} as Record<CustomsReleaseStatusType, number>)

    const portCounts = mockCustomsReleaseStatuses.reduce((acc, status) => {
      acc[status.portId] = (acc[status.portId] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const totalDutyTax = mockCustomsReleaseStatuses.reduce((sum, status) => sum + (status.totalDutyTax || 0), 0)
    const releasedCount = mockCustomsReleaseStatuses.filter(status => status.status === 'Released').length
    const inProgressCount = mockCustomsReleaseStatuses.filter(status => 
      status.status === 'Under Review' || status.status === 'Inspection'
    ).length
    const holdCount = mockCustomsReleaseStatuses.filter(status => status.status === 'Hold').length

    return {
      total: mockCustomsReleaseStatuses.length,
      statusCounts,
      portCounts,
      totalDutyTax,
      releasedCount,
      inProgressCount,
      holdCount,
    }
  }, [])

  // 获取状态颜色
  const getStatusColor = (status: CustomsReleaseStatusType): string => {
    const colors: Record<CustomsReleaseStatusType, string> = {
      'Declaration Submitted': '#9ca3af',
      'Under Review': '#3b82f6',
      'Inspection': '#eab308',
      'Hold': '#ef4444',
      'Released': '#22c55e',
      'Partial Release': '#10b981',
      'Rejected': '#dc2626',
    }
    return colors[status] || '#6b7280'
  }

  const getStatusColorClasses = (status: CustomsReleaseStatusType): { bg: string; text: string } => {
    const colors: Record<CustomsReleaseStatusType, { bg: string; text: string }> = {
      'Declaration Submitted': { bg: 'bg-gray-100', text: 'text-gray-700' },
      'Under Review': { bg: 'bg-blue-100', text: 'text-blue-700' },
      'Inspection': { bg: 'bg-yellow-100', text: 'text-yellow-700' },
      'Hold': { bg: 'bg-red-100', text: 'text-red-700' },
      'Released': { bg: 'bg-green-100', text: 'text-green-700' },
      'Partial Release': { bg: 'bg-emerald-100', text: 'text-emerald-700' },
      'Rejected': { bg: 'bg-red-100', text: 'text-red-700' },
    }
    return colors[status] || { bg: 'bg-gray-100', text: 'text-gray-700' }
  }

  const selectedStatus = filteredStatuses.find(s => s.id === selectedStatusId)
  const ports = useMemo(() => {
    const unique = new Set(mockCustomsReleaseStatuses.map(s => s.portId))
    return Array.from(unique).map(id => {
      const status = mockCustomsReleaseStatuses.find(s => s.portId === id)
      return { id, name: status?.portName || id }
    })
  }, [])

  return (
    <div className="h-full flex">
      {/* Left Sidebar - View Switcher */}
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Map View */}
        {viewMode === 'map' && (
          <div className="relative h-full w-full">
            {/* Search Bar - Top Center */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10 w-96">
              <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by Entry Number, Container, Shipment, PO..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {searchQuery && (
                  <div className="mt-2 text-xs text-gray-600">
                    Found {filteredStatuses.length} entr{filteredStatuses.length !== 1 ? 'ies' : 'y'}
                  </div>
                )}
              </div>
            </div>

            {/* Map Component */}
            <ComposableMap
              projection="geoMercator"
              className="w-full h-full"
              projectionConfig={{
                scale: 400,
                center: [-100, 40] // 美国中心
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

                {/* Port Markers */}
                {filteredStatuses.map((status) => {
                  if (!status.portCoordinates) return null
                  
                  const color = getStatusColor(status.status)
                  const isSelected = status.id === selectedStatusId
                  
                  return (
                    <Marker
                      key={status.id}
                      coordinates={status.portCoordinates}
                      onClick={() => setSelectedStatusId(status.id)}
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
                        {/* Shield icon - simple SVG path */}
                        <g transform="translate(-6, -6)">
                          <path
                            d="M 6 2 L 10 4 L 10 8 L 6 10 L 2 8 L 2 4 Z"
                            fill="#fff"
                            stroke="none"
                          />
                          <path
                            d="M 6 4 L 8 5 L 8 7 L 6 8 L 4 7 L 4 5 Z"
                            fill={color}
                            stroke="none"
                          />
                        </g>
                        {/* Status indicator */}
                        {status.status === 'Released' && (
                          <circle
                            r={3}
                            fill="#22c55e"
                            stroke="#fff"
                            strokeWidth={1}
                            cx={8}
                            cy={-8}
                          />
                        )}
                        {status.status === 'Hold' && (
                          <circle
                            r={3}
                            fill="#ef4444"
                            stroke="#fff"
                            strokeWidth={1}
                            cx={-8}
                            cy={-8}
                          />
                        )}
                      </g>
                    </Marker>
                  )
                })}
              </ZoomableGroup>
            </ComposableMap>

            {/* Statistics Overlay - Top Right */}
            <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 w-80">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Customs Release Summary</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-blue-600" />
                    <span className="text-xs text-gray-600">Total Entries</span>
                  </div>
                  <span className="text-sm font-bold text-blue-600">
                    {stats.total}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-gray-600">Released</span>
                  </div>
                  <span className="text-sm font-bold text-green-600">
                    {stats.releasedCount}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span className="text-xs text-gray-600">In Progress</span>
                  </div>
                  <span className="text-sm font-bold text-blue-600">
                    {stats.inProgressCount}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span className="text-xs text-gray-600">On Hold</span>
                  </div>
                  <span className="text-sm font-bold text-red-600">
                    {stats.holdCount}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-yellow-600" />
                    <span className="text-xs text-gray-600">Total Duty/Tax</span>
                  </div>
                  <span className="text-sm font-bold text-yellow-600">
                    ${stats.totalDutyTax.toLocaleString()}
                  </span>
                </div>

                {/* Status Distribution */}
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-700 mb-2">By Status</p>
                  <div className="space-y-1.5">
                    {Object.entries(stats.statusCounts).map(([status, count]) => (
                      <div key={status} className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 truncate">{status}</span>
                        <span className="font-medium text-gray-900">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Status Filter */}
              <div className="mt-4 pt-3 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-700 mb-2">Filter by Status</p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setFilterStatus('all')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      filterStatus === 'all'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All ({stats.total})
                  </button>
                  {Object.entries(stats.statusCounts).map(([status, count]) => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status as CustomsReleaseStatusType)}
                      className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                        filterStatus === status
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {status.split(' ')[0]} ({count})
                    </button>
                  ))}
                </div>
              </div>

              {/* Port Filter */}
              <div className="mt-4 pt-3 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-700 mb-2">Filter by Port</p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setFilterPort('all')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      filterPort === 'all'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All
                  </button>
                  {ports.map((port) => (
                    <button
                      key={port.id}
                      onClick={() => setFilterPort(port.id)}
                      className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors truncate max-w-[100px] ${
                        filterPort === port.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                      title={`${port.name} (${stats.portCounts[port.id] || 0})`}
                    >
                      {port.name.split(' ')[0]} ({stats.portCounts[port.id] || 0})
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Legend - Bottom Right */}
            <div className="absolute bottom-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3">
              <h3 className="text-xs font-semibold text-gray-900 mb-2">Status Legend</h3>
              <div className="space-y-1.5">
                {['Declaration Submitted', 'Under Review', 'Inspection', 'Hold', 'Released'].map((status) => (
                  <div key={status} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: getStatusColor(status as CustomsReleaseStatusType) }}
                    ></div>
                    <span className="text-xs text-gray-600">{status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Status Detail Panel - Left Side */}
            {selectedStatus && (
              <div className="absolute top-4 left-4 z-10 w-96">
                <Card className="bg-white/95 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Shield className="w-5 h-5 text-blue-600" />
                          <h3 className="text-lg font-bold text-gray-900">
                            {selectedStatus.entryNumber}
                          </h3>
                        </div>
                        <p className="text-xs text-gray-600">{selectedStatus.containerNumber}</p>
                      </div>
                      <button
                        onClick={() => setSelectedStatusId(null)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-3">
                      {/* Status */}
                      <div className="flex items-center gap-2">
                        <span 
                          className="px-3 py-1 text-xs font-semibold rounded-full"
                          style={{ 
                            backgroundColor: `${getStatusColor(selectedStatus.status)}20`,
                            color: getStatusColor(selectedStatus.status)
                          }}
                        >
                          {selectedStatus.status}
                        </span>
                        {selectedStatus.examRequired && (
                          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-700">
                            Exam Required
                          </span>
                        )}
                      </div>

                      {/* Port Info */}
                      <div className="bg-blue-50 p-3 rounded">
                        <div className="flex items-start gap-2 text-xs">
                          <MapPin className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-gray-600">Port</p>
                            <p className="font-medium text-gray-900">
                              {selectedStatus.portName}
                            </p>
                            <p className="text-gray-500">
                              {selectedStatus.portLocation}
                            </p>
                            {selectedStatus.customsOffice && (
                              <p className="text-gray-500 mt-1">
                                Customs: {selectedStatus.customsOffice}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Container Info */}
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <p className="text-gray-600">Container</p>
                            <p className="font-medium text-gray-900">{selectedStatus.containerNumber}</p>
                            {selectedStatus.containerType && (
                              <p className="text-gray-500">{selectedStatus.containerType}</p>
                            )}
                          </div>
                          <div>
                            <p className="text-gray-600">Shipment</p>
                            <p className="font-medium text-gray-900">{selectedStatus.shipmentNumber || 'N/A'}</p>
                            {selectedStatus.poNumber && (
                              <p className="text-gray-500">PO: {selectedStatus.poNumber}</p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Timeline Info */}
                      <div className="bg-yellow-50 p-3 rounded">
                        <div className="space-y-2 text-xs">
                          {selectedStatus.declarationSubmittedDate && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3 text-gray-600" />
                                <span className="text-gray-600">Submitted</span>
                              </div>
                              <span className="font-medium text-gray-900">
                                {formatDate(selectedStatus.declarationSubmittedDate)}
                              </span>
                            </div>
                          )}
                          {selectedStatus.underReviewDate && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-blue-600" />
                                <span className="text-gray-600">Under Review</span>
                              </div>
                              <span className="font-medium text-gray-900">
                                {formatDate(selectedStatus.underReviewDate)}
                              </span>
                            </div>
                          )}
                          {selectedStatus.inspectionDate && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <FileCheck className="w-3 h-3 text-yellow-600" />
                                <span className="text-gray-600">Inspection</span>
                              </div>
                              <span className="font-medium text-gray-900">
                                {formatDate(selectedStatus.inspectionDate)}
                              </span>
                            </div>
                          )}
                          {selectedStatus.holdDate && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3 text-red-600" />
                                <span className="text-gray-600">Hold</span>
                              </div>
                              <span className="font-medium text-gray-900">
                                {formatDate(selectedStatus.holdDate)}
                              </span>
                            </div>
                          )}
                          {selectedStatus.releasedDate && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-green-600" />
                                <span className="text-gray-600">Released</span>
                              </div>
                              <span className="font-medium text-gray-900">
                                {formatDate(selectedStatus.releasedDate)}
                              </span>
                            </div>
                          )}
                          {selectedStatus.clearanceDuration && (
                            <div className="flex items-center justify-between pt-2 border-t border-yellow-200">
                              <span className="text-gray-600">Duration</span>
                              <span className="font-medium text-gray-900">
                                {selectedStatus.clearanceDuration} days
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Duty/Tax Info */}
                      {selectedStatus.totalDutyTax && (
                        <div className="grid grid-cols-2 gap-2">
                          {selectedStatus.dutyAmount && (
                            <div className="bg-white p-2 rounded border border-gray-200">
                              <p className="text-xs text-gray-600">Duty</p>
                              <p className="text-lg font-bold text-gray-900">${selectedStatus.dutyAmount.toLocaleString()}</p>
                            </div>
                          )}
                          {selectedStatus.taxAmount && (
                            <div className="bg-white p-2 rounded border border-gray-200">
                              <p className="text-xs text-gray-600">Tax</p>
                              <p className="text-lg font-bold text-gray-900">${selectedStatus.taxAmount.toLocaleString()}</p>
                            </div>
                          )}
                          <div className="bg-white p-2 rounded border border-gray-200 col-span-2">
                            <p className="text-xs text-gray-600">Total Duty/Tax</p>
                            <p className="text-2xl font-bold text-green-600">${selectedStatus.totalDutyTax.toLocaleString()}</p>
                            <p className="text-xs text-gray-500">{selectedStatus.currency || 'USD'}</p>
                          </div>
                        </div>
                      )}

                      {/* HS Code */}
                      {selectedStatus.hsCode && (
                        <div className="bg-purple-50 p-2 rounded">
                          <p className="text-xs text-gray-600 mb-1">HS Code</p>
                          <p className="text-sm font-medium text-gray-900">{selectedStatus.hsCode}</p>
                        </div>
                      )}

                      {/* Exam Info */}
                      {selectedStatus.examRequired && (
                        <div className="bg-yellow-50 p-3 rounded">
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center gap-1 mb-1">
                              <FileCheck className="w-3 h-3 text-yellow-600" />
                              <span className="font-semibold text-yellow-700">Exam Required</span>
                            </div>
                            {selectedStatus.examType && (
                              <div>
                                <p className="text-gray-600">Type</p>
                                <p className="font-medium text-gray-900">{selectedStatus.examType}</p>
                              </div>
                            )}
                            {selectedStatus.examResult && (
                              <div>
                                <p className="text-gray-600">Result</p>
                                <p className={`font-medium ${
                                  selectedStatus.examResult === 'Passed' ? 'text-green-700' :
                                  selectedStatus.examResult === 'Failed' ? 'text-red-700' :
                                  'text-yellow-700'
                                }`}>
                                  {selectedStatus.examResult}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Hold Info */}
                      {selectedStatus.status === 'Hold' && selectedStatus.holdReason && (
                        <div className="bg-red-50 p-3 rounded">
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center gap-1 mb-1">
                              <AlertTriangle className="w-3 h-3 text-red-600" />
                              <span className="font-semibold text-red-700">On Hold</span>
                            </div>
                            <div>
                              <p className="text-gray-600">Reason</p>
                              <p className="font-medium text-red-900">{selectedStatus.holdReason}</p>
                            </div>
                            {selectedStatus.holdDuration && (
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Duration</span>
                                <span className="font-medium text-gray-900">
                                  {selectedStatus.holdDuration} days
                                </span>
                              </div>
                            )}
                            {selectedStatus.actionRequired && (
                              <div className="pt-2 border-t border-red-200">
                                <p className="text-gray-600">Action Required</p>
                                <p className="text-red-700">{selectedStatus.actionRequired}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Expected vs Actual */}
                      {selectedStatus.expectedClearanceDate && (
                        <div className="bg-green-50 p-3 rounded">
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="text-gray-600">Expected Release</span>
                              <span className="font-medium text-gray-900">
                                {formatDate(selectedStatus.expectedClearanceDate)}
                              </span>
                            </div>
                            {selectedStatus.actualClearanceDate && (
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Actual Release</span>
                                <span className="font-medium text-green-600">
                                  {formatDate(selectedStatus.actualClearanceDate)}
                                </span>
                              </div>
                            )}
                            {selectedStatus.delayDays && selectedStatus.delayDays > 0 && (
                              <div className="flex items-center justify-between pt-2 border-t border-green-200">
                                <span className="text-red-600">Delay</span>
                                <span className="font-medium text-red-600">
                                  {selectedStatus.delayDays} days
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Customs Broker */}
                      {selectedStatus.customsBroker && (
                        <div className="bg-blue-50 p-2 rounded">
                          <p className="text-xs text-gray-600 mb-1">Customs Broker</p>
                          <p className="text-sm font-medium text-gray-900">{selectedStatus.customsBroker}</p>
                          {selectedStatus.customsBrokerContact && (
                            <p className="text-xs text-gray-500">{selectedStatus.customsBrokerContact}</p>
                          )}
                        </div>
                      )}

                      {/* Documents */}
                      {(selectedStatus.documentsRequired?.length || selectedStatus.documentsSubmitted?.length) && (
                        <div className="bg-purple-50 p-3 rounded">
                          <div className="space-y-2 text-xs">
                            {selectedStatus.documentsRequired && selectedStatus.documentsRequired.length > 0 && (
                              <div>
                                <p className="text-gray-600 mb-1">Documents Required</p>
                                <div className="space-y-1">
                                  {selectedStatus.documentsRequired.map((doc, idx) => (
                                    <div key={idx} className="flex items-center gap-1">
                                      <FileText className="w-3 h-3 text-red-600" />
                                      <span className="text-red-700">{doc}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                            {selectedStatus.documentsSubmitted && selectedStatus.documentsSubmitted.length > 0 && (
                              <div>
                                <p className="text-gray-600 mb-1">Documents Submitted</p>
                                <div className="space-y-1">
                                  {selectedStatus.documentsSubmitted.map((doc, idx) => (
                                    <div key={idx} className="flex items-center gap-1">
                                      <CheckCircle2 className="w-3 h-3 text-green-600" />
                                      <span className="text-green-700">{doc}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Notes */}
                      {selectedStatus.notes && selectedStatus.notes.length > 0 && (
                        <div className="pt-3 border-t border-gray-200">
                          <p className="text-xs font-semibold text-gray-700 mb-2">Notes</p>
                          <div className="space-y-1">
                            {selectedStatus.notes.map((note, idx) => (
                              <p key={idx} className="text-xs text-gray-600">{note}</p>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Delay Reason */}
                      {selectedStatus.delayReason && (
                        <div className="bg-orange-50 p-2 rounded">
                          <p className="text-xs font-semibold text-orange-700 mb-1">Delay Reason</p>
                          <p className="text-xs text-orange-600">{selectedStatus.delayReason}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <div className="h-full flex flex-col bg-gray-50 overflow-hidden">
            {/* Header with Summary */}
            <div className="flex-shrink-0 bg-white border-b border-gray-200 p-4">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900">Customs Release Status</h2>
                <p className="text-sm text-gray-600 mt-1">
                  海关放行状态管理
                </p>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Total Entries</p>
                        <p className="text-2xl font-bold text-blue-600 mt-1">
                          {stats.total}
                        </p>
                      </div>
                      <FileCheck className="w-8 h-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Released</p>
                        <p className="text-2xl font-bold text-green-600 mt-1">
                          {stats.releasedCount}
                        </p>
                      </div>
                      <CheckCircle2 className="w-8 h-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">In Progress</p>
                        <p className="text-2xl font-bold text-blue-600 mt-1">
                          {stats.inProgressCount}
                        </p>
                      </div>
                      <Clock className="w-8 h-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Total Duty/Tax</p>
                        <p className="text-2xl font-bold text-yellow-600 mt-1">
                          ${(stats.totalDutyTax / 1000).toFixed(1)}K
                        </p>
                      </div>
                      <DollarSign className="w-8 h-8 text-yellow-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Search Bar */}
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by Entry Number, Container, Shipment, PO..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Filter Buttons */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    filterStatus === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Status ({stats.total})
                </button>
                {Object.entries(stats.statusCounts).map(([status, count]) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status as CustomsReleaseStatusType)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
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

            {/* Statuses List */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-1 gap-4">
                {filteredStatuses.map((status) => {
                  const statusColors = getStatusColorClasses(status.status)
                  const isSelected = status.id === selectedStatusId

                  return (
                    <Card 
                      key={status.id} 
                      className={`hover:shadow-lg transition-shadow cursor-pointer ${
                        isSelected ? 'ring-2 ring-blue-500' : ''
                      }`}
                      onClick={() => setSelectedStatusId(status.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Shield className="w-5 h-5 text-blue-600" />
                              <h3 className="text-lg font-bold text-gray-900">
                                {status.entryNumber}
                              </h3>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span 
                                className="px-3 py-1 text-xs font-semibold rounded-full"
                                style={{ 
                                  backgroundColor: `${getStatusColor(status.status)}20`,
                                  color: getStatusColor(status.status)
                                }}
                              >
                                {status.status}
                              </span>
                              {status.examRequired && (
                                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-700">
                                  Exam Required
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            {status.totalDutyTax && (
                              <>
                                <p className="text-xs text-gray-600">Duty/Tax</p>
                                <p className="text-lg font-bold text-green-600">
                                  ${status.totalDutyTax.toLocaleString()}
                                </p>
                              </>
                            )}
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent>
                        {/* Container and Port Info */}
                        <div className="bg-blue-50 p-3 rounded mb-3">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <p className="text-xs text-gray-600">Container</p>
                              <p className="text-sm font-semibold text-blue-900">{status.containerNumber}</p>
                              {status.containerType && (
                                <p className="text-xs text-gray-500">{status.containerType}</p>
                              )}
                            </div>
                            <div>
                              <p className="text-xs text-gray-600">Port</p>
                              <p className="text-sm font-semibold text-gray-900">{status.portName}</p>
                              <p className="text-xs text-gray-500">{status.portLocation}</p>
                            </div>
                          </div>
                        </div>

                        {/* Shipment and PO Info */}
                        {(status.shipmentNumber || status.poNumber) && (
                          <div className="bg-gray-50 p-3 rounded mb-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {status.shipmentNumber && (
                                <div>
                                  <p className="text-xs text-gray-600">Shipment</p>
                                  <p className="text-sm font-medium text-gray-900">{status.shipmentNumber}</p>
                                </div>
                              )}
                              {status.poNumber && (
                                <div>
                                  <p className="text-xs text-gray-600">PO Number</p>
                                  <p className="text-sm font-medium text-gray-900">{status.poNumber}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Timeline */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
                          {status.declarationSubmittedDate && (
                            <div className="bg-gray-50 p-3 rounded">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-gray-600" />
                                <div>
                                  <p className="text-xs text-gray-600">Submitted</p>
                                  <p className="text-sm font-medium text-gray-900">
                                    {formatDate(status.declarationSubmittedDate)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                          {status.underReviewDate && (
                            <div className="bg-gray-50 p-3 rounded">
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-blue-600" />
                                <div>
                                  <p className="text-xs text-gray-600">Under Review</p>
                                  <p className="text-sm font-medium text-gray-900">
                                    {formatDate(status.underReviewDate)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                          {status.releasedDate && (
                            <div className="bg-gray-50 p-3 rounded">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                <div>
                                  <p className="text-xs text-gray-600">Released</p>
                                  <p className="text-sm font-medium text-gray-900">
                                    {formatDate(status.releasedDate)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Duty/Tax Info */}
                        {status.totalDutyTax && (
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                            {status.dutyAmount && (
                              <div className="bg-white p-2 rounded border border-gray-200 text-center">
                                <p className="text-xs text-gray-600">Duty</p>
                                <p className="text-sm font-bold text-gray-900">${status.dutyAmount.toLocaleString()}</p>
                              </div>
                            )}
                            {status.taxAmount && (
                              <div className="bg-white p-2 rounded border border-gray-200 text-center">
                                <p className="text-xs text-gray-600">Tax</p>
                                <p className="text-sm font-bold text-gray-900">${status.taxAmount.toLocaleString()}</p>
                              </div>
                            )}
                            {status.clearanceDuration && (
                              <div className="bg-white p-2 rounded border border-gray-200 text-center">
                                <p className="text-xs text-gray-600">Duration</p>
                                <p className="text-sm font-bold text-gray-900">{status.clearanceDuration} days</p>
                              </div>
                            )}
                            <div className="bg-white p-2 rounded border border-gray-200 text-center">
                              <p className="text-xs text-gray-600">Total</p>
                              <p className="text-lg font-bold text-green-600">${status.totalDutyTax.toLocaleString()}</p>
                            </div>
                          </div>
                        )}

                        {/* Exam Info */}
                        {status.examRequired && (
                          <div className="bg-yellow-50 p-3 rounded mb-3">
                            <div className="flex items-start gap-2">
                              <FileCheck className="w-4 h-4 text-yellow-600 mt-0.5" />
                              <div className="flex-1">
                                <p className="text-xs font-semibold text-yellow-700 mb-1">Exam Required</p>
                                {status.examType && (
                                  <p className="text-sm font-medium text-gray-900">Type: {status.examType}</p>
                                )}
                                {status.examResult && (
                                  <p className={`text-xs mt-1 ${
                                    status.examResult === 'Passed' ? 'text-green-700' :
                                    status.examResult === 'Failed' ? 'text-red-700' :
                                    'text-yellow-700'
                                  }`}>
                                    Result: {status.examResult}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Hold Info */}
                        {status.status === 'Hold' && status.holdReason && (
                          <div className="bg-red-50 p-3 rounded mb-3">
                            <div className="flex items-start gap-2">
                              <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                              <div className="flex-1">
                                <p className="text-xs font-semibold text-red-700 mb-1">On Hold</p>
                                <p className="text-sm font-medium text-red-900">{status.holdReason}</p>
                                {status.holdDuration && (
                                  <p className="text-xs text-gray-600 mt-1">
                                    Duration: {status.holdDuration} days
                                  </p>
                                )}
                                {status.actionRequired && (
                                  <p className="text-xs text-red-600 mt-1">
                                    Action: {status.actionRequired}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Expected vs Actual */}
                        {status.expectedClearanceDate && (
                          <div className="bg-green-50 p-3 rounded mb-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <div>
                                <p className="text-xs text-gray-600">Expected Release</p>
                                <p className="text-sm font-medium text-gray-900">
                                  {formatDate(status.expectedClearanceDate)}
                                </p>
                              </div>
                              {status.actualClearanceDate && (
                                <div>
                                  <p className="text-xs text-gray-600">Actual Release</p>
                                  <p className="text-sm font-medium text-green-600">
                                    {formatDate(status.actualClearanceDate)}
                                  </p>
                                </div>
                              )}
                              {status.delayDays && status.delayDays > 0 && (
                                <div className="col-span-2 pt-2 border-t border-green-200">
                                  <p className="text-xs text-red-600">
                                    Delay: {status.delayDays} days - {status.delayReason}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* HS Code and Customs Broker */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                          {status.hsCode && (
                            <div className="bg-purple-50 p-3 rounded">
                              <p className="text-xs text-gray-600 mb-1">HS Code</p>
                              <p className="text-sm font-medium text-gray-900">{status.hsCode}</p>
                            </div>
                          )}
                          {status.customsBroker && (
                            <div className="bg-blue-50 p-3 rounded">
                              <p className="text-xs text-gray-600 mb-1">Customs Broker</p>
                              <p className="text-sm font-medium text-gray-900">{status.customsBroker}</p>
                              {status.customsBrokerContact && (
                                <p className="text-xs text-gray-500">{status.customsBrokerContact}</p>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Documents */}
                        {(status.documentsRequired?.length || status.documentsSubmitted?.length) && (
                          <div className="bg-purple-50 p-3 rounded mb-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {status.documentsRequired && status.documentsRequired.length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-gray-700 mb-2">Required</p>
                                  <div className="space-y-1">
                                    {status.documentsRequired.map((doc, idx) => (
                                      <div key={idx} className="flex items-center gap-1 text-xs">
                                        <FileText className="w-3 h-3 text-red-600" />
                                        <span className="text-red-700">{doc}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                              {status.documentsSubmitted && status.documentsSubmitted.length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-gray-700 mb-2">Submitted</p>
                                  <div className="space-y-1">
                                    {status.documentsSubmitted.map((doc, idx) => (
                                      <div key={idx} className="flex items-center gap-1 text-xs">
                                        <CheckCircle2 className="w-3 h-3 text-green-600" />
                                        <span className="text-green-700">{doc}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Notes */}
                        {status.notes && status.notes.length > 0 && (
                          <div className="pt-3 border-t border-gray-200">
                            <p className="text-xs font-semibold text-gray-700 mb-2">Notes</p>
                            <div className="space-y-1">
                              {status.notes.map((note, idx) => (
                                <p key={idx} className="text-xs text-gray-600">{note}</p>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {filteredStatuses.length === 0 && (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No entries found for the selected filters.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}


