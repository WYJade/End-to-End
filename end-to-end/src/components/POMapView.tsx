import React, { useState, useRef, useEffect } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup, Line } from 'react-simple-maps'
import { Card, CardContent } from '@/components/ui/Card'
import { Package, MapPin, TrendingUp, Search, X, Ship, Container, ChevronDown, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react'
import type { PO, Shipment } from '@/types'
import { mockShipments } from '@/data/mockData'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

type SearchType = 'all' | 'poNumber' | 'shipmentNo' | 'vendor'

interface POMapViewProps {
  pos: PO[]
  selectedPOId?: string
  onPOSelect: (id: string | null) => void
  filterStatus: string
  onFilterStatusChange: (status: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  stats: {
    totalPOs: number
    totalValue: number
    totalQuantity: number
    byStatus: Record<string, number>
  }
}

export function POMapView({
  pos,
  selectedPOId,
  onPOSelect,
  filterStatus,
  onFilterStatusChange,
  searchQuery,
  onSearchChange,
  stats,
}: POMapViewProps) {
  const [searchType, setSearchType] = useState<SearchType>('all')
  const [showSearchDropdown, setShowSearchDropdown] = useState(false)
  const [sortBy, setSortBy] = useState<'value' | 'date' | 'qty'>('date')
  const [poListCollapsed, setPOListCollapsed] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const selectedPO = pos.find(po => po.id === selectedPOId)

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowSearchDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Check scroll state
  const checkScroll = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 0)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1)
  }

  useEffect(() => {
    checkScroll()
    const el = scrollRef.current
    if (el) {
      el.addEventListener('scroll', checkScroll)
      const observer = new ResizeObserver(checkScroll)
      observer.observe(el)
      return () => {
        el.removeEventListener('scroll', checkScroll)
        observer.disconnect()
      }
    }
  }, [pos])

  const scrollCards = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const scrollAmount = 280
    el.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' })
  }

  // Get related shipment
  const getRelatedShipment = (po: PO): Shipment | undefined => {
    if (!po.shipmentId) return undefined
    return mockShipments.find(ship => ship.id === po.shipmentId)
  }

  const relatedShipment = selectedPO ? getRelatedShipment(selectedPO) : undefined

  // Filter POs based on search type (local refinement)
  const typeFilteredPOs = React.useMemo(() => {
    if (!searchQuery.trim()) return pos
    const query = searchQuery.toLowerCase()
    switch (searchType) {
      case 'poNumber':
        return pos.filter(po => po.poNumber.toLowerCase().includes(query))
      case 'shipmentNo': {
        return pos.filter(po => {
          if (!po.shipmentId) return false
          const ship = mockShipments.find(s => s.id === po.shipmentId)
          return ship?.shipmentNumber?.toLowerCase().includes(query) ?? false
        })
      }
      case 'vendor':
        return pos.filter(po => po.supplier.toLowerCase().includes(query))
      case 'all':
      default:
        return pos.filter(po => {
          if (po.poNumber.toLowerCase().includes(query)) return true
          if (po.supplier.toLowerCase().includes(query)) return true
          if (po.shipmentId) {
            const ship = mockShipments.find(s => s.id === po.shipmentId)
            if (ship?.shipmentNumber?.toLowerCase().includes(query)) return true
          }
          return false
        })
    }
  }, [pos, searchQuery, searchType])

  // Sort POs for bottom cards
  const sortedPOs = [...typeFilteredPOs].sort((a, b) => {
    switch (sortBy) {
      case 'value': return b.totalValue - a.totalValue
      case 'qty': return b.quantity - a.quantity
      case 'date': default: return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }
  })

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'Draft': '#9ca3af',
      'Confirmed': '#3b82f6',
      'Ready': '#8b5cf6',
      'Shipped': '#10b981',
      'In Transit': '#06b6d4',
      'Arrived': '#84cc16',
      'Delivered': '#22c55e',
      'Completed': '#14b8a6',
      'Cancelled': '#ef4444',
    }
    return colors[status] || '#6b7280'
  }

  const searchTypeLabels: Record<SearchType, string> = {
    all: 'All',
    poNumber: 'PO No.',
    shipmentNo: 'Shipment No',
    vendor: 'Vendor',
  }

  const searchPlaceholders: Record<SearchType, string> = {
    all: 'Search by any type...',
    poNumber: 'Search by PO number...',
    shipmentNo: 'Search by shipment number...',
    vendor: 'Search by vendor name...',
  }

  return (
    <div className="relative h-full w-full">
      {/* Enhanced Search Bar - Top Center */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10 w-[520px]">
        <div className="flex items-stretch bg-white rounded-xl shadow-lg border border-gray-200">
          {/* Search Type Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowSearchDropdown(!showSearchDropdown)}
              className="h-full flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 bg-gray-50 border-r border-gray-200 hover:bg-gray-100 transition-colors min-w-[130px] justify-between rounded-l-xl"
            >
              <span className="font-medium">{searchTypeLabels[searchType]}</span>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showSearchDropdown ? 'rotate-180' : ''}`} />
            </button>
            {showSearchDropdown && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50">
                {(Object.keys(searchTypeLabels) as SearchType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setSearchType(type)
                      setShowSearchDropdown(false)
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between ${
                      searchType === type
                        ? 'text-blue-600 bg-blue-50 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{searchTypeLabels[type]}</span>
                    {searchType === type && (
                      <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
          {/* Search Input */}
          <div className="flex-1 relative flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={searchPlaceholders[searchType]}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 text-sm focus:outline-none bg-transparent"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        {searchQuery && (
          <div className="mt-1.5 text-xs text-white/90 bg-black/40 backdrop-blur-sm rounded-md px-3 py-1 inline-block">
            Found {typeFilteredPOs.length} result{typeFilteredPOs.length !== 1 ? 's' : ''}
          </div>
        )}
      </div>

      {/* Map Component */}
      <ComposableMap
        projection="geoMercator"
        className="w-full h-full"
        projectionConfig={{
          scale: 180,
          center: [30, 20]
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

          {pos.map((po) => {
            if (!po.location) return null
            const color = getStatusColor(po.status)
            const isSelected = po.id === selectedPOId

            const routeLines = po.location.origin && po.location.destination ? (
              <Line
                from={po.location.origin.coordinates}
                to={po.location.destination.coordinates}
                stroke={color}
                strokeWidth={isSelected ? 2 : 1}
                strokeLinecap="round"
                strokeDasharray="4,2"
                opacity={0.5}
              />
            ) : null

            return (
              <React.Fragment key={po.id}>
                {routeLines}
                {po.location.origin && (
                  <Marker coordinates={po.location.origin.coordinates}>
                    <circle r={5} fill={color} stroke="#fff" strokeWidth={1.5} opacity={0.8} />
                  </Marker>
                )}
                {po.location.destination && (
                  <Marker
                    coordinates={po.location.destination.coordinates}
                    onClick={() => onPOSelect(po.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <circle
                      r={isSelected ? 12 : 8}
                      fill={color}
                      stroke="#fff"
                      strokeWidth={isSelected ? 3 : 2}
                      opacity={0.9}
                      className="transition-all duration-200"
                    />
                    {isSelected && (
                      <circle r={16} fill="none" stroke={color} strokeWidth={2} opacity={0.4} className="animate-ping" />
                    )}
                  </Marker>
                )}
              </React.Fragment>
            )
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* Statistics Overlay - Top Right */}
      <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-4 w-80 border border-gray-100">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Purchase Orders Summary</h3>
        
        <div className="space-y-3">
          <div
            className="flex items-center justify-between cursor-pointer rounded-lg px-1 -mx-1 py-0.5 hover:bg-blue-50 transition-colors"
            onClick={() => setPOListCollapsed(false)}
            title="Show Purchase Orders"
          >
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-blue-600" />
              <span className="text-xs text-gray-600">Total POs</span>
            </div>
            <span className="text-sm font-bold text-blue-600 hover:underline">{stats.totalPOs}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-xs text-gray-600">Total Value</span>
            </div>
            <span className="text-sm font-bold text-green-600">${(stats.totalValue / 1000).toFixed(0)}K</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-gray-600">Total Quantity</span>
            </div>
            <span className="text-sm font-bold text-purple-600">{stats.totalQuantity.toLocaleString()}</span>
          </div>

          {/* Enhanced Status Filter Pills */}
          <div className="pt-3 border-t border-gray-200">
            <p className="text-xs font-semibold text-gray-700 mb-2">Filter by Status</p>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => onFilterStatusChange('all')}
                className={`px-2.5 py-1 text-xs rounded-full font-medium transition-all ${
                  filterStatus === 'all'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All ({stats.totalPOs})
              </button>
              {Object.entries(stats.byStatus).map(([status, count]) => {
                const color = getStatusColor(status)
                const isActive = filterStatus === status
                return (
                  <button
                    key={status}
                    onClick={() => onFilterStatusChange(status)}
                    className={`px-2.5 py-1 text-xs rounded-full font-medium transition-all ${
                      isActive
                        ? 'text-white shadow-sm'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    style={isActive ? { backgroundColor: color } : undefined}
                  >
                    {status} ({count})
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Selected PO Detail Panel - Left Side */}
      {selectedPO && (
        <div className="absolute top-4 left-4 z-10 w-96">
          <Card className="bg-white/95 backdrop-blur-sm shadow-lg border border-gray-100 rounded-xl">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{selectedPO.poNumber}</h3>
                  <p className="text-sm text-gray-600">{selectedPO.supplier}</p>
                  {selectedPO.location?.destination && (
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {selectedPO.location.destination.locationName}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => onPOSelect(null)}
                  className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Status</span>
                  <span 
                    className="px-2.5 py-1 text-xs font-semibold rounded-full"
                    style={{ 
                      backgroundColor: `${getStatusColor(selectedPO.status)}20`,
                      color: getStatusColor(selectedPO.status)
                    }}
                  >
                    {selectedPO.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Value</span>
                  <span className="text-lg font-bold text-green-600">
                    ${(selectedPO.totalValue / 1000).toFixed(1)}K
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="bg-gray-50 p-2 rounded-lg">
                  <p className="text-xs text-gray-600">Quantity</p>
                  <p className="text-sm font-semibold text-gray-900">{selectedPO.quantity.toLocaleString()}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg">
                  <p className="text-xs text-gray-600">Items</p>
                  <p className="text-sm font-semibold text-gray-900">{selectedPO.items.length} SKUs</p>
                </div>
              </div>

              <div className="text-xs text-gray-600 space-y-1 mb-3">
                <div className="flex justify-between">
                  <span>Created:</span>
                  <span className="font-medium text-gray-900">{new Date(selectedPO.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>ETA:</span>
                  <span className="font-medium text-gray-900">{new Date(selectedPO.eta).toLocaleDateString()}</span>
                </div>
              </div>

              {selectedPO.location?.origin && selectedPO.location?.destination && (
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-700 mb-2">Route</p>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="flex-1">
                      <p className="text-gray-600">From</p>
                      <p className="font-medium text-gray-900">{selectedPO.location.origin.locationName}</p>
                    </div>
                    <div className="text-gray-400">→</div>
                    <div className="flex-1 text-right">
                      <p className="text-gray-600">To</p>
                      <p className="font-medium text-gray-900">{selectedPO.location.destination.locationName}</p>
                    </div>
                  </div>
                </div>
              )}

              {relatedShipment && (
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1">
                    <Ship className="w-3 h-3" />
                    Shipment Details
                  </p>
                  <div className="space-y-2">
                    <div className="bg-blue-50 p-2 rounded-lg">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-gray-600">Shipment #</span>
                        <span className="font-semibold text-blue-600">{relatedShipment.shipmentNumber}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-600">
                        <Container className="w-3 h-3" />
                        <span>{relatedShipment.containerNo}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="text-gray-600">Vessel</p>
                        <p className="font-medium text-gray-900 truncate" title={relatedShipment.vessel}>{relatedShipment.vessel}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Voyage</p>
                        <p className="font-medium text-gray-900">{relatedShipment.voyage}</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-2 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Status</p>
                      <p className="text-xs font-semibold text-cyan-600">{relatedShipment.currentStatus}</p>
                    </div>
                    <div className="text-xs">
                      <p className="text-gray-600">ETD - ETA</p>
                      <p className="font-medium text-gray-900">
                        {new Date(relatedShipment.route.etd).toLocaleDateString()} - {new Date(relatedShipment.route.eta).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Collapsible PO List Panel - Bottom */}
      <div
        className="absolute left-4 right-4 z-10 transition-all duration-300 ease-in-out"
        style={{ bottom: poListCollapsed ? '-8px' : '16px' }}
      >
        <Card className="bg-white/95 backdrop-blur-sm shadow-lg border border-gray-100 rounded-xl overflow-hidden">
          {/* Clickable header — always visible */}
          <button
            onClick={() => setPOListCollapsed(!poListCollapsed)}
            className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-gray-50/80 transition-colors cursor-pointer select-none"
          >
            <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
              <Package className="w-4 h-4 text-blue-600" />
              Purchase Orders ({typeFilteredPOs.length})
            </h3>
            <div className="flex items-center gap-3">
              {searchQuery && !poListCollapsed && (
                <span className="text-xs text-gray-500">
                  Filtered: {typeFilteredPOs.length} of {stats.totalPOs}
                </span>
              )}
              {!poListCollapsed && (
                <div className="flex items-center gap-1 text-xs" onClick={(e) => e.stopPropagation()}>
                  <ArrowUpDown className="w-3 h-3 text-gray-400" />
                  {(['date', 'value', 'qty'] as const).map((s) => (
                    <span
                      key={s}
                      role="button"
                      onClick={() => setSortBy(s)}
                      className={`px-2 py-0.5 rounded-md transition-colors capitalize cursor-pointer ${
                        sortBy === s ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-500 hover:bg-gray-100'
                      }`}
                    >
                      {s === 'qty' ? 'Qty' : s === 'date' ? 'Date' : 'Value'}
                    </span>
                  ))}
                </div>
              )}
              <ChevronDown
                className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${poListCollapsed ? 'rotate-180' : ''}`}
              />
            </div>
          </button>

          {/* Collapsible body */}
          <div
            className="transition-all duration-300 ease-in-out overflow-hidden"
            style={{
              maxHeight: poListCollapsed ? '0px' : '220px',
              opacity: poListCollapsed ? 0 : 1,
            }}
          >
            <div className="px-4 pb-4">
              {/* Scrollable cards with navigation arrows */}
              <div className="relative group">
                {canScrollLeft && (
                  <button
                    onClick={() => scrollCards('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-10 w-8 h-8 bg-white rounded-full shadow-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                )}
                {canScrollRight && (
                  <button
                    onClick={() => scrollCards('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-10 w-8 h-8 bg-white rounded-full shadow-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}

                <div
                  ref={scrollRef}
                  className="overflow-x-auto scrollbar-hide"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  <div className="flex gap-3 pb-1">
                    {sortedPOs.length === 0 ? (
                      <div className="w-full text-center py-6 text-sm text-gray-500">
                        No POs found matching your criteria
                      </div>
                    ) : (
                      sortedPOs.map((po) => {
                        const isSelected = po.id === selectedPOId
                        const statusColor = getStatusColor(po.status)
                        const shipment = getRelatedShipment(po)

                        return (
                          <div
                            key={po.id}
                            onClick={() => onPOSelect(po.id)}
                            className={`flex-shrink-0 w-56 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                              isSelected
                                ? 'border-2 border-blue-500 bg-blue-50 shadow-md scale-[1.02]'
                                : 'border border-gray-200 bg-white hover:border-blue-300 hover:shadow-md hover:-translate-y-0.5'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <p className="text-sm font-bold text-gray-900 truncate flex-1">{po.poNumber}</p>
                              <span
                                className="px-2 py-0.5 text-[10px] font-semibold rounded-full flex-shrink-0 ml-2"
                                style={{
                                  backgroundColor: `${statusColor}18`,
                                  color: statusColor,
                                }}
                              >
                                {po.status}
                              </span>
                            </div>

                            <p className="text-xs text-gray-500 truncate mb-2">{po.supplier}</p>

                            <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                              <div>
                                <p className="text-gray-400 text-[10px] uppercase tracking-wide">Value</p>
                                <p className="font-semibold text-gray-900">${(po.totalValue / 1000).toFixed(1)}K</p>
                              </div>
                              <div className="text-right">
                                <p className="text-gray-400 text-[10px] uppercase tracking-wide">Qty</p>
                                <p className="font-semibold text-gray-900">{po.quantity.toLocaleString()}</p>
                              </div>
                            </div>

                            {shipment && (
                              <div className="pt-2 border-t border-gray-100">
                                <div className="flex items-center gap-1 text-[11px] text-gray-500">
                                  <Container className="w-3 h-3 flex-shrink-0" />
                                  <span className="truncate">{shipment.containerNo}</span>
                                </div>
                              </div>
                            )}

                            {po.location?.destination && (
                              <div className={`${shipment ? 'mt-1' : 'pt-2 border-t border-gray-100'} flex items-center gap-1 text-[11px] text-gray-500`}>
                                <MapPin className="w-3 h-3 flex-shrink-0" />
                                <span className="truncate">{po.location.destination.locationName}</span>
                              </div>
                            )}
                          </div>
                        )
                      })
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
