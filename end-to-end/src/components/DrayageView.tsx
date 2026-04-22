import React, { useState, useMemo, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { ComposableMap, Geographies, Geography, Marker, Line, ZoomableGroup } from 'react-simple-maps'
import { Truck, MapPin, Search, X, TrendingUp, Clock, Package, AlertCircle, DollarSign, Calendar, CheckCircle2, FileText, User, Building2, Navigation, ChevronDown } from 'lucide-react'
import { mockDrayageTasks } from '@/data/mockDrayage'
import { formatDate } from '@/lib/utils'
import type { DrayageTask, DrayageTaskType, DrayageTaskStatus } from '@/types/drayage'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

// Search type options: All, Load #, Container No, Shipment #
type SearchType = 'all' | 'loadNo' | 'containerNo' | 'shipmentNo'

// New Type options as specified
type DrayageFilterType = 'all' | 'Import' | 'Export' | 'Road' | 'Bill Only'

// New Load Status options as specified
const LOAD_STATUS_OPTIONS = [
  'Pending',
  'Available',
  'Departed',
  'Dispatched',
  'Enroute to Chassis Pick',
  'Arrived at Chassis Pick',
  'Enroute to Pick Container',
  'Arrived at Pick Container',
  'Enroute to Deliver Load',
  'Arrived at Deliver Load',
  'Enroute to Drop Container',
  'Dropped - Empty',
  'Dropped - Loaded',
  'Enroute to Hook Container',
  'Arrived Hook Container',
  'Enroute to Return Empty',
  'Arrived at Return Empty',
  'Enroute to Return Chassis',
  'Arrived to Return Chassis',
  'Completed',
  'Approved',
  'Unapproved',
  'Billing',
  'Rebilling',
  'Partial Paid',
  'Full Paid',
] as const

type LoadStatus = typeof LOAD_STATUS_OPTIONS[number] | 'all'

// Company options based on screenshot
const COMPANY_OPTIONS = [
  { id: 'acl', name: 'ACL' },
  { id: 'anl', name: 'ANL' },
  { id: 'apl', name: 'APL' },
  { id: 'arkas', name: 'Arkas Container Transport S.A' },
  { id: 'bal', name: 'BAL' },
  { id: 'bermuda', name: 'BERMUDA' },
  { id: 'cma-cgm', name: 'CMA-CGM' },
  { id: 'cofc', name: 'COFC' },
  { id: 'cosco', name: 'COSCO' },
  { id: 'evergreen', name: 'Evergreen' },
  { id: 'hapag', name: 'Hapag-Lloyd' },
  { id: 'maersk', name: 'Maersk' },
  { id: 'msc', name: 'MSC' },
  { id: 'oocl', name: 'OOCL' },
  { id: 'yang-ming', name: 'Yang Ming' },
]

// Search type labels and placeholders
const searchTypeLabels: Record<SearchType, string> = {
  all: 'All',
  loadNo: 'Load #',
  containerNo: 'Container No',
  shipmentNo: 'Shipment #',
}

const searchPlaceholders: Record<SearchType, string> = {
  all: 'Search by any type...',
  loadNo: 'Search by Load #...',
  containerNo: 'Search by Container No...',
  shipmentNo: 'Search by Shipment #...',
}

export function DrayageView() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list']
  
  const [filterType, setFilterType] = useState<DrayageFilterType>('all')
  const [filterStatus, setFilterStatus] = useState<LoadStatus>('all')
  const [filterCompany, setFilterCompany] = useState<string>('all')
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [searchType, setSearchType] = useState<SearchType>('all')
  const [showSearchDropdown, setShowSearchDropdown] = useState(false)
  const [showTypeDropdown, setShowTypeDropdown] = useState(false)
  const [showStatusDropdown, setShowStatusDropdown] = useState(false)
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false)
  
  const searchDropdownRef = useRef<HTMLDivElement>(null)
  const typeDropdownRef = useRef<HTMLDivElement>(null)
  const statusDropdownRef = useRef<HTMLDivElement>(null)
  const companyDropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchDropdownRef.current && !searchDropdownRef.current.contains(e.target as Node)) {
        setShowSearchDropdown(false)
      }
      if (typeDropdownRef.current && !typeDropdownRef.current.contains(e.target as Node)) {
        setShowTypeDropdown(false)
      }
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(e.target as Node)) {
        setShowStatusDropdown(false)
      }
      if (companyDropdownRef.current && !companyDropdownRef.current.contains(e.target as Node)) {
        setShowCompanyDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Type filter options
  const typeOptions: DrayageFilterType[] = ['all', 'Import', 'Export', 'Road', 'Bill Only']

  // 过滤后的任务列表
  const filteredTasks = useMemo(() => {
    let result = mockDrayageTasks

    // 类型过滤 - map new types to existing task types for demo
    if (filterType !== 'all') {
      // For demo purposes, map the new types to existing data
      // In real implementation, this would filter by actual type field
      result = result.filter(task => {
        if (filterType === 'Import') return task.taskType === 'Pickup'
        if (filterType === 'Export') return task.taskType === 'Return'
        if (filterType === 'Road') return task.taskType === 'Transfer'
        return true // Bill Only - show all for demo
      })
    }

    // 状态过滤 - map new statuses to existing for demo
    if (filterStatus !== 'all') {
      result = result.filter(task => {
        // Map new status options to existing statuses for demo
        const statusMap: Record<string, string[]> = {
          'Pending': ['Pending'],
          'Available': ['Assigned'],
          'Departed': ['In Transit'],
          'Dispatched': ['Accepted'],
          'Completed': ['Completed'],
          'Approved': ['Delivered'],
        }
        const mappedStatuses = statusMap[filterStatus] || [filterStatus]
        return mappedStatuses.includes(task.status)
      })
    }

    // 拖车公司过滤
    if (filterCompany !== 'all') {
      result = result.filter(task => task.drayageCompanyId === filterCompany)
    }

    // 搜索过滤 (based on search type)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      switch (searchType) {
        case 'loadNo':
          result = result.filter(task => task.taskNumber.toLowerCase().includes(query))
          break
        case 'containerNo':
          result = result.filter(task => task.containerNumber.toLowerCase().includes(query))
          break
        case 'shipmentNo':
          result = result.filter(task => task.shipmentNumber?.toLowerCase().includes(query))
          break
        case 'all':
        default:
          result = result.filter(task => 
            task.taskNumber.toLowerCase().includes(query) ||
            task.containerNumber.toLowerCase().includes(query) ||
            task.shipmentNumber?.toLowerCase().includes(query) ||
            task.poNumber?.toLowerCase().includes(query) ||
            task.driverName?.toLowerCase().includes(query) ||
            task.truckNumber?.toLowerCase().includes(query) ||
            task.originPortName.toLowerCase().includes(query) ||
            task.destinationWarehouseName?.toLowerCase().includes(query)
          )
      }
    }

    return result
  }, [filterType, filterStatus, filterCompany, searchQuery, searchType])

  // 统计数据 - By Type shows Import, Export, Road, Bill Only
  const stats = useMemo(() => {
    // Map existing task types to new display types
    const newTypeCounts: Record<string, number> = {
      'Import': 0,
      'Export': 0,
      'Road': 0,
      'Bill Only': 0,
    }
    
    mockDrayageTasks.forEach(task => {
      if (task.taskType === 'Pickup') newTypeCounts['Import']++
      else if (task.taskType === 'Return') newTypeCounts['Export']++
      else if (task.taskType === 'Transfer') newTypeCounts['Road']++
      else newTypeCounts['Bill Only']++
    })

    const statusCounts = mockDrayageTasks.reduce((acc, task) => {
      acc[task.status] = (acc[task.status] || 0) + 1
      return acc
    }, {} as Record<DrayageTaskStatus, number>)

    const companyCounts = mockDrayageTasks.reduce((acc, task) => {
      if (task.drayageCompanyId) {
        acc[task.drayageCompanyId] = (acc[task.drayageCompanyId] || 0) + 1
      }
      return acc
    }, {} as Record<string, number>)

    const totalCost = mockDrayageTasks.reduce((sum, task) => sum + (task.totalCost || 0), 0)
    const completedCount = mockDrayageTasks.filter(task => task.status === 'Completed').length
    const inProgressCount = mockDrayageTasks.filter(task => 
      task.status === 'In Transit' || task.status === 'Picked Up' || task.status === 'Accepted'
    ).length

    return {
      total: mockDrayageTasks.length,
      typeCounts: newTypeCounts,
      statusCounts,
      companyCounts,
      totalCost,
      completedCount,
      inProgressCount,
    }
  }, [])

  // 获取状态颜色
  const getStatusColor = (status: DrayageTaskStatus): string => {
    const colors: Record<DrayageTaskStatus, string> = {
      'Pending': '#9ca3af',
      'Assigned': '#3b82f6',
      'Accepted': '#6366f1',
      'In Transit': '#eab308',
      'Picked Up': '#f97316',
      'Delivered': '#22c55e',
      'Completed': '#059669',
      'Cancelled': '#ef4444',
      'Exception': '#dc2626',
    }
    return colors[status] || '#6b7280'
  }

  const getStatusColorClasses = (status: DrayageTaskStatus): { bg: string; text: string } => {
    const colors: Record<DrayageTaskStatus, { bg: string; text: string }> = {
      'Pending': { bg: 'bg-gray-100', text: 'text-gray-700' },
      'Assigned': { bg: 'bg-blue-100', text: 'text-blue-700' },
      'Accepted': { bg: 'bg-indigo-100', text: 'text-indigo-700' },
      'In Transit': { bg: 'bg-yellow-100', text: 'text-yellow-700' },
      'Picked Up': { bg: 'bg-orange-100', text: 'text-orange-700' },
      'Delivered': { bg: 'bg-green-100', text: 'text-green-700' },
      'Completed': { bg: 'bg-emerald-100', text: 'text-emerald-700' },
      'Cancelled': { bg: 'bg-red-100', text: 'text-red-700' },
      'Exception': { bg: 'bg-red-100', text: 'text-red-700' },
    }
    return colors[status] || { bg: 'bg-gray-100', text: 'text-gray-700' }
  }

  const getTypeColor = (type: DrayageTaskType): string => {
    return type === 'Pickup' ? '#3b82f6' : type === 'Return' ? '#f97316' : '#8b5cf6'
  }

  const selectedTask = filteredTasks.find(t => t.id === selectedTaskId)
  const companies = useMemo(() => {
    const unique = new Set(mockDrayageTasks.map(t => t.drayageCompanyId).filter(Boolean))
    return Array.from(unique).map(id => {
      const task = mockDrayageTasks.find(t => t.drayageCompanyId === id)
      return { id: id!, name: task?.drayageCompanyName || id }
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
            {/* Search Bar - Top Center (not covering side panels) */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20" style={{ maxWidth: 'calc(100% - 340px)', marginLeft: '-80px' }}>
              <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-3 flex items-center gap-3">
                {/* Search Type Dropdown + Input (like the reference image) */}
                <div className="flex items-stretch bg-gray-50 rounded-lg border border-gray-200 flex-1 min-w-[320px]">
                  <div className="relative" ref={searchDropdownRef}>
                    <button
                      onClick={() => setShowSearchDropdown(!showSearchDropdown)}
                      className="h-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 border-r border-gray-200 hover:bg-gray-100 transition-colors min-w-[120px] justify-between"
                    >
                      <span className="font-medium">{searchTypeLabels[searchType]}</span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showSearchDropdown ? 'rotate-180' : ''}`} />
                    </button>
                    {showSearchDropdown && (
                      <div className="absolute top-full left-0 mt-1 w-44 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50">
                        {(Object.keys(searchTypeLabels) as SearchType[]).map((type) => (
                          <button
                            key={type}
                            onClick={() => {
                              setSearchType(type)
                              setShowSearchDropdown(false)
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between ${
                              searchType === type
                                ? 'text-purple-600 bg-purple-50 font-medium'
                                : 'text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <span>{searchTypeLabels[type]}</span>
                            {searchType === type && (
                              <svg className="w-4 h-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="relative flex items-center flex-1">
                    <Search className="absolute left-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder={searchPlaceholders[searchType]}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-10 py-2 text-sm focus:outline-none bg-transparent"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Type Filter Dropdown */}
                <div className="relative" ref={typeDropdownRef}>
                  <button
                    onClick={() => setShowTypeDropdown(!showTypeDropdown)}
                    className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors min-w-[90px]"
                  >
                    <span className="text-gray-700">{filterType === 'all' ? 'Type' : filterType}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showTypeDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  {showTypeDropdown && (
                    <div className="absolute top-full left-0 mt-1 w-36 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50">
                      {typeOptions.map((type) => (
                        <button
                          key={type}
                          onClick={() => { setFilterType(type); setShowTypeDropdown(false) }}
                          className={`w-full text-left px-4 py-2 text-sm ${filterType === type ? 'text-purple-600 bg-purple-50 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                        >
                          {type === 'all' ? 'All Types' : type}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Status Filter Dropdown */}
                <div className="relative" ref={statusDropdownRef}>
                  <button
                    onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                    className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors min-w-[90px]"
                  >
                    <span className="text-gray-700 truncate max-w-[80px]">{filterStatus === 'all' ? 'Status' : filterStatus}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showStatusDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  {showStatusDropdown && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50 max-h-80 overflow-y-auto">
                      <button
                        onClick={() => { setFilterStatus('all'); setShowStatusDropdown(false) }}
                        className={`w-full text-left px-4 py-2 text-sm ${filterStatus === 'all' ? 'text-purple-600 bg-purple-50 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                      >
                        All Status
                      </button>
                      {LOAD_STATUS_OPTIONS.map((status) => (
                        <button
                          key={status}
                          onClick={() => { setFilterStatus(status); setShowStatusDropdown(false) }}
                          className={`w-full text-left px-4 py-2 text-sm ${filterStatus === status ? 'text-purple-600 bg-purple-50 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Carrier Filter Dropdown */}
                <div className="relative" ref={companyDropdownRef}>
                  <button
                    onClick={() => setShowCompanyDropdown(!showCompanyDropdown)}
                    className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors min-w-[90px]"
                  >
                    <span className="text-gray-700 truncate max-w-[80px]">
                      {filterCompany === 'all' ? 'Carrier' : COMPANY_OPTIONS.find(c => c.id === filterCompany)?.name?.split(' ')[0] || 'Carrier'}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showCompanyDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  {showCompanyDropdown && (
                    <div className="absolute top-full right-0 mt-1 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50 max-h-80 overflow-y-auto">
                      <button
                        onClick={() => { setFilterCompany('all'); setShowCompanyDropdown(false) }}
                        className={`w-full text-left px-4 py-2 text-sm ${filterCompany === 'all' ? 'text-purple-600 bg-purple-50 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                      >
                        All Carriers
                      </button>
                      {COMPANY_OPTIONS.map((company) => (
                        <button
                          key={company.id}
                          onClick={() => { setFilterCompany(company.id); setShowCompanyDropdown(false) }}
                          className={`w-full text-left px-4 py-2 text-sm ${filterCompany === company.id ? 'text-purple-600 bg-purple-50 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                        >
                          {company.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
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

                {/* Routes */}
                {filteredTasks.map((task) => {
                  if (!task.originCoordinates || !task.destinationCoordinates) return null
                  const color = getStatusColor(task.status)
                  const isSelected = task.id === selectedTaskId
                  
                  return (
                    <Line
                      key={`route-${task.id}`}
                      from={task.originCoordinates}
                      to={task.destinationCoordinates}
                      stroke={isSelected ? '#7c3aed' : color}
                      strokeWidth={isSelected ? 3 : 2}
                      strokeDasharray={task.status === 'Pending' || task.status === 'Assigned' ? '5,5' : 'none'}
                      opacity={task.status === 'Completed' ? 0.4 : 0.7}
                    />
                  )
                })}

                {/* Origin Markers (Ports) */}
                {filteredTasks.map((task) => {
                  if (!task.originCoordinates) return null
                  const color = getStatusColor(task.status)
                  const isSelected = task.id === selectedTaskId
                  
                  return (
                    <Marker
                      key={`origin-${task.id}`}
                      coordinates={task.originCoordinates}
                      onClick={() => setSelectedTaskId(task.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <g>
                        <circle
                          r={isSelected ? 10 : 8}
                          fill={color}
                          stroke="#fff"
                          strokeWidth={isSelected ? 3 : 2}
                          opacity={0.9}
                          className="transition-all duration-200"
                        />
                        {/* MapPin icon - simple SVG path */}
                        <g transform="translate(-6, -6)">
                          <path
                            d="M 6 0 C 2.7 0 0 2.7 0 6 C 0 10.5 6 18 6 18 C 6 18 12 10.5 12 6 C 12 2.7 9.3 0 6 0 Z"
                            fill="#fff"
                            stroke="none"
                          />
                          <circle cx="6" cy="6" r="2" fill={color} />
                        </g>
                        {isSelected && (
                          <circle
                            r={14}
                            fill="none"
                            stroke={color}
                            strokeWidth={2}
                            opacity={0.4}
                            className="animate-ping"
                          />
                        )}
                      </g>
                    </Marker>
                  )
                })}

                {/* Destination Markers (Warehouses) */}
                {filteredTasks.map((task) => {
                  if (!task.destinationCoordinates) return null
                  const color = getStatusColor(task.status)
                  const isSelected = task.id === selectedTaskId
                  
                  return (
                    <Marker
                      key={`dest-${task.id}`}
                      coordinates={task.destinationCoordinates}
                      onClick={() => setSelectedTaskId(task.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <g>
                        <circle
                          r={isSelected ? 10 : 8}
                          fill={color}
                          stroke="#fff"
                          strokeWidth={isSelected ? 3 : 2}
                          opacity={0.9}
                          className="transition-all duration-200"
                        />
                        {/* Building2 icon - simple SVG path */}
                        <g transform="translate(-6, -6)">
                          <rect x="2" y="8" width="8" height="6" fill="#fff" />
                          <rect x="3" y="10" width="1.5" height="1.5" fill={color} />
                          <rect x="7.5" y="10" width="1.5" height="1.5" fill={color} />
                          <polygon points="6,2 10,6 2,6" fill="#fff" />
                        </g>
                        {isSelected && (
                          <circle
                            r={14}
                            fill="none"
                            stroke={color}
                            strokeWidth={2}
                            opacity={0.4}
                            className="animate-ping"
                          />
                        )}
                      </g>
                    </Marker>
                  )
                })}

                {/* Current Location Markers (Trucks) */}
                {filteredTasks
                  .filter(task => task.currentLocation && (task.status === 'In Transit' || task.status === 'Picked Up'))
                  .map((task) => {
                    if (!task.currentLocation?.coordinates) return null
                    const color = getStatusColor(task.status)
                    const isSelected = task.id === selectedTaskId
                    
                    return (
                      <Marker
                        key={`current-${task.id}`}
                        coordinates={task.currentLocation.coordinates}
                        onClick={() => setSelectedTaskId(task.id)}
                        style={{ cursor: 'pointer' }}
                      >
                        <g>
                          <circle
                            r={isSelected ? 12 : 10}
                            fill={color}
                            stroke="#fff"
                            strokeWidth={isSelected ? 3 : 2}
                            opacity={0.9}
                            className="transition-all duration-200 animate-pulse"
                          />
                          {/* Truck icon - simple SVG path */}
                          <g transform="translate(-8, -8)">
                            <rect x="2" y="6" width="10" height="6" fill="#fff" rx="1" />
                            <circle cx="5" cy="14" r="2" fill="#fff" />
                            <circle cx="13" cy="14" r="2" fill="#fff" />
                            <rect x="3" y="4" width="8" height="2" fill="#fff" />
                          </g>
                          {isSelected && (
                            <circle
                              r={16}
                              fill="none"
                              stroke={color}
                              strokeWidth={2}
                              opacity={0.4}
                              className="animate-ping"
                            />
                          )}
                        </g>
                      </Marker>
                    )
                  })}
              </ZoomableGroup>
            </ComposableMap>

            {/* Statistics Overlay - Top Right (below search bar) */}
            <div className="absolute top-20 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-4 w-56 border border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Drayage Summary</h3>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-600" />
                    <span className="text-xs text-gray-600">Total Tasks</span>
                  </div>
                  <span className="text-sm font-bold text-blue-600">
                    {stats.total}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-gray-600">Total Cost</span>
                  </div>
                  <span className="text-sm font-bold text-green-600">
                    ${stats.totalCost.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-600" />
                    <span className="text-xs text-gray-600">Completed</span>
                  </div>
                  <span className="text-sm font-bold text-purple-600">
                    {stats.completedCount}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-yellow-600" />
                    <span className="text-xs text-gray-600">In Progress</span>
                  </div>
                  <span className="text-sm font-bold text-yellow-600">
                    {stats.inProgressCount}
                  </span>
                </div>

                {/* Type Distribution - Import, Export, Road, Bill Only */}
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-700 mb-2">By Type</p>
                  <div className="space-y-1.5">
                    {['Import', 'Export', 'Road', 'Bill Only'].map((type) => (
                      <div key={type} className="flex items-center justify-between text-xs">
                        <span className="text-gray-600">{type}</span>
                        <span className="font-medium text-gray-900">{stats.typeCounts[type] || 0}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Legend - Bottom Right */}
            <div className="absolute bottom-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3">
              <h3 className="text-xs font-semibold text-gray-900 mb-2">Status Legend</h3>
              <div className="space-y-1.5">
                {['Pending', 'Assigned', 'In Transit', 'Picked Up', 'Delivered', 'Completed'].map((status) => (
                  <div key={status} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: getStatusColor(status as DrayageTaskStatus) }}
                    ></div>
                    <span className="text-xs text-gray-600">{status}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-2 border-t border-gray-200">
                <h3 className="text-xs font-semibold text-gray-900 mb-2">Markers</h3>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-blue-500" />
                    <span className="text-xs text-gray-600">Port (Origin)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3 h-3 text-green-500" />
                    <span className="text-xs text-gray-600">Warehouse (Destination)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-3 h-3 text-yellow-500" />
                    <span className="text-xs text-gray-600">Truck (Current Location)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Selected Task Detail Panel - Left Side (below search bar) */}
            {selectedTask && (
              <div className="absolute top-20 left-4 z-10 w-96">
                <Card className="bg-white/95 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Truck className="w-5 h-5 text-blue-600" />
                          <h3 className="text-lg font-bold text-gray-900">
                            {selectedTask.taskNumber}
                          </h3>
                        </div>
                        <p className="text-xs text-gray-600">{selectedTask.containerNumber}</p>
                      </div>
                      <button
                        onClick={() => setSelectedTaskId(null)}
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
                            backgroundColor: `${getStatusColor(selectedTask.status)}20`,
                            color: getStatusColor(selectedTask.status)
                          }}
                        >
                          {selectedTask.status}
                        </span>
                        <span 
                          className="px-3 py-1 text-xs font-semibold rounded-full"
                          style={{ 
                            backgroundColor: `${getTypeColor(selectedTask.taskType)}20`,
                            color: getTypeColor(selectedTask.taskType)
                          }}
                        >
                          {selectedTask.taskType}
                        </span>
                      </div>

                      {/* Origin Info */}
                      <div className="bg-blue-50 p-3 rounded">
                        <div className="flex items-start gap-2 text-xs">
                          <MapPin className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-gray-600">Origin</p>
                            <p className="font-medium text-gray-900">
                              {selectedTask.originPortName}
                            </p>
                            {selectedTask.originTerminalName && (
                              <p className="text-gray-500">
                                {selectedTask.originTerminalName}
                              </p>
                            )}
                            <p className="text-gray-500">
                              {selectedTask.originLocation}
                            </p>
                            {selectedTask.originGateNumber && (
                              <p className="text-gray-500">
                                Gate: {selectedTask.originGateNumber}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Destination Info */}
                      <div className="bg-green-50 p-3 rounded">
                        <div className="flex items-start gap-2 text-xs">
                          <Building2 className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-gray-600">Destination</p>
                            <p className="font-medium text-gray-900">
                              {selectedTask.destinationWarehouseName || selectedTask.destinationLocation}
                            </p>
                            {selectedTask.destinationAddress && (
                              <p className="text-gray-500">
                                {selectedTask.destinationAddress}
                              </p>
                            )}
                            <p className="text-gray-500">
                              {selectedTask.destinationLocation}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Container Info */}
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <p className="text-gray-600">Container</p>
                            <p className="font-medium text-gray-900">{selectedTask.containerNumber}</p>
                            <p className="text-gray-500">{selectedTask.containerType}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Shipment</p>
                            <p className="font-medium text-gray-900">{selectedTask.shipmentNumber || 'N/A'}</p>
                            {selectedTask.poNumber && (
                              <p className="text-gray-500">PO: {selectedTask.poNumber}</p>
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
                              <span className="text-gray-600">Pickup Date</span>
                            </div>
                            <span className="font-medium text-gray-900">
                              {formatDate(selectedTask.scheduledPickupDate || selectedTask.requestedPickupDate)}
                            </span>
                          </div>
                          {selectedTask.scheduledPickupTime && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-gray-600" />
                                <span className="text-gray-600">Pickup Time</span>
                              </div>
                              <span className="font-medium text-gray-900">
                                {selectedTask.scheduledPickupTime}
                              </span>
                            </div>
                          )}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-gray-600" />
                              <span className="text-gray-600">Delivery Date</span>
                            </div>
                            <span className="font-medium text-gray-900">
                              {formatDate(selectedTask.scheduledDeliveryDate || selectedTask.requestedDeliveryDate)}
                            </span>
                          </div>
                          {selectedTask.scheduledDeliveryTime && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-gray-600" />
                                <span className="text-gray-600">Delivery Time</span>
                              </div>
                              <span className="font-medium text-gray-900">
                                {selectedTask.scheduledDeliveryTime}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Driver and Truck Info */}
                      {(selectedTask.driverName || selectedTask.truckNumber) && (
                        <div className="bg-purple-50 p-3 rounded">
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            {selectedTask.driverName && (
                              <div>
                                <div className="flex items-center gap-1 mb-1">
                                  <User className="w-3 h-3 text-purple-600" />
                                  <p className="text-gray-600">Driver</p>
                                </div>
                                <p className="font-medium text-gray-900">{selectedTask.driverName}</p>
                                {selectedTask.driverPhone && (
                                  <p className="text-gray-500">{selectedTask.driverPhone}</p>
                                )}
                              </div>
                            )}
                            {selectedTask.truckNumber && (
                              <div>
                                <div className="flex items-center gap-1 mb-1">
                                  <Truck className="w-3 h-3 text-purple-600" />
                                  <p className="text-gray-600">Truck</p>
                                </div>
                                <p className="font-medium text-gray-900">{selectedTask.truckNumber}</p>
                                {selectedTask.truckType && (
                                  <p className="text-gray-500">{selectedTask.truckType}</p>
                                )}
                              </div>
                            )}
                          </div>
                          {selectedTask.drayageCompanyName && (
                            <div className="mt-2 pt-2 border-t border-purple-200">
                              <p className="text-xs text-gray-600">Company</p>
                              <p className="text-xs font-medium text-gray-900">{selectedTask.drayageCompanyName}</p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Route Info */}
                      {(selectedTask.routeDistance || selectedTask.estimatedDuration) && (
                        <div className="grid grid-cols-2 gap-2">
                          {selectedTask.routeDistance && (
                            <div className="bg-white p-2 rounded border border-gray-200">
                              <p className="text-xs text-gray-600">Distance</p>
                              <p className="text-lg font-bold text-gray-900">{selectedTask.routeDistance} km</p>
                            </div>
                          )}
                          {selectedTask.estimatedDuration && (
                            <div className="bg-white p-2 rounded border border-gray-200">
                              <p className="text-xs text-gray-600">Est. Duration</p>
                              <p className="text-lg font-bold text-gray-900">{selectedTask.estimatedDuration} min</p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Cost Info */}
                      {selectedTask.totalCost && (
                        <div className="bg-white p-2 rounded border border-gray-200">
                          <p className="text-xs text-gray-600">Total Cost</p>
                          <p className="text-2xl font-bold text-green-600">${selectedTask.totalCost.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">{selectedTask.currency || 'USD'}</p>
                        </div>
                      )}

                      {/* Current Location */}
                      {selectedTask.currentLocation && (
                        <div className="bg-yellow-50 p-3 rounded">
                          <div className="flex items-center gap-2 text-xs">
                            <Navigation className="w-3 h-3 text-yellow-600" />
                            <div className="flex-1">
                              <p className="text-gray-600">Current Location</p>
                              <p className="font-medium text-gray-900">
                                {selectedTask.currentLocation.address || 'In Transit'}
                              </p>
                              {selectedTask.currentLocation.timestamp && (
                                <p className="text-gray-500">
                                  {new Date(selectedTask.currentLocation.timestamp).toLocaleString()}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Notes */}
                      {selectedTask.notes && selectedTask.notes.length > 0 && (
                        <div className="pt-3 border-t border-gray-200">
                          <p className="text-xs font-semibold text-gray-700 mb-2">Notes</p>
                          <div className="space-y-1">
                            {selectedTask.notes.map((note, idx) => (
                              <p key={idx} className="text-xs text-gray-600">{note}</p>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Exception */}
                      {selectedTask.exceptionReason && (
                        <div className="bg-red-50 p-2 rounded">
                          <p className="text-xs font-semibold text-red-700 mb-1">Exception</p>
                          <p className="text-xs text-red-600">{selectedTask.exceptionReason}</p>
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
                <h2 className="text-xl font-bold text-gray-900">Drayage Management</h2>
                <p className="text-sm text-gray-600 mt-1">
                  拖车任务管理
                </p>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Total Tasks</p>
                        <p className="text-2xl font-bold text-blue-600 mt-1">
                          {stats.total}
                        </p>
                      </div>
                      <Truck className="w-8 h-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Total Cost</p>
                        <p className="text-2xl font-bold text-green-600 mt-1">
                          ${(stats.totalCost / 1000).toFixed(1)}K
                        </p>
                      </div>
                      <DollarSign className="w-8 h-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Completed</p>
                        <p className="text-2xl font-bold text-purple-600 mt-1">
                          {stats.completedCount}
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
                        <p className="text-xs font-medium text-gray-600">In Progress</p>
                        <p className="text-2xl font-bold text-yellow-600 mt-1">
                          {stats.inProgressCount}
                        </p>
                      </div>
                      <Navigation className="w-8 h-8 text-yellow-600" />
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
                    placeholder="Search by Task Number, Container, Shipment, Driver..."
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
                {typeOptions.map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      filterType === type
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {type === 'all' ? 'All Types' : type}
                  </button>
                ))}
                <div className="border-l border-gray-300 h-6 mx-2"></div>
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    filterStatus === 'all'
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Status
                </button>
                {LOAD_STATUS_OPTIONS.slice(0, 8).map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      filterStatus === status
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Tasks List */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-1 gap-4">
                {filteredTasks.map((task) => {
                  const statusColors = getStatusColorClasses(task.status)
                  const typeColor = getTypeColor(task.taskType)
                  const isSelected = task.id === selectedTaskId

                  return (
                    <Card 
                      key={task.id} 
                      className={`hover:shadow-lg transition-shadow cursor-pointer ${
                        isSelected ? 'ring-2 ring-blue-500' : ''
                      }`}
                      onClick={() => setSelectedTaskId(task.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Truck className="w-5 h-5 text-blue-600" />
                              <h3 className="text-lg font-bold text-gray-900">
                                {task.taskNumber}
                              </h3>
                            </div>
                            <div className="flex items-center gap-2">
                              <span 
                                className="px-3 py-1 text-xs font-semibold rounded-full"
                                style={{ 
                                  backgroundColor: `${getStatusColor(task.status)}20`,
                                  color: getStatusColor(task.status)
                                }}
                              >
                                {task.status}
                              </span>
                              <span 
                                className="px-3 py-1 text-xs font-semibold rounded-full"
                                style={{ 
                                  backgroundColor: `${typeColor}20`,
                                  color: typeColor
                                }}
                              >
                                {task.taskType}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-600">Cost</p>
                            <p className="text-lg font-bold text-green-600">
                              ${task.totalCost?.toLocaleString() || 'N/A'}
                            </p>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent>
                        {/* Container and Route Info */}
                        <div className="bg-blue-50 p-3 rounded mb-3">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <p className="text-xs text-gray-600">Container</p>
                              <p className="text-sm font-semibold text-blue-900">{task.containerNumber}</p>
                              <p className="text-xs text-gray-500">{task.containerType}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-600">Route</p>
                              <p className="text-sm font-semibold text-gray-900">
                                {task.originPortName.split(' ')[0]} → {task.destinationWarehouseName?.split(' ')[0] || task.destinationLocation.split(',')[0]}
                              </p>
                              {task.routeDistance && (
                                <p className="text-xs text-gray-500">{task.routeDistance} km</p>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Origin and Destination */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                          <div className="bg-gray-50 p-3 rounded">
                            <div className="flex items-start gap-2 text-xs">
                              <MapPin className="w-3 h-3 text-blue-600 mt-0.5" />
                              <div className="flex-1">
                                <p className="text-gray-600">Origin</p>
                                <p className="font-medium text-gray-900">{task.originPortName}</p>
                                {task.originTerminalName && (
                                  <p className="text-gray-500">{task.originTerminalName}</p>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="bg-gray-50 p-3 rounded">
                            <div className="flex items-start gap-2 text-xs">
                              <Building2 className="w-3 h-3 text-green-600 mt-0.5" />
                              <div className="flex-1">
                                <p className="text-gray-600">Destination</p>
                                <p className="font-medium text-gray-900">
                                  {task.destinationWarehouseName || task.destinationLocation}
                                </p>
                                {task.destinationAddress && (
                                  <p className="text-gray-500 truncate">{task.destinationAddress}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Shipment and PO Info */}
                        {(task.shipmentNumber || task.poNumber) && (
                          <div className="bg-gray-50 p-3 rounded mb-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {task.shipmentNumber && (
                                <div>
                                  <p className="text-xs text-gray-600">Shipment</p>
                                  <p className="text-sm font-medium text-gray-900">{task.shipmentNumber}</p>
                                </div>
                              )}
                              {task.poNumber && (
                                <div>
                                  <p className="text-xs text-gray-600">PO Number</p>
                                  <p className="text-sm font-medium text-gray-900">{task.poNumber}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Time Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                          <div className="bg-gray-50 p-3 rounded">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-gray-600" />
                              <div>
                                <p className="text-xs text-gray-600">Pickup</p>
                                <p className="text-sm font-medium text-gray-900">
                                  {formatDate(task.scheduledPickupDate || task.requestedPickupDate)}
                                </p>
                                {task.scheduledPickupTime && (
                                  <p className="text-xs text-gray-500">{task.scheduledPickupTime}</p>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="bg-gray-50 p-3 rounded">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-gray-600" />
                              <div>
                                <p className="text-xs text-gray-600">Delivery</p>
                                <p className="text-sm font-medium text-gray-900">
                                  {formatDate(task.scheduledDeliveryDate || task.requestedDeliveryDate)}
                                </p>
                                {task.scheduledDeliveryTime && (
                                  <p className="text-xs text-gray-500">{task.scheduledDeliveryTime}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Driver and Truck Info */}
                        {(task.driverName || task.truckNumber) && (
                          <div className="bg-purple-50 p-3 rounded mb-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {task.driverName && (
                                <div>
                                  <div className="flex items-center gap-1 mb-1">
                                    <User className="w-3 h-3 text-purple-600" />
                                    <p className="text-xs text-gray-600">Driver</p>
                                  </div>
                                  <p className="text-sm font-medium text-gray-900">{task.driverName}</p>
                                  {task.driverPhone && (
                                    <p className="text-xs text-gray-500">{task.driverPhone}</p>
                                  )}
                                </div>
                              )}
                              {task.truckNumber && (
                                <div>
                                  <div className="flex items-center gap-1 mb-1">
                                    <Truck className="w-3 h-3 text-purple-600" />
                                    <p className="text-xs text-gray-600">Truck</p>
                                  </div>
                                  <p className="text-sm font-medium text-gray-900">{task.truckNumber}</p>
                                  {task.truckType && (
                                    <p className="text-xs text-gray-500">{task.truckType}</p>
                                  )}
                                </div>
                              )}
                            </div>
                            {task.drayageCompanyName && (
                              <div className="mt-2 pt-2 border-t border-purple-200">
                                <p className="text-xs text-gray-600">Company</p>
                                <p className="text-sm font-medium text-gray-900">{task.drayageCompanyName}</p>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Route Details */}
                        {(task.routeDistance || task.estimatedDuration) && (
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                            {task.routeDistance && (
                              <div className="bg-white p-2 rounded border border-gray-200 text-center">
                                <p className="text-xs text-gray-600">Distance</p>
                                <p className="text-lg font-bold text-gray-900">{task.routeDistance} km</p>
                              </div>
                            )}
                            {task.estimatedDuration && (
                              <div className="bg-white p-2 rounded border border-gray-200 text-center">
                                <p className="text-xs text-gray-600">Est. Duration</p>
                                <p className="text-sm font-bold text-gray-900">{task.estimatedDuration} min</p>
                              </div>
                            )}
                            {task.actualDuration && (
                              <div className="bg-white p-2 rounded border border-gray-200 text-center">
                                <p className="text-xs text-gray-600">Actual Duration</p>
                                <p className="text-sm font-bold text-gray-900">{task.actualDuration} min</p>
                              </div>
                            )}
                            {task.totalCost && (
                              <div className="bg-white p-2 rounded border border-gray-200 text-center">
                                <p className="text-xs text-gray-600">Cost</p>
                                <p className="text-lg font-bold text-green-600">${task.totalCost.toLocaleString()}</p>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Current Location */}
                        {task.currentLocation && (
                          <div className="bg-yellow-50 p-3 rounded mb-3">
                            <div className="flex items-center gap-2 text-xs">
                              <Navigation className="w-3 h-3 text-yellow-600" />
                              <div className="flex-1">
                                <p className="text-gray-600">Current Location</p>
                                <p className="font-medium text-gray-900">
                                  {task.currentLocation.address || 'In Transit'}
                                </p>
                                {task.currentLocation.timestamp && (
                                  <p className="text-gray-500">
                                    {new Date(task.currentLocation.timestamp).toLocaleString()}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Notes */}
                        {task.notes && task.notes.length > 0 && (
                          <div className="pt-3 border-t border-gray-200">
                            <p className="text-xs font-semibold text-gray-700 mb-2">Notes</p>
                            <div className="space-y-1">
                              {task.notes.map((note, idx) => (
                                <p key={idx} className="text-xs text-gray-600">{note}</p>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Exception */}
                        {task.exceptionReason && (
                          <div className="mt-3 bg-red-50 p-3 rounded">
                            <p className="text-xs font-semibold text-red-700 mb-1">Exception</p>
                            <p className="text-xs text-red-600">{task.exceptionReason}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {filteredTasks.length === 0 && (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Truck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No tasks found for the selected filters.</p>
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

