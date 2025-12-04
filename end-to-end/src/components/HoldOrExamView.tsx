import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { FileCheck, MapPin, Search, X, TrendingUp, Clock, AlertTriangle, DollarSign, Calendar, CheckCircle2, FileText, Package, Shield, AlertCircle } from 'lucide-react'
import { mockHoldOrExamCases } from '@/data/mockHoldOrExam'
import { formatDate } from '@/lib/utils'
import type { HoldOrExam, HoldExamType, HoldExamStatus, HoldReason } from '@/types/holdOrExam'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

export function HoldOrExamView() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list'] // Hold or Exam 支持 map, list
  
  const [filterType, setFilterType] = useState<HoldExamType | 'all'>('all')
  const [filterStatus, setFilterStatus] = useState<HoldExamStatus | 'all'>('all')
  const [filterPort, setFilterPort] = useState<string>('all')
  const [filterHoldStatus, setFilterHoldStatus] = useState<'all' | 'on-hold' | 'released'>('all')
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')

  // 过滤后的记录
  const filteredCases = useMemo(() => {
    let result = mockHoldOrExamCases

    // 类型过滤
    if (filterType !== 'all') {
      result = result.filter(case_ => case_.examType === filterType)
    }

    // 状态过滤
    if (filterStatus !== 'all') {
      result = result.filter(case_ => case_.status === filterStatus)
    }

    // 港口过滤
    if (filterPort !== 'all') {
      result = result.filter(case_ => case_.portId === filterPort)
    }

    // 扣留状态过滤
    if (filterHoldStatus === 'on-hold') {
      result = result.filter(case_ => case_.isOnHold)
    } else if (filterHoldStatus === 'released') {
      result = result.filter(case_ => !case_.isOnHold && case_.status === 'Released')
    }

    // 搜索过滤
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(case_ => 
        case_.caseNumber.toLowerCase().includes(query) ||
        case_.containerNumber.toLowerCase().includes(query) ||
        case_.shipmentNumber?.toLowerCase().includes(query) ||
        case_.poNumber?.toLowerCase().includes(query) ||
        case_.entryNumber?.toLowerCase().includes(query) ||
        case_.portName.toLowerCase().includes(query)
      )
    }

    return result
  }, [filterType, filterStatus, filterPort, filterHoldStatus, searchQuery])

  // 统计数据
  const stats = useMemo(() => {
    const typeCounts = mockHoldOrExamCases.reduce((acc, case_) => {
      acc[case_.examType] = (acc[case_.examType] || 0) + 1
      return acc
    }, {} as Record<HoldExamType, number>)

    const statusCounts = mockHoldOrExamCases.reduce((acc, case_) => {
      acc[case_.status] = (acc[case_.status] || 0) + 1
      return acc
    }, {} as Record<HoldExamStatus, number>)

    const portCounts = mockHoldOrExamCases.reduce((acc, case_) => {
      acc[case_.portId] = (acc[case_.portId] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const totalCost = mockHoldOrExamCases.reduce((sum, case_) => sum + (case_.totalCost || 0), 0)
    const onHoldCount = mockHoldOrExamCases.filter(case_ => case_.isOnHold).length
    const releasedCount = mockHoldOrExamCases.filter(case_ => case_.status === 'Released').length

    return {
      total: mockHoldOrExamCases.length,
      typeCounts,
      statusCounts,
      portCounts,
      totalCost,
      onHoldCount,
      releasedCount,
    }
  }, [])

  // 获取状态颜色
  const getStatusColor = (status: HoldExamStatus, isOnHold: boolean): string => {
    if (isOnHold) return '#ef4444' // 扣留中 - 红色
    
    const colors: Record<HoldExamStatus, string> = {
      'Pending': '#9ca3af',
      'In Exam': '#eab308',
      'On Hold': '#ef4444',
      'Released': '#22c55e',
      'Partial Release': '#10b981',
      'Rejected': '#dc2626',
      'Resolved': '#059669',
    }
    return colors[status] || '#6b7280'
  }

  const getStatusColorClasses = (status: HoldExamStatus, isOnHold: boolean): { bg: string; text: string } => {
    if (isOnHold) return { bg: 'bg-red-100', text: 'text-red-700' }
    
    const colors: Record<HoldExamStatus, { bg: string; text: string }> = {
      'Pending': { bg: 'bg-gray-100', text: 'text-gray-700' },
      'In Exam': { bg: 'bg-yellow-100', text: 'text-yellow-700' },
      'On Hold': { bg: 'bg-red-100', text: 'text-red-700' },
      'Released': { bg: 'bg-green-100', text: 'text-green-700' },
      'Partial Release': { bg: 'bg-emerald-100', text: 'text-emerald-700' },
      'Rejected': { bg: 'bg-red-100', text: 'text-red-700' },
      'Resolved': { bg: 'bg-emerald-100', text: 'text-emerald-700' },
    }
    return colors[status] || { bg: 'bg-gray-100', text: 'text-gray-700' }
  }

  const getTypeColor = (type: HoldExamType): string => {
    const colors: Record<HoldExamType, string> = {
      'Document Exam': '#3b82f6',
      'Physical Exam': '#f97316',
      'Combined Exam': '#8b5cf6',
    }
    return colors[type] || '#6b7280'
  }

  const selectedCase = filteredCases.find(c => c.id === selectedCaseId)
  const ports = useMemo(() => {
    const unique = new Set(mockHoldOrExamCases.map(c => c.portId))
    return Array.from(unique).map(id => {
      const case_ = mockHoldOrExamCases.find(c => c.portId === id)
      return { id, name: case_?.portName || id }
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
                    placeholder="Search by Case Number, Container, Shipment, Entry..."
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
                    Found {filteredCases.length} case{filteredCases.length !== 1 ? 's' : ''}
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
                {filteredCases.map((case_) => {
                  if (!case_.portCoordinates) return null
                  
                  const color = getStatusColor(case_.status, case_.isOnHold)
                  const typeColor = getTypeColor(case_.examType)
                  const isSelected = case_.id === selectedCaseId
                  
                  return (
                    <Marker
                      key={case_.id}
                      coordinates={case_.portCoordinates}
                      onClick={() => setSelectedCaseId(case_.id)}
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
                        {/* FileCheck icon - simple SVG path */}
                        <g transform="translate(-6, -6)">
                          <rect x="2" y="4" width="8" height="10" fill="#fff" rx="1" />
                          <rect x="4" y="6" width="4" height="1" fill={color} />
                          <rect x="4" y="8" width="4" height="1" fill={color} />
                          <rect x="4" y="10" width="3" height="1" fill={color} />
                          <path d="M 4 2 L 6 0 L 8 2" stroke="#fff" strokeWidth="1" fill="none" />
                        </g>
                        {/* Type indicator */}
                        <circle
                          r={4}
                          fill={typeColor}
                          stroke="#fff"
                          strokeWidth={1}
                          cx={8}
                          cy={-8}
                        />
                        {/* Hold indicator */}
                        {case_.isOnHold && (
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
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Hold or Exam Summary</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-blue-600" />
                    <span className="text-xs text-gray-600">Total Cases</span>
                  </div>
                  <span className="text-sm font-bold text-blue-600">
                    {stats.total}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span className="text-xs text-gray-600">On Hold</span>
                  </div>
                  <span className="text-sm font-bold text-red-600">
                    {stats.onHoldCount}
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
                    <DollarSign className="w-4 h-4 text-yellow-600" />
                    <span className="text-xs text-gray-600">Total Cost</span>
                  </div>
                  <span className="text-sm font-bold text-yellow-600">
                    ${stats.totalCost.toLocaleString()}
                  </span>
                </div>

                {/* Type Distribution */}
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-700 mb-2">By Type</p>
                  <div className="space-y-1.5">
                    {Object.entries(stats.typeCounts).map(([type, count]) => (
                      <div key={type} className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 truncate">{type}</span>
                        <span className="font-medium text-gray-900">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Type Filter */}
              <div className="mt-4 pt-3 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-700 mb-2">Filter by Type</p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setFilterType('all')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      filterType === 'all'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All ({stats.total})
                  </button>
                  {Object.entries(stats.typeCounts).map(([type, count]) => (
                    <button
                      key={type}
                      onClick={() => setFilterType(type as HoldExamType)}
                      className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                        filterType === type
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {type.split(' ')[0]} ({count})
                    </button>
                  ))}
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
                    All
                  </button>
                  {Object.entries(stats.statusCounts).map(([status, count]) => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status as HoldExamStatus)}
                      className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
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

              {/* Hold Status Filter */}
              <div className="mt-4 pt-3 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-700 mb-2">Filter by Hold Status</p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setFilterHoldStatus('all')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      filterHoldStatus === 'all'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilterHoldStatus('on-hold')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      filterHoldStatus === 'on-hold'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    On Hold ({stats.onHoldCount})
                  </button>
                  <button
                    onClick={() => setFilterHoldStatus('released')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      filterHoldStatus === 'released'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Released ({stats.releasedCount})
                  </button>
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
                {['Pending', 'In Exam', 'On Hold', 'Released'].map((status) => (
                  <div key={status} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: getStatusColor(status as HoldExamStatus, status === 'On Hold') }}
                    ></div>
                    <span className="text-xs text-gray-600">{status}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-2 border-t border-gray-200">
                <h3 className="text-xs font-semibold text-gray-900 mb-2">Type Legend</h3>
                <div className="space-y-1.5">
                  {Object.keys(stats.typeCounts).map((type) => (
                    <div key={type} className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: getTypeColor(type as HoldExamType) }}
                      ></div>
                      <span className="text-xs text-gray-600">{type}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Selected Case Detail Panel - Left Side */}
            {selectedCase && (
              <div className="absolute top-4 left-4 z-10 w-96">
                <Card className="bg-white/95 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <FileCheck className="w-5 h-5 text-blue-600" />
                          <h3 className="text-lg font-bold text-gray-900">
                            {selectedCase.caseNumber}
                          </h3>
                        </div>
                        <p className="text-xs text-gray-600">{selectedCase.containerNumber}</p>
                      </div>
                      <button
                        onClick={() => setSelectedCaseId(null)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-3">
                      {/* Status and Type */}
                      <div className="flex items-center gap-2">
                        <span 
                          className="px-3 py-1 text-xs font-semibold rounded-full"
                          style={{ 
                            backgroundColor: `${getStatusColor(selectedCase.status, selectedCase.isOnHold)}20`,
                            color: getStatusColor(selectedCase.status, selectedCase.isOnHold)
                          }}
                        >
                          {selectedCase.status}
                        </span>
                        <span 
                          className="px-3 py-1 text-xs font-semibold rounded-full"
                          style={{ 
                            backgroundColor: `${getTypeColor(selectedCase.examType)}20`,
                            color: getTypeColor(selectedCase.examType)
                          }}
                        >
                          {selectedCase.examType}
                        </span>
                        {selectedCase.isOnHold && (
                          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700">
                            On Hold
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
                              {selectedCase.portName}
                            </p>
                            <p className="text-gray-500">
                              {selectedCase.portLocation}
                            </p>
                            {selectedCase.customsOffice && (
                              <p className="text-gray-500 mt-1">
                                Customs: {selectedCase.customsOffice}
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
                            <p className="font-medium text-gray-900">{selectedCase.containerNumber}</p>
                            {selectedCase.containerType && (
                              <p className="text-gray-500">{selectedCase.containerType}</p>
                            )}
                          </div>
                          <div>
                            <p className="text-gray-600">Shipment</p>
                            <p className="font-medium text-gray-900">{selectedCase.shipmentNumber || 'N/A'}</p>
                            {selectedCase.entryNumber && (
                              <p className="text-gray-500">Entry: {selectedCase.entryNumber}</p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Exam Info */}
                      {selectedCase.examDate && (
                        <div className="bg-yellow-50 p-3 rounded">
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3 text-gray-600" />
                                <span className="text-gray-600">Exam Date</span>
                              </div>
                              <span className="font-medium text-gray-900">
                                {formatDate(selectedCase.examDate)}
                              </span>
                            </div>
                            {selectedCase.examStartTime && (
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-gray-600" />
                                  <span className="text-gray-600">Start Time</span>
                                </div>
                                <span className="font-medium text-gray-900">
                                  {selectedCase.examStartTime}
                                </span>
                              </div>
                            )}
                            {selectedCase.examEndTime && (
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3 text-green-600" />
                                  <span className="text-gray-600">End Time</span>
                                </div>
                                <span className="font-medium text-gray-900">
                                  {selectedCase.examEndTime}
                                </span>
                              </div>
                            )}
                            {selectedCase.examDuration && (
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Duration</span>
                                <span className="font-medium text-gray-900">
                                  {selectedCase.examDuration} hours
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Hold Info */}
                      {selectedCase.isOnHold && (
                        <div className="bg-red-50 p-3 rounded">
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center gap-1 mb-1">
                              <AlertTriangle className="w-3 h-3 text-red-600" />
                              <span className="font-semibold text-red-700">On Hold</span>
                            </div>
                            {selectedCase.holdReason && (
                              <div>
                                <p className="text-gray-600">Reason</p>
                                <p className="font-medium text-red-900">{selectedCase.holdReason}</p>
                              </div>
                            )}
                            {selectedCase.holdDate && (
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Hold Date</span>
                                <span className="font-medium text-gray-900">
                                  {formatDate(selectedCase.holdDate)}
                                </span>
                              </div>
                            )}
                            {selectedCase.holdDuration && (
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Duration</span>
                                <span className="font-medium text-gray-900">
                                  {selectedCase.holdDuration} days
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Action Required */}
                      {selectedCase.actionRequired && (
                        <div className="bg-orange-50 p-3 rounded">
                          <p className="text-xs font-semibold text-orange-700 mb-1">Action Required</p>
                          <p className="text-xs text-orange-600">{selectedCase.actionRequired}</p>
                        </div>
                      )}

                      {/* Documents */}
                      {(selectedCase.documentsRequired?.length || selectedCase.documentsSubmitted?.length) && (
                        <div className="bg-purple-50 p-3 rounded">
                          <div className="space-y-2 text-xs">
                            {selectedCase.documentsRequired && selectedCase.documentsRequired.length > 0 && (
                              <div>
                                <p className="text-gray-600 mb-1">Documents Required</p>
                                <div className="space-y-1">
                                  {selectedCase.documentsRequired.map((doc, idx) => (
                                    <div key={idx} className="flex items-center gap-1">
                                      <FileText className="w-3 h-3 text-red-600" />
                                      <span className="text-red-700">{doc}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                            {selectedCase.documentsSubmitted && selectedCase.documentsSubmitted.length > 0 && (
                              <div>
                                <p className="text-gray-600 mb-1">Documents Submitted</p>
                                <div className="space-y-1">
                                  {selectedCase.documentsSubmitted.map((doc, idx) => (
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

                      {/* Cost Info */}
                      {selectedCase.totalCost && (
                        <div className="grid grid-cols-2 gap-2">
                          {selectedCase.examFee && (
                            <div className="bg-white p-2 rounded border border-gray-200">
                              <p className="text-xs text-gray-600">Exam Fee</p>
                              <p className="text-lg font-bold text-gray-900">${selectedCase.examFee.toLocaleString()}</p>
                            </div>
                          )}
                          {selectedCase.storageFee && (
                            <div className="bg-white p-2 rounded border border-gray-200">
                              <p className="text-xs text-gray-600">Storage</p>
                              <p className="text-lg font-bold text-gray-900">${selectedCase.storageFee.toLocaleString()}</p>
                            </div>
                          )}
                          {selectedCase.demurrageFee && (
                            <div className="bg-white p-2 rounded border border-gray-200">
                              <p className="text-xs text-gray-600">Demurrage</p>
                              <p className="text-lg font-bold text-gray-900">${selectedCase.demurrageFee.toLocaleString()}</p>
                            </div>
                          )}
                          <div className="bg-white p-2 rounded border border-gray-200 col-span-2">
                            <p className="text-xs text-gray-600">Total Cost</p>
                            <p className="text-2xl font-bold text-green-600">${selectedCase.totalCost.toLocaleString()}</p>
                            <p className="text-xs text-gray-500">{selectedCase.currency || 'USD'}</p>
                          </div>
                        </div>
                      )}

                      {/* Customs Broker */}
                      {selectedCase.customsBroker && (
                        <div className="bg-blue-50 p-2 rounded">
                          <p className="text-xs text-gray-600 mb-1">Customs Broker</p>
                          <p className="text-sm font-medium text-gray-900">{selectedCase.customsBroker}</p>
                          {selectedCase.customsBrokerContact && (
                            <p className="text-xs text-gray-500">{selectedCase.customsBrokerContact}</p>
                          )}
                        </div>
                      )}

                      {/* Resolution */}
                      {selectedCase.resolution && (
                        <div className="bg-green-50 p-3 rounded">
                          <p className="text-xs font-semibold text-green-700 mb-1">Resolution</p>
                          <p className="text-xs text-green-600">{selectedCase.resolution}</p>
                          {selectedCase.resolutionDate && (
                            <p className="text-xs text-gray-500 mt-1">
                              Resolved: {formatDate(selectedCase.resolutionDate)}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Notes */}
                      {selectedCase.notes && selectedCase.notes.length > 0 && (
                        <div className="pt-3 border-t border-gray-200">
                          <p className="text-xs font-semibold text-gray-700 mb-2">Notes</p>
                          <div className="space-y-1">
                            {selectedCase.notes.map((note, idx) => (
                              <p key={idx} className="text-xs text-gray-600">{note}</p>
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
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <div className="h-full flex flex-col bg-gray-50 overflow-hidden">
            {/* Header with Summary */}
            <div className="flex-shrink-0 bg-white border-b border-gray-200 p-4">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900">Hold or Exam</h2>
                <p className="text-sm text-gray-600 mt-1">
                  海关查验和扣留管理
                </p>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Total Cases</p>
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
                        <p className="text-xs font-medium text-gray-600">On Hold</p>
                        <p className="text-2xl font-bold text-red-600 mt-1">
                          {stats.onHoldCount}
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
                        <p className="text-xs font-medium text-gray-600">Total Cost</p>
                        <p className="text-2xl font-bold text-yellow-600 mt-1">
                          ${(stats.totalCost / 1000).toFixed(1)}K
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
                    placeholder="Search by Case Number, Container, Shipment, Entry..."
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
                  onClick={() => setFilterType('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    filterType === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Types ({stats.total})
                </button>
                {Object.entries(stats.typeCounts).map(([type, count]) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type as HoldExamType)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      filterType === type
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {type.split(' ')[0]} ({count})
                  </button>
                ))}
                <div className="border-l border-gray-300 h-6 mx-2"></div>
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
                    onClick={() => setFilterStatus(status as HoldExamStatus)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      filterStatus === status
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {status} ({count})
                  </button>
                ))}
                <div className="border-l border-gray-300 h-6 mx-2"></div>
                <button
                  onClick={() => setFilterHoldStatus('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    filterHoldStatus === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Hold Status
                </button>
                <button
                  onClick={() => setFilterHoldStatus('on-hold')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    filterHoldStatus === 'on-hold'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  On Hold ({stats.onHoldCount})
                </button>
                <button
                  onClick={() => setFilterHoldStatus('released')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    filterHoldStatus === 'released'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Released ({stats.releasedCount})
                </button>
              </div>
            </div>

            {/* Cases List */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-1 gap-4">
                {filteredCases.map((case_) => {
                  const statusColors = getStatusColorClasses(case_.status, case_.isOnHold)
                  const typeColor = getTypeColor(case_.examType)
                  const isSelected = case_.id === selectedCaseId

                  return (
                    <Card 
                      key={case_.id} 
                      className={`hover:shadow-lg transition-shadow cursor-pointer ${
                        isSelected ? 'ring-2 ring-blue-500' : ''
                      }`}
                      onClick={() => setSelectedCaseId(case_.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <FileCheck className="w-5 h-5 text-blue-600" />
                              <h3 className="text-lg font-bold text-gray-900">
                                {case_.caseNumber}
                              </h3>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span 
                                className="px-3 py-1 text-xs font-semibold rounded-full"
                                style={{ 
                                  backgroundColor: `${getStatusColor(case_.status, case_.isOnHold)}20`,
                                  color: getStatusColor(case_.status, case_.isOnHold)
                                }}
                              >
                                {case_.status}
                              </span>
                              <span 
                                className="px-3 py-1 text-xs font-semibold rounded-full"
                                style={{ 
                                  backgroundColor: `${typeColor}20`,
                                  color: typeColor
                                }}
                              >
                                {case_.examType}
                              </span>
                              {case_.isOnHold && (
                                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700">
                                  On Hold
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            {case_.totalCost && (
                              <>
                                <p className="text-xs text-gray-600">Cost</p>
                                <p className="text-lg font-bold text-green-600">
                                  ${case_.totalCost.toLocaleString()}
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
                              <p className="text-sm font-semibold text-blue-900">{case_.containerNumber}</p>
                              {case_.containerType && (
                                <p className="text-xs text-gray-500">{case_.containerType}</p>
                              )}
                            </div>
                            <div>
                              <p className="text-xs text-gray-600">Port</p>
                              <p className="text-sm font-semibold text-gray-900">{case_.portName}</p>
                              <p className="text-xs text-gray-500">{case_.portLocation}</p>
                            </div>
                          </div>
                        </div>

                        {/* Shipment and Entry Info */}
                        {(case_.shipmentNumber || case_.entryNumber) && (
                          <div className="bg-gray-50 p-3 rounded mb-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {case_.shipmentNumber && (
                                <div>
                                  <p className="text-xs text-gray-600">Shipment</p>
                                  <p className="text-sm font-medium text-gray-900">{case_.shipmentNumber}</p>
                                </div>
                              )}
                              {case_.entryNumber && (
                                <div>
                                  <p className="text-xs text-gray-600">Entry Number</p>
                                  <p className="text-sm font-medium text-gray-900">{case_.entryNumber}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Exam Info */}
                        {case_.examDate && (
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                            <div className="bg-gray-50 p-3 rounded">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-gray-600" />
                                <div>
                                  <p className="text-xs text-gray-600">Exam Date</p>
                                  <p className="text-sm font-medium text-gray-900">
                                    {formatDate(case_.examDate)}
                                  </p>
                                </div>
                              </div>
                            </div>
                            {case_.examStartTime && (
                              <div className="bg-gray-50 p-3 rounded">
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-gray-600" />
                                  <div>
                                    <p className="text-xs text-gray-600">Start Time</p>
                                    <p className="text-sm font-medium text-gray-900">
                                      {case_.examStartTime}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            )}
                            {case_.examDuration && (
                              <div className="bg-gray-50 p-3 rounded">
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-gray-600" />
                                  <div>
                                    <p className="text-xs text-gray-600">Duration</p>
                                    <p className="text-sm font-medium text-gray-900">
                                      {case_.examDuration} hours
                                    </p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Hold Info */}
                        {case_.isOnHold && (
                          <div className="bg-red-50 p-3 rounded mb-3">
                            <div className="flex items-start gap-2">
                              <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                              <div className="flex-1">
                                <p className="text-xs font-semibold text-red-700 mb-1">On Hold</p>
                                {case_.holdReason && (
                                  <p className="text-sm font-medium text-red-900">{case_.holdReason}</p>
                                )}
                                {case_.holdDate && (
                                  <p className="text-xs text-gray-600 mt-1">
                                    Since: {formatDate(case_.holdDate)}
                                  </p>
                                )}
                                {case_.holdDuration && (
                                  <p className="text-xs text-gray-600">
                                    Duration: {case_.holdDuration} days
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Action Required */}
                        {case_.actionRequired && (
                          <div className="bg-orange-50 p-3 rounded mb-3">
                            <p className="text-xs font-semibold text-orange-700 mb-1">Action Required</p>
                            <p className="text-xs text-orange-600">{case_.actionRequired}</p>
                          </div>
                        )}

                        {/* Documents */}
                        {(case_.documentsRequired?.length || case_.documentsSubmitted?.length) && (
                          <div className="bg-purple-50 p-3 rounded mb-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {case_.documentsRequired && case_.documentsRequired.length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-gray-700 mb-2">Required</p>
                                  <div className="space-y-1">
                                    {case_.documentsRequired.map((doc, idx) => (
                                      <div key={idx} className="flex items-center gap-1 text-xs">
                                        <FileText className="w-3 h-3 text-red-600" />
                                        <span className="text-red-700">{doc}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                              {case_.documentsSubmitted && case_.documentsSubmitted.length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-gray-700 mb-2">Submitted</p>
                                  <div className="space-y-1">
                                    {case_.documentsSubmitted.map((doc, idx) => (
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

                        {/* Cost Info */}
                        {case_.totalCost && (
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                            {case_.examFee && (
                              <div className="bg-white p-2 rounded border border-gray-200 text-center">
                                <p className="text-xs text-gray-600">Exam Fee</p>
                                <p className="text-sm font-bold text-gray-900">${case_.examFee.toLocaleString()}</p>
                              </div>
                            )}
                            {case_.storageFee && (
                              <div className="bg-white p-2 rounded border border-gray-200 text-center">
                                <p className="text-xs text-gray-600">Storage</p>
                                <p className="text-sm font-bold text-gray-900">${case_.storageFee.toLocaleString()}</p>
                              </div>
                            )}
                            {case_.demurrageFee && (
                              <div className="bg-white p-2 rounded border border-gray-200 text-center">
                                <p className="text-xs text-gray-600">Demurrage</p>
                                <p className="text-sm font-bold text-gray-900">${case_.demurrageFee.toLocaleString()}</p>
                              </div>
                            )}
                            <div className="bg-white p-2 rounded border border-gray-200 text-center">
                              <p className="text-xs text-gray-600">Total</p>
                              <p className="text-lg font-bold text-green-600">${case_.totalCost.toLocaleString()}</p>
                            </div>
                          </div>
                        )}

                        {/* Customs Broker */}
                        {case_.customsBroker && (
                          <div className="bg-blue-50 p-3 rounded mb-3">
                            <p className="text-xs text-gray-600 mb-1">Customs Broker</p>
                            <p className="text-sm font-medium text-gray-900">{case_.customsBroker}</p>
                            {case_.customsBrokerContact && (
                              <p className="text-xs text-gray-500">{case_.customsBrokerContact}</p>
                            )}
                          </div>
                        )}

                        {/* Resolution */}
                        {case_.resolution && (
                          <div className="bg-green-50 p-3 rounded mb-3">
                            <p className="text-xs font-semibold text-green-700 mb-1">Resolution</p>
                            <p className="text-xs text-green-600">{case_.resolution}</p>
                            {case_.resolutionDate && (
                              <p className="text-xs text-gray-500 mt-1">
                                Resolved: {formatDate(case_.resolutionDate)}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Notes */}
                        {case_.notes && case_.notes.length > 0 && (
                          <div className="pt-3 border-t border-gray-200">
                            <p className="text-xs font-semibold text-gray-700 mb-2">Notes</p>
                            <div className="space-y-1">
                              {case_.notes.map((note, idx) => (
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

              {filteredCases.length === 0 && (
                <Card>
                  <CardContent className="p-12 text-center">
                    <FileCheck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No cases found for the selected filters.</p>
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


