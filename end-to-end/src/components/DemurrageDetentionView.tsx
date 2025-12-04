import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { Package, MapPin, Search, X, TrendingUp, Clock, Ship, AlertCircle, DollarSign, Calendar, CheckCircle2, FileText } from 'lucide-react'
import { mockDemurrageDetentionCharges } from '@/data/mockDemurrageDetention'
import { StatusBadge } from '@/components/StatusBadge'
import { formatDate } from '@/lib/utils'
import type { DemurrageDetentionCharge, ChargeType, ChargeStatus } from '@/types/demurrageDetention'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

export function DemurrageDetentionView() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list'] // Demurrage & Detention 支持 map, list
  
  const [filterType, setFilterType] = useState<ChargeType | 'all'>('all')
  const [filterStatus, setFilterStatus] = useState<ChargeStatus | 'all'>('all')
  const [filterPort, setFilterPort] = useState<string>('all')
  const [selectedChargeId, setSelectedChargeId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')

  // 过滤后的费用记录
  const filteredCharges = useMemo(() => {
    let result = mockDemurrageDetentionCharges

    // 类型过滤
    if (filterType !== 'all') {
      result = result.filter(charge => charge.chargeType === filterType)
    }

    // 状态过滤
    if (filterStatus !== 'all') {
      result = result.filter(charge => charge.status === filterStatus)
    }

    // 港口过滤
    if (filterPort !== 'all') {
      result = result.filter(charge => charge.portId === filterPort)
    }

    // 搜索过滤
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(charge => 
        charge.chargeNumber.toLowerCase().includes(query) ||
        charge.containerNumber.toLowerCase().includes(query) ||
        charge.shipmentNumber?.toLowerCase().includes(query) ||
        charge.poNumber?.toLowerCase().includes(query) ||
        charge.portName.toLowerCase().includes(query)
      )
    }

    return result
  }, [filterType, filterStatus, filterPort, searchQuery])

  // 统计数据
  const stats = useMemo(() => {
    const typeCounts = mockDemurrageDetentionCharges.reduce((acc, charge) => {
      acc[charge.chargeType] = (acc[charge.chargeType] || 0) + 1
      return acc
    }, {} as Record<ChargeType, number>)

    const statusCounts = mockDemurrageDetentionCharges.reduce((acc, charge) => {
      acc[charge.status] = (acc[charge.status] || 0) + 1
      return acc
    }, {} as Record<ChargeStatus, number>)

    const portCounts = mockDemurrageDetentionCharges.reduce((acc, charge) => {
      acc[charge.portId] = (acc[charge.portId] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const totalAmount = mockDemurrageDetentionCharges.reduce((sum, charge) => sum + charge.totalAmount, 0)
    const paidAmount = mockDemurrageDetentionCharges
      .filter(charge => charge.status === 'Paid')
      .reduce((sum, charge) => sum + (charge.paidAmount || charge.totalAmount), 0)
    const activeAmount = mockDemurrageDetentionCharges
      .filter(charge => charge.status === 'Active' || charge.status === 'Pending')
      .reduce((sum, charge) => sum + charge.totalAmount, 0)

    return {
      total: mockDemurrageDetentionCharges.length,
      typeCounts,
      statusCounts,
      portCounts,
      totalAmount,
      paidAmount,
      activeAmount,
    }
  }, [])

  // 获取状态颜色
  const getStatusColor = (status: ChargeStatus): string => {
    const colors: Record<ChargeStatus, string> = {
      'Pending': '#9ca3af',
      'Active': '#eab308',
      'Paid': '#22c55e',
      'Waived': '#8b5cf6',
      'Disputed': '#ef4444',
    }
    return colors[status] || '#6b7280'
  }

  const getStatusColorClasses = (status: ChargeStatus): { bg: string; text: string } => {
    const colors: Record<ChargeStatus, { bg: string; text: string }> = {
      'Pending': { bg: 'bg-gray-100', text: 'text-gray-700' },
      'Active': { bg: 'bg-yellow-100', text: 'text-yellow-700' },
      'Paid': { bg: 'bg-green-100', text: 'text-green-700' },
      'Waived': { bg: 'bg-purple-100', text: 'text-purple-700' },
      'Disputed': { bg: 'bg-red-100', text: 'text-red-700' },
    }
    return colors[status] || { bg: 'bg-gray-100', text: 'text-gray-700' }
  }

  const getTypeColor = (type: ChargeType): string => {
    return type === 'Demurrage' ? '#3b82f6' : '#f97316'
  }

  const selectedCharge = filteredCharges.find(c => c.id === selectedChargeId)
  const ports = useMemo(() => {
    const unique = new Set(mockDemurrageDetentionCharges.map(c => c.portId))
    return Array.from(unique).map(id => {
      const charge = mockDemurrageDetentionCharges.find(c => c.portId === id)
      return { id, name: charge?.portName || id }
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
                    placeholder="Search by Charge Number, Container, Shipment, PO..."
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
                    Found {filteredCharges.length} charge{filteredCharges.length !== 1 ? 's' : ''}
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
                {filteredCharges.map((charge) => {
                  if (!charge.portCoordinates) return null
                  
                  const color = getStatusColor(charge.status)
                  const typeColor = getTypeColor(charge.chargeType)
                  const isSelected = charge.id === selectedChargeId
                  
                  return (
                    <Marker
                      key={charge.id}
                      coordinates={charge.portCoordinates}
                      onClick={() => setSelectedChargeId(charge.id)}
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
                        {/* Ship icon - simple SVG path */}
                        <g transform="translate(-6, -6)">
                          <path
                            d="M 0 8 L 6 4 L 12 8 L 10 10 L 2 10 Z"
                            fill="#fff"
                            stroke="none"
                          />
                          <rect x="4" y="6" width="4" height="2" fill="#fff" />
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
                      </g>
                    </Marker>
                  )
                })}
              </ZoomableGroup>
            </ComposableMap>

            {/* Statistics Overlay - Top Right */}
            <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 w-80">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Demurrage & Detention Summary</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-blue-600" />
                    <span className="text-xs text-gray-600">Total Charges</span>
                  </div>
                  <span className="text-sm font-bold text-blue-600">
                    {stats.total}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-gray-600">Total Amount</span>
                  </div>
                  <span className="text-sm font-bold text-green-600">
                    ${stats.totalAmount.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-600" />
                    <span className="text-xs text-gray-600">Paid</span>
                  </div>
                  <span className="text-sm font-bold text-purple-600">
                    ${stats.paidAmount.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    <span className="text-xs text-gray-600">Active/Pending</span>
                  </div>
                  <span className="text-sm font-bold text-yellow-600">
                    ${stats.activeAmount.toLocaleString()}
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
                      onClick={() => setFilterType(type as ChargeType)}
                      className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                        filterType === type
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {type} ({count})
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
                      onClick={() => setFilterStatus(status as ChargeStatus)}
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
                {['Pending', 'Active', 'Paid', 'Disputed'].map((status) => (
                  <div key={status} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: getStatusColor(status as ChargeStatus) }}
                    ></div>
                    <span className="text-xs text-gray-600">{status}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-2 border-t border-gray-200">
                <h3 className="text-xs font-semibold text-gray-900 mb-2">Type Legend</h3>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-xs text-gray-600">Demurrage</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                    <span className="text-xs text-gray-600">Detention</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Selected Charge Detail Panel - Left Side */}
            {selectedCharge && (
              <div className="absolute top-4 left-4 z-10 w-96">
                <Card className="bg-white/95 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <DollarSign className="w-5 h-5 text-blue-600" />
                          <h3 className="text-lg font-bold text-gray-900">
                            {selectedCharge.chargeNumber}
                          </h3>
                        </div>
                        <p className="text-xs text-gray-600">{selectedCharge.containerNumber}</p>
                      </div>
                      <button
                        onClick={() => setSelectedChargeId(null)}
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
                            backgroundColor: `${getStatusColor(selectedCharge.status)}20`,
                            color: getStatusColor(selectedCharge.status)
                          }}
                        >
                          {selectedCharge.status}
                        </span>
                        <span 
                          className="px-3 py-1 text-xs font-semibold rounded-full"
                          style={{ 
                            backgroundColor: `${getTypeColor(selectedCharge.chargeType)}20`,
                            color: getTypeColor(selectedCharge.chargeType)
                          }}
                        >
                          {selectedCharge.chargeType}
                        </span>
                      </div>

                      {/* Port Info */}
                      <div className="bg-blue-50 p-3 rounded">
                        <div className="flex items-start gap-2 text-xs">
                          <Ship className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-gray-600">Port</p>
                            <p className="font-medium text-gray-900">
                              {selectedCharge.portName}
                            </p>
                            {selectedCharge.terminalName && (
                              <p className="text-gray-500">
                                {selectedCharge.terminalName}
                              </p>
                            )}
                            <p className="text-gray-500">
                              {selectedCharge.portLocation}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Container Info */}
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <p className="text-gray-600">Container</p>
                            <p className="font-medium text-gray-900">{selectedCharge.containerNumber}</p>
                            <p className="text-gray-500">{selectedCharge.containerType}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Shipment</p>
                            <p className="font-medium text-gray-900">{selectedCharge.shipmentNumber || 'N/A'}</p>
                            {selectedCharge.poNumber && (
                              <p className="text-gray-500">PO: {selectedCharge.poNumber}</p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Time Info */}
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-gray-600" />
                              <span className="text-gray-600">Free Time End</span>
                            </div>
                            <span className="font-medium text-gray-900">
                              {formatDate(selectedCharge.freeTimeEndDate)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-gray-600" />
                              <span className="text-gray-600">Start Date</span>
                            </div>
                            <span className="font-medium text-gray-900">
                              {formatDate(selectedCharge.startDate)}
                            </span>
                          </div>
                          {selectedCharge.endDate && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-green-600" />
                                <span className="text-gray-600">End Date</span>
                              </div>
                              <span className="font-medium text-gray-900">
                                {formatDate(selectedCharge.endDate)}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Charge Details */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white p-2 rounded border border-gray-200">
                          <p className="text-xs text-gray-600">Days Charged</p>
                          <p className="text-lg font-bold text-gray-900">{selectedCharge.daysCharged}</p>
                        </div>
                        <div className="bg-white p-2 rounded border border-gray-200">
                          <p className="text-xs text-gray-600">Daily Rate</p>
                          <p className="text-lg font-bold text-gray-900">${selectedCharge.dailyRate}</p>
                        </div>
                        <div className="bg-white p-2 rounded border border-gray-200 col-span-2">
                          <p className="text-xs text-gray-600">Total Amount</p>
                          <p className="text-2xl font-bold text-blue-600">${selectedCharge.totalAmount.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">{selectedCharge.currency}</p>
                        </div>
                      </div>

                      {/* Payment Info */}
                      {selectedCharge.invoiceNumber && (
                        <div className="bg-green-50 p-3 rounded">
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <FileText className="w-3 h-3 text-green-600" />
                                <span className="text-gray-600">Invoice</span>
                              </div>
                              <span className="font-medium text-gray-900">{selectedCharge.invoiceNumber}</span>
                            </div>
                            {selectedCharge.dueDate && (
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Due Date</span>
                                <span className="font-medium text-gray-900">
                                  {formatDate(selectedCharge.dueDate)}
                                </span>
                              </div>
                            )}
                            {selectedCharge.paidDate && (
                              <div className="flex items-center justify-between">
                                <span className="text-gray-600">Paid Date</span>
                                <span className="font-medium text-green-600">
                                  {formatDate(selectedCharge.paidDate)}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Responsible Party */}
                      {selectedCharge.responsibleParty && (
                        <div className="bg-purple-50 p-2 rounded">
                          <p className="text-xs text-gray-600 mb-1">Responsible Party</p>
                          <p className="text-sm font-medium text-gray-900">
                            {selectedCharge.responsibleParty}
                          </p>
                          {selectedCharge.responsiblePartyName && (
                            <p className="text-xs text-gray-500">
                              {selectedCharge.responsiblePartyName}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Notes */}
                      {selectedCharge.notes && selectedCharge.notes.length > 0 && (
                        <div className="pt-3 border-t border-gray-200">
                          <p className="text-xs font-semibold text-gray-700 mb-2">Notes</p>
                          <div className="space-y-1">
                            {selectedCharge.notes.map((note, idx) => (
                              <p key={idx} className="text-xs text-gray-600">{note}</p>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Dispute/Waiver Reason */}
                      {selectedCharge.disputeReason && (
                        <div className="bg-red-50 p-2 rounded">
                          <p className="text-xs font-semibold text-red-700 mb-1">Dispute Reason</p>
                          <p className="text-xs text-red-600">{selectedCharge.disputeReason}</p>
                        </div>
                      )}
                      {selectedCharge.waiverReason && (
                        <div className="bg-purple-50 p-2 rounded">
                          <p className="text-xs font-semibold text-purple-700 mb-1">Waiver Reason</p>
                          <p className="text-xs text-purple-600">{selectedCharge.waiverReason}</p>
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
                <h2 className="text-xl font-bold text-gray-900">Demurrage & Detention</h2>
                <p className="text-sm text-gray-600 mt-1">
                  滞箱费和滞港费管理
                </p>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Total Charges</p>
                        <p className="text-2xl font-bold text-blue-600 mt-1">
                          {stats.total}
                        </p>
                      </div>
                      <DollarSign className="w-8 h-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Total Amount</p>
                        <p className="text-2xl font-bold text-green-600 mt-1">
                          ${(stats.totalAmount / 1000).toFixed(1)}K
                        </p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Paid</p>
                        <p className="text-2xl font-bold text-purple-600 mt-1">
                          ${(stats.paidAmount / 1000).toFixed(1)}K
                        </p>
                      </div>
                      <CheckCircle2 className="w-8 h-8 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Active/Pending</p>
                        <p className="text-2xl font-bold text-yellow-600 mt-1">
                          ${(stats.activeAmount / 1000).toFixed(1)}K
                        </p>
                      </div>
                      <AlertCircle className="w-8 h-8 text-yellow-600" />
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
                    placeholder="Search by Charge Number, Container, Shipment, PO..."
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
                    onClick={() => setFilterType(type as ChargeType)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      filterType === type
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {type} ({count})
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
                    onClick={() => setFilterStatus(status as ChargeStatus)}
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

            {/* Charges List */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-1 gap-4">
                {filteredCharges.map((charge) => {
                  const statusColors = getStatusColorClasses(charge.status)
                  const typeColor = getTypeColor(charge.chargeType)
                  const isSelected = charge.id === selectedChargeId

                  return (
                    <Card 
                      key={charge.id} 
                      className={`hover:shadow-lg transition-shadow cursor-pointer ${
                        isSelected ? 'ring-2 ring-blue-500' : ''
                      }`}
                      onClick={() => setSelectedChargeId(charge.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <DollarSign className="w-5 h-5 text-blue-600" />
                              <h3 className="text-lg font-bold text-gray-900">
                                {charge.chargeNumber}
                              </h3>
                            </div>
                            <div className="flex items-center gap-2">
                              <span 
                                className="px-3 py-1 text-xs font-semibold rounded-full"
                                style={{ 
                                  backgroundColor: `${getStatusColor(charge.status)}20`,
                                  color: getStatusColor(charge.status)
                                }}
                              >
                                {charge.status}
                              </span>
                              <span 
                                className="px-3 py-1 text-xs font-semibold rounded-full"
                                style={{ 
                                  backgroundColor: `${typeColor}20`,
                                  color: typeColor
                                }}
                              >
                                {charge.chargeType}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-600">Amount</p>
                            <p className="text-lg font-bold text-green-600">
                              ${charge.totalAmount.toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent>
                        {/* Container and Port Info */}
                        <div className="bg-blue-50 p-3 rounded mb-3">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <p className="text-xs text-gray-600">Container</p>
                              <p className="text-sm font-semibold text-blue-900">{charge.containerNumber}</p>
                              <p className="text-xs text-gray-500">{charge.containerType}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-600">Port</p>
                              <p className="text-sm font-semibold text-gray-900">{charge.portName}</p>
                              {charge.terminalName && (
                                <p className="text-xs text-gray-500">{charge.terminalName}</p>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Shipment and PO Info */}
                        {(charge.shipmentNumber || charge.poNumber) && (
                          <div className="bg-gray-50 p-3 rounded mb-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {charge.shipmentNumber && (
                                <div>
                                  <p className="text-xs text-gray-600">Shipment</p>
                                  <p className="text-sm font-medium text-gray-900">{charge.shipmentNumber}</p>
                                </div>
                              )}
                              {charge.poNumber && (
                                <div>
                                  <p className="text-xs text-gray-600">PO Number</p>
                                  <p className="text-sm font-medium text-gray-900">{charge.poNumber}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Time Info */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                          <div className="bg-gray-50 p-3 rounded">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-gray-600" />
                              <div>
                                <p className="text-xs text-gray-600">Free Time End</p>
                                <p className="text-sm font-medium text-gray-900">
                                  {formatDate(charge.freeTimeEndDate)}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="bg-gray-50 p-3 rounded">
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-gray-600" />
                              <div>
                                <p className="text-xs text-gray-600">Start Date</p>
                                <p className="text-sm font-medium text-gray-900">
                                  {formatDate(charge.startDate)}
                                </p>
                              </div>
                            </div>
                          </div>
                          {charge.endDate && (
                            <div className="bg-gray-50 p-3 rounded">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                <div>
                                  <p className="text-xs text-gray-600">End Date</p>
                                  <p className="text-sm font-medium text-gray-900">
                                    {formatDate(charge.endDate)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Charge Details */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                          <div className="bg-white p-2 rounded border border-gray-200 text-center">
                            <p className="text-xs text-gray-600">Days</p>
                            <p className="text-lg font-bold text-gray-900">{charge.daysCharged}</p>
                          </div>
                          <div className="bg-white p-2 rounded border border-gray-200 text-center">
                            <p className="text-xs text-gray-600">Daily Rate</p>
                            <p className="text-sm font-bold text-gray-900">${charge.dailyRate}</p>
                          </div>
                          <div className="bg-white p-2 rounded border border-gray-200 text-center">
                            <p className="text-xs text-gray-600">Free Days</p>
                            <p className="text-sm font-bold text-gray-900">{charge.freeDays}</p>
                          </div>
                          <div className="bg-white p-2 rounded border border-gray-200 text-center">
                            <p className="text-xs text-gray-600">Total</p>
                            <p className="text-lg font-bold text-green-600">${charge.totalAmount.toLocaleString()}</p>
                          </div>
                        </div>

                        {/* Payment Info */}
                        {charge.invoiceNumber && (
                          <div className="bg-green-50 p-3 rounded mb-3">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                              <div>
                                <p className="text-xs text-gray-600">Invoice</p>
                                <p className="text-sm font-medium text-gray-900">{charge.invoiceNumber}</p>
                              </div>
                              {charge.dueDate && (
                                <div>
                                  <p className="text-xs text-gray-600">Due Date</p>
                                  <p className="text-sm font-medium text-gray-900">
                                    {formatDate(charge.dueDate)}
                                  </p>
                                </div>
                              )}
                              {charge.paidDate && (
                                <div>
                                  <p className="text-xs text-gray-600">Paid Date</p>
                                  <p className="text-sm font-medium text-green-600">
                                    {formatDate(charge.paidDate)}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Responsible Party */}
                        {charge.responsibleParty && (
                          <div className="bg-purple-50 p-3 rounded mb-3">
                            <p className="text-xs text-gray-600 mb-1">Responsible Party</p>
                            <p className="text-sm font-medium text-gray-900">
                              {charge.responsibleParty}
                            </p>
                            {charge.responsiblePartyName && (
                              <p className="text-xs text-gray-500">
                                {charge.responsiblePartyName}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Notes */}
                        {charge.notes && charge.notes.length > 0 && (
                          <div className="pt-3 border-t border-gray-200">
                            <p className="text-xs font-semibold text-gray-700 mb-2">Notes</p>
                            <div className="space-y-1">
                              {charge.notes.map((note, idx) => (
                                <p key={idx} className="text-xs text-gray-600">{note}</p>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Dispute/Waiver Reason */}
                        {charge.disputeReason && (
                          <div className="mt-3 bg-red-50 p-3 rounded">
                            <p className="text-xs font-semibold text-red-700 mb-1">Dispute Reason</p>
                            <p className="text-xs text-red-600">{charge.disputeReason}</p>
                          </div>
                        )}
                        {charge.waiverReason && (
                          <div className="mt-3 bg-purple-50 p-3 rounded">
                            <p className="text-xs font-semibold text-purple-700 mb-1">Waiver Reason</p>
                            <p className="text-xs text-purple-600">{charge.waiverReason}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {filteredCharges.length === 0 && (
                <Card>
                  <CardContent className="p-12 text-center">
                    <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No charges found for the selected filters.</p>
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

