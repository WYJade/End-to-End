import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { 
  X, ZoomIn, ZoomOut, Search, RotateCcw, Flame, 
  BarChart3, Truck, MapPin, Layers, 
  Clock, Activity, Target 
} from 'lucide-react'
import type { SmallParcelOrder, SmallParcelFilters, SmallParcelDashboardData } from '../types/smallParcel'
import { SmallParcelPanel } from './SmallParcelPanel'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

// Business perspective type definition
export type BusinessPerspective = 'operations' | 'fulfillment' | 'coverage'

// Business perspective configuration
const businessPerspectiveConfig = {
  operations: {
    id: 'operations' as BusinessPerspective,
    name: 'Operations Overview',
    description: 'Order density analysis, regional trends, carrier distribution',
    icon: BarChart3,
    color: 'bg-purple-500',
    primaryColor: '#8b5cf6'
  },
  fulfillment: {
    id: 'fulfillment' as BusinessPerspective,
    name: 'Fulfillment Progress',
    description: 'Real-time status tracking, exception monitoring, SLA analysis',
    icon: Truck,
    color: 'bg-blue-500',
    primaryColor: '#3b82f6'
  },
  coverage: {
    id: 'coverage' as BusinessPerspective,
    name: 'Warehouse Coverage',
    description: 'Coverage analysis, optimal shipping recommendations',
    icon: MapPin,
    color: 'bg-green-500',
    primaryColor: '#10b981'
  }
}

// Get order status color
const getStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    'picked_up': '#10b981',
    'in_transit': '#3b82f6',
    'out_for_delivery': '#f59e0b',
    'delivered': '#059669',
    'exception': '#dc2626',
    'pending': '#6b7280'
  }
  return colorMap[status] || '#6b7280'
}

const statusLabels = {
  'picked_up': 'Picked Up',
  'in_transit': 'In Transit',
  'out_for_delivery': 'Out for Delivery',
  'delivered': 'Delivered',
  'exception': 'Exception',
  'pending': 'Pending'
}

interface SmallParcelUnifiedMapViewProps {
  orders: SmallParcelOrder[]
  selectedOrder: SmallParcelOrder | null
  onOrderSelect: (order: SmallParcelOrder | null) => void
  searchQuery?: string
  onSearchChange?: (query: string) => void
  filters?: SmallParcelFilters
  onFiltersChange?: (filters: SmallParcelFilters) => void
  availableCarriers?: string[]
  availableWarehouses?: string[]
  dashboardData: SmallParcelDashboardData
}

export function SmallParcelUnifiedMapView({
  orders,
  selectedOrder,
  onOrderSelect,
  searchQuery = '',
  onSearchChange,
  filters,
  onFiltersChange,
  availableCarriers = [],
  availableWarehouses = [],
  dashboardData,
}: SmallParcelUnifiedMapViewProps) {
  // Map state
  const [position, setPosition] = useState({ coordinates: [-98, 39] as [number, number], zoom: 3 })
  const mapRef = useRef<HTMLDivElement>(null)

  // Business perspective state
  const [currentPerspective, setCurrentPerspective] = useState<BusinessPerspective>('operations')
  
  // Display control state
  const [showHeatmap, setShowHeatmap] = useState(true)
  const [showStatistics, setShowStatistics] = useState(true)
  const [showStatusLegend, setShowStatusLegend] = useState(true)
  const [showCoverageZones, setShowCoverageZones] = useState(false) // Default to false for cleaner look

  // Time range state
  const [timeRange] = useState(() => {
    const now = new Date()
    const thirtyDaysAgo = new Date(now)
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
    return {
      start: thirtyDaysAgo,
      end: now,
    }
  })

  // Filter orders by time range
  const filteredOrdersByTime = useMemo(() => {
    return orders.filter(order => {
      const orderDate = new Date(order.orderDate)
      return orderDate >= timeRange.start && orderDate <= timeRange.end
    })
  }, [orders, timeRange])

  // Calculate heatmap data (Operations Overview perspective)
  const heatmapData = useMemo(() => {
    if (currentPerspective !== 'operations' || !showHeatmap) return []
    
    const heatmapPoints: Array<{
      coordinates: [number, number]
      intensity: number
      orderCount: number
      city: string
      revenue: number
    }> = []
    
    const locationMap = new Map<string, { 
      coordinates: [number, number], 
      orders: SmallParcelOrder[], 
      city: string,
      revenue: number
    }>()
    
    filteredOrdersByTime.forEach(order => {
      const dest = order.destination
      if (dest?.coordinates) {
        const key = `${Math.round(dest.coordinates[0] * 100) / 100},${Math.round(dest.coordinates[1] * 100) / 100}`
        
        if (!locationMap.has(key)) {
          locationMap.set(key, {
            coordinates: dest.coordinates,
            orders: [],
            city: `${dest.city}, ${dest.state}`,
            revenue: 0
          })
        }
        
        const location = locationMap.get(key)!
        location.orders.push(order)
        location.revenue += order.shippingCost
      }
    })
    
    const maxOrders = Math.max(...Array.from(locationMap.values()).map(loc => loc.orders.length))
    
    locationMap.forEach((location) => {
      heatmapPoints.push({
        coordinates: location.coordinates,
        intensity: location.orders.length / maxOrders,
        orderCount: location.orders.length,
        city: location.city,
        revenue: location.revenue
      })
    })
    
    return heatmapPoints
  }, [filteredOrdersByTime, showHeatmap, currentPerspective])

  // Calculate operations statistics
  const operationsStats = useMemo(() => {
    const totalOrders = filteredOrdersByTime.length
    const totalRevenue = filteredOrdersByTime.reduce((sum, order) => sum + order.shippingCost, 0)
    const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0
    
    // Carrier analysis
    const carrierStats = filteredOrdersByTime.reduce((acc, order) => {
      if (!acc[order.carrier]) {
        acc[order.carrier] = { orders: 0, revenue: 0 }
      }
      acc[order.carrier].orders += 1
      acc[order.carrier].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { orders: number, revenue: number }>)
    
    const topCarrier = Object.entries(carrierStats).sort((a, b) => b[1].orders - a[1].orders)[0]?.[0] || 'N/A'
    
    // Regional analysis
    const regionStats = filteredOrdersByTime.reduce((acc, order) => {
      const region = order.destination.state
      if (!acc[region]) {
        acc[region] = { orders: 0, revenue: 0 }
      }
      acc[region].orders += 1
      acc[region].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { orders: number, revenue: number }>)
    
    const topRegion = Object.entries(regionStats).sort((a, b) => b[1].orders - a[1].orders)[0]?.[0] || 'N/A'
    
    return {
      totalOrders,
      totalRevenue: Math.round(totalRevenue),
      avgOrderValue,
      topCarrier,
      topRegion
    }
  }, [filteredOrdersByTime])

  // Calculate fulfillment statistics
  const fulfillmentStats = useMemo(() => {
    const statusCounts = filteredOrdersByTime.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    
    const totalOrders = filteredOrdersByTime.length
    const deliveredCount = statusCounts['delivered'] || 0
    const exceptionCount = statusCounts['exception'] || 0
    const onTimeRate = totalOrders > 0 ? Math.round((deliveredCount / totalOrders) * 100) : 0
    const exceptionRate = totalOrders > 0 ? Math.round((exceptionCount / totalOrders) * 100) : 0
    
    return {
      totalOrders,
      deliveredCount,
      exceptionCount,
      onTimeRate,
      exceptionRate,
      statusCounts
    }
  }, [filteredOrdersByTime])

  // Calculate warehouse coverage analysis
  const warehouseCoverageAnalysis = useMemo(() => {
    return dashboardData.fulfillmentData.warehouses.map(warehouse => {
      const warehouseOrders = filteredOrdersByTime.filter(order => 
        order.origin.warehouseId === warehouse.id
      )
      
      return {
        ...warehouse,
        orderCount: warehouseOrders.length,
        revenue: warehouseOrders.reduce((sum, order) => sum + order.shippingCost, 0),
        avgDistance: 500, // Mock data
        twoDayRadius: 300, // Mock data
        threeDayRadius: 600, // Mock data
        coverage: 85 // Mock data
      }
    })
  }, [dashboardData.fulfillmentData.warehouses, filteredOrdersByTime])

  // Zoom controls
  const handleZoomIn = useCallback(() => {
    setPosition(pos => ({
      ...pos,
      zoom: Math.min(pos.zoom * 1.4, 10)
    }))
  }, [])

  const handleZoomOut = useCallback(() => {
    setPosition(pos => ({
      ...pos,
      zoom: Math.max(pos.zoom / 1.4, 0.5)
    }))
  }, [])

  const handleResetZoom = useCallback(() => {
    setPosition({ coordinates: [-98, 39], zoom: 3 })
  }, [])

  // Handle map movement
  const handleMoveEnd = useCallback((position: any) => {
    setPosition(position)
  }, [])

  // Handle mouse wheel zoom
  useEffect(() => {
    const mapElement = mapRef.current
    if (!mapElement) return

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      event.stopPropagation()
      
      const delta = event.deltaY
      
      setPosition(pos => {
        if (delta < 0) {
          return { ...pos, zoom: Math.min(pos.zoom * 1.15, 10) }
        } else {
          return { ...pos, zoom: Math.max(pos.zoom / 1.15, 0.5) }
        }
      })
    }

    mapElement.addEventListener('wheel', handleWheel, { passive: false })
    
    return () => {
      mapElement.removeEventListener('wheel', handleWheel)
    }
  }, [])

  return (
    <div className="w-full h-full relative bg-gradient-to-br from-slate-50 to-blue-50" ref={mapRef}>
      {/* Business Perspective Switcher - Enhanced Design */}
      <div className="absolute top-6 left-6 z-20 bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
            <h2 className="text-sm font-bold text-gray-900 tracking-wide">BUSINESS PERSPECTIVE</h2>
          </div>
          <div className="w-px h-6 bg-gray-200"></div>
          <div className="flex items-center space-x-2">
            {Object.values(businessPerspectiveConfig).map((config) => {
              const Icon = config.icon
              const isActive = currentPerspective === config.id
              
              return (
                <button
                  key={config.id}
                  onClick={() => setCurrentPerspective(config.id)}
                  className={`group flex items-center space-x-2 px-4 py-2.5 rounded-xl transition-all duration-300 text-sm font-medium ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg scale-105'
                      : 'bg-gray-50/80 border border-gray-200/50 text-gray-600 hover:bg-white hover:shadow-md hover:scale-102'
                  }`}
                  title={config.description}
                >
                  <div className={`w-5 h-5 rounded-lg flex items-center justify-center transition-all ${
                    isActive ? 'bg-white/20' : 'bg-gray-100 group-hover:bg-gray-200'
                  }`}>
                    <Icon className={`w-3 h-3 ${isActive ? 'text-white' : 'text-gray-600'}`} />
                  </div>
                  <span className="whitespace-nowrap">{config.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Search and Filter Panel - Enhanced Design */}
      {(onSearchChange || onFiltersChange) && (
        <div className="absolute top-24 left-6 z-10 bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-4 flex flex-wrap items-center gap-4">
          {onSearchChange && (
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="text"
                placeholder="Search tracking#, order#, customer..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-12 pr-4 py-3 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 text-sm w-96 bg-white/80 transition-all hover:bg-white hover:shadow-sm placeholder-gray-400"
              />
            </div>
          )}
          {onFiltersChange && filters && (
            <div className="flex items-center gap-3">
              <select
                value={filters.carriers.length === 1 ? filters.carriers[0] : 'all'}
                onChange={(e) => onFiltersChange({ 
                  ...filters, 
                  carriers: e.target.value === 'all' ? [] : [e.target.value] 
                })}
                className="px-4 py-3 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 text-sm bg-white/80 hover:bg-white transition-all cursor-pointer hover:shadow-sm"
              >
                <option value="all">All Carriers</option>
                {availableCarriers.map(carrier => (
                  <option key={carrier} value={carrier}>{carrier}</option>
                ))}
              </select>
              {availableWarehouses.length > 0 && (
                <select
                  value={filters.warehouses.length === 1 ? filters.warehouses[0] : 'all'}
                  onChange={(e) => onFiltersChange({ 
                    ...filters, 
                    warehouses: e.target.value === 'all' ? [] : [e.target.value] 
                  })}
                  className="px-4 py-3 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 text-sm bg-white/80 hover:bg-white transition-all cursor-pointer hover:shadow-sm min-w-[180px]"
                >
                  <option value="all">All Warehouses</option>
                  {availableWarehouses.map(warehouse => (
                    <option key={warehouse} value={warehouse}>{warehouse}</option>
                  ))}
                </select>
              )}
            </div>
          )}
        </div>
      )}

      {/* Statistics Panel - Enhanced Design with Dynamic Content */}
      {showStatistics && (
        <div className="absolute top-44 left-6 z-10 bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-5 min-w-[280px]">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${
                currentPerspective === 'operations' ? 'from-purple-500 to-purple-600' :
                currentPerspective === 'fulfillment' ? 'from-blue-500 to-blue-600' :
                'from-green-500 to-green-600'
              }`}>
                {currentPerspective === 'operations' && <Layers className="w-5 h-5 text-white" />}
                {currentPerspective === 'fulfillment' && <Activity className="w-5 h-5 text-white" />}
                {currentPerspective === 'coverage' && <Target className="w-5 h-5 text-white" />}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">
                  {currentPerspective === 'operations' && 'Operations Metrics'}
                  {currentPerspective === 'fulfillment' && 'Fulfillment Metrics'}
                  {currentPerspective === 'coverage' && 'Coverage Metrics'}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {businessPerspectiveConfig[currentPerspective].description}
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowStatistics(false)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors group"
              title="Close Statistics"
            >
              <X className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
            </button>
          </div>
          
          <div className="space-y-4 text-sm">
            {currentPerspective === 'operations' && (
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                  <span className="text-gray-700 font-semibold">Total Orders</span>
                  <span className="font-bold text-xl text-gray-900">{operationsStats.totalOrders.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Total Revenue</span>
                  <span className="font-bold text-green-700">${operationsStats.totalRevenue.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Avg Order Value</span>
                  <span className="font-bold text-blue-700">${operationsStats.avgOrderValue}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Top Carrier</span>
                  <span className="font-bold text-purple-700">{operationsStats.topCarrier}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Top Region</span>
                  <span className="font-bold text-orange-700">{operationsStats.topRegion}</span>
                </div>
              </div>
            )}
            
            {currentPerspective === 'fulfillment' && (
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                  <span className="text-gray-700 font-semibold">Total Orders</span>
                  <span className="font-bold text-xl text-gray-900">{fulfillmentStats.totalOrders.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Delivered</span>
                  <span className="font-bold text-green-700">{fulfillmentStats.deliveredCount}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-red-50 to-rose-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Exceptions</span>
                  <span className="font-bold text-red-700">{fulfillmentStats.exceptionCount}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                  <span className="text-gray-700 font-medium">On-Time Rate</span>
                  <span className="font-bold text-blue-700">{fulfillmentStats.onTimeRate}%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Exception Rate</span>
                  <span className="font-bold text-orange-700">{fulfillmentStats.exceptionRate}%</span>
                </div>
              </div>
            )}
            
            {currentPerspective === 'coverage' && (
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                  <span className="text-gray-700 font-semibold">Warehouses</span>
                  <span className="font-bold text-xl text-gray-900">{warehouseCoverageAnalysis.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Avg Coverage</span>
                  <span className="font-bold text-green-700">
                    {Math.round(warehouseCoverageAnalysis.reduce((sum, w) => sum + w.coverage, 0) / warehouseCoverageAnalysis.length)}%
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Top Warehouse</span>
                  <span className="font-bold text-blue-700">
                    {warehouseCoverageAnalysis.sort((a, b) => b.orderCount - a.orderCount)[0]?.name.split(' ')[0] || 'N/A'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl">
                  <span className="text-gray-700 font-medium">2-Day Coverage</span>
                  <span className="font-bold text-purple-700">78%</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Zoom Controls - Enhanced Design with Coverage Toggle */}
      <div className="absolute top-6 right-6 z-10 flex flex-col gap-1 bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-2">
        <button
          onClick={handleZoomIn}
          className="p-3 bg-transparent rounded-xl text-gray-600 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white transition-all duration-300 flex items-center justify-center group active:scale-95 hover:shadow-lg"
          title="Zoom In"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        <button
          onClick={handleZoomOut}
          className="p-3 bg-transparent rounded-xl text-gray-600 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white transition-all duration-300 flex items-center justify-center group active:scale-95 hover:shadow-lg"
          title="Zoom Out"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        <button
          onClick={handleResetZoom}
          className="p-3 bg-transparent rounded-xl text-gray-600 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white transition-all duration-300 flex items-center justify-center group active:scale-95 hover:shadow-lg"
          title="Reset View"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        <button
          onClick={() => setShowHeatmap(!showHeatmap)}
          className={`p-3 rounded-xl transition-all duration-300 flex items-center justify-center group active:scale-95 hover:shadow-lg ${
            showHeatmap 
              ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg' 
              : 'bg-transparent text-gray-600 hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 hover:text-white'
          }`}
          title={showHeatmap ? "Hide Heatmap" : "Show Heatmap"}
        >
          <Flame className="w-5 h-5" />
        </button>
        
        {/* Coverage zones toggle - only show for coverage perspective */}
        {currentPerspective === 'coverage' && (
          <>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
            <button
              onClick={() => setShowCoverageZones(!showCoverageZones)}
              className={`p-3 rounded-xl transition-all duration-300 flex items-center justify-center group active:scale-95 hover:shadow-lg ${
                showCoverageZones 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg' 
                  : 'bg-transparent text-gray-600 hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-500 hover:text-white'
              }`}
              title={showCoverageZones ? "Hide Coverage Zones" : "Show Coverage Zones"}
            >
              <Layers className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Map */}
      {/* Map */}
      <div 
        className="w-full h-full relative overflow-hidden"
        style={{ cursor: 'grab' }}
      >
        <ComposableMap
          projection="geoMercator"
          className="w-full h-full"
          style={{ outline: 'none' }}
        >
          <ZoomableGroup
            center={position.coordinates}
            zoom={position.zoom}
            onMoveEnd={handleMoveEnd}
            translateExtent={[[-1000, -500], [1000, 500]]}
          >
            {/* Enhanced Gradient definitions */}
            <defs>
              <radialGradient id="operationsHeatmapGradient">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8" />
                <stop offset="30%" stopColor="#a78bfa" stopOpacity="0.6" />
                <stop offset="70%" stopColor="#c4b5fd" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.2" />
              </radialGradient>
              <radialGradient id="fulfillmentHeatmapGradient">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                <stop offset="30%" stopColor="#60a5fa" stopOpacity="0.6" />
                <stop offset="70%" stopColor="#93c5fd" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.2" />
              </radialGradient>
              <radialGradient id="coverageGradient">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
                <stop offset="30%" stopColor="#34d399" stopOpacity="0.4" />
                <stop offset="70%" stopColor="#6ee7b7" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#d1fae5" stopOpacity="0.1" />
              </radialGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge> 
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            <Geographies geography={geoUrl}>
              {({ geographies }: { geographies: any[] }) =>
                geographies.map((geo: any) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#f8fafc"
                    stroke="#e2e8f0"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: 'none' },
                      hover: { fill: '#f1f5f9', outline: 'none', transition: 'fill 0.3s ease' },
                      pressed: { outline: 'none' },
                    }}
                  />
                ))
              }
            </Geographies>

            {/* Operations Overview - Refined Heatmap with better visual hierarchy */}
            {currentPerspective === 'operations' && showHeatmap && heatmapData.map((point, index) => {
              const baseRadius = Math.max(4, Math.min(16, point.intensity * 16))
              const opacity = Math.max(0.4, Math.min(0.8, point.intensity * 0.8))
              
              return (
                <Marker key={`heatmap-${index}`} coordinates={point.coordinates}>
                  <g>
                    {/* Outer glow ring */}
                    <circle
                      cx={0}
                      cy={0}
                      r={baseRadius + 4}
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth={1}
                      strokeOpacity={opacity * 0.3}
                      className="animate-pulse"
                    />
                    
                    {/* Main heatmap circle */}
                    <circle
                      cx={0}
                      cy={0}
                      r={baseRadius}
                      fill="url(#operationsHeatmapGradient)"
                      opacity={opacity * 0.7}
                    />
                    
                    {/* Inner core */}
                    <circle
                      cx={0}
                      cy={0}
                      r={baseRadius * 0.5}
                      fill="#8b5cf6"
                      opacity={opacity}
                    />
                    
                    {/* Order count label for significant clusters */}
                    {point.orderCount > 8 && (
                      <text
                        textAnchor="middle"
                        y={3}
                        className="text-xs font-bold fill-white"
                        style={{ 
                          fontSize: '10px', 
                          textShadow: '0 1px 2px rgba(0,0,0,0.8)',
                          pointerEvents: 'none'
                        }}
                      >
                        {point.orderCount}
                      </text>
                    )}
                    
                    {/* Revenue indicator for high-value clusters */}
                    {point.revenue > 1000 && (
                      <circle
                        cx={0}
                        cy={0}
                        r={baseRadius + 2}
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth={2}
                        strokeOpacity={0.6}
                        strokeDasharray="3,3"
                      />
                    )}
                  </g>
                </Marker>
              )
            })}

            {/* Fulfillment Progress - Refined status markers with better UX */}
            {currentPerspective === 'fulfillment' && filteredOrdersByTime.slice(0, 200).map((order) => {
              const statusColor = getStatusColor(order.status)
              const isException = order.status === 'exception'
              const isDelivered = order.status === 'delivered'
              
              return (
                <Marker 
                  key={order.orderId} 
                  coordinates={order.destination.coordinates}
                  onClick={() => onOrderSelect(order)}
                >
                  <g style={{ cursor: 'pointer' }}>
                    {/* Status indicator circle */}
                    <circle
                      r={isException ? 8 : isDelivered ? 6 : 5}
                      fill={statusColor}
                      stroke="#ffffff"
                      strokeWidth={2}
                      opacity={0.9}
                      className={isException ? 'animate-pulse' : ''}
                    />
                    
                    {/* Exception warning ring */}
                    {isException && (
                      <circle
                        r={14}
                        fill="none"
                        stroke="#dc2626"
                        strokeWidth={2}
                        strokeDasharray="4,4"
                        opacity={0.8}
                      >
                        <animate attributeName="r" values="14;18;14" dur="2s" repeatCount="indefinite"/>
                        <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2s" repeatCount="indefinite"/>
                      </circle>
                    )}
                    
                    {/* Delivered success indicator */}
                    {isDelivered && (
                      <circle
                        r={10}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth={1.5}
                        strokeOpacity={0.6}
                        strokeDasharray="2,2"
                      />
                    )}
                    
                    {/* In transit movement indicator */}
                    {order.status === 'in_transit' && (
                      <circle
                        r={8}
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth={1}
                        strokeOpacity={0.5}
                        strokeDasharray="1,1"
                        className="animate-spin"
                        style={{ animationDuration: '3s' }}
                      />
                    )}
                  </g>
                </Marker>
              )
            })}

            {/* Warehouse Coverage - Redesigned with subtle and elegant approach */}
            {currentPerspective === 'coverage' && showCoverageZones && warehouseCoverageAnalysis.map((warehouse) => (
              <g key={`coverage-${warehouse.id}`}>
                {/* Subtle 2-day delivery zone - dotted circle outline only */}
                <Marker coordinates={warehouse.coordinates}>
                  <circle
                    r={Math.min(warehouse.twoDayRadius / 45, 100)}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth={2}
                    strokeOpacity={0.6}
                    strokeDasharray="8,4"
                    className="animate-pulse"
                  />
                </Marker>
                
                {/* 3-day delivery zone - thinner dashed line */}
                <Marker coordinates={warehouse.coordinates}>
                  <circle
                    r={Math.min(warehouse.threeDayRadius / 45, 140)}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth={1.5}
                    strokeOpacity={0.4}
                    strokeDasharray="12,6"
                  />
                </Marker>
                
                {/* Coverage strength indicators - small dots around warehouse */}
                {[0, 60, 120, 180, 240, 300].map((angle, idx) => {
                  const distance = 25 + (warehouse.coverage / 100) * 15
                  const x = Math.cos((angle * Math.PI) / 180) * distance
                  const y = Math.sin((angle * Math.PI) / 180) * distance
                  return (
                    <Marker key={`indicator-${idx}`} coordinates={warehouse.coordinates}>
                      <circle
                        cx={x}
                        cy={y}
                        r={2 + (warehouse.coverage / 100) * 2}
                        fill="#10b981"
                        opacity={0.7}
                        className="animate-pulse"
                        style={{ animationDelay: `${idx * 0.2}s` }}
                      />
                    </Marker>
                  )
                })}
                
                {/* Coverage percentage arc */}
                <Marker coordinates={warehouse.coordinates}>
                  <g>
                    <circle
                      r={18}
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth={3}
                      opacity={0.3}
                    />
                    <circle
                      r={18}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth={3}
                      strokeDasharray={`${(warehouse.coverage / 100) * 113} 113`}
                      strokeDashoffset="28.25"
                      opacity={0.8}
                      transform="rotate(-90)"
                    />
                  </g>
                </Marker>
              </g>
            ))}

            {/* Enhanced Warehouse markers with better visual hierarchy */}
            {dashboardData.fulfillmentData.warehouses.map((warehouse) => {
              const warehouseData = warehouseCoverageAnalysis.find(w => w.id === warehouse.id)
              const orderCount = warehouseData?.orderCount || 0
              const isHighVolume = orderCount > 50
              
              return (
                <Marker key={warehouse.id} coordinates={warehouse.coordinates}>
                  <g>
                    {/* Warehouse base */}
                    <rect
                      x={-14}
                      y={-14}
                      width={28}
                      height={28}
                      fill={businessPerspectiveConfig[currentPerspective].primaryColor}
                      stroke="#ffffff"
                      strokeWidth={3}
                      rx={6}
                      opacity={0.9}
                      filter="url(#glow)"
                    />
                    
                    {/* High volume indicator */}
                    {isHighVolume && (
                      <circle
                        cx={0}
                        cy={0}
                        r={20}
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth={2}
                        strokeOpacity={0.7}
                        strokeDasharray="6,3"
                        className="animate-pulse"
                      />
                    )}
                    
                    {/* Warehouse icon */}
                    <rect
                      x={-6}
                      y={-6}
                      width={12}
                      height={12}
                      fill="#ffffff"
                      rx={2}
                      opacity={0.9}
                    />
                    
                    {/* Warehouse label */}
                    <text
                      textAnchor="middle"
                      y={-22}
                      className="text-xs font-bold fill-gray-800"
                      style={{ 
                        textShadow: '0 1px 3px rgba(255,255,255,0.9)',
                        pointerEvents: 'none'
                      }}
                    >
                      {warehouse.name.split(' ')[0]}
                    </text>
                    
                    {/* Order count badge for coverage perspective */}
                    {currentPerspective === 'coverage' && orderCount > 0 && (
                      <g>
                        <circle
                          cx={12}
                          cy={-12}
                          r={8}
                          fill="#dc2626"
                          stroke="#ffffff"
                          strokeWidth={2}
                        />
                        <text
                          x={12}
                          y={-8}
                          textAnchor="middle"
                          className="text-xs font-bold fill-white"
                          style={{ fontSize: '9px' }}
                        >
                          {orderCount > 99 ? '99+' : orderCount}
                        </text>
                      </g>
                    )}
                  </g>
                </Marker>
              )
            })}

          </ZoomableGroup>
        </ComposableMap>
      </div>

      {/* Status Legend - Enhanced Design for Fulfillment perspective */}
      {currentPerspective === 'fulfillment' && showStatusLegend && (
        <div className="absolute bottom-6 left-6 z-10 bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-5 min-w-[240px]">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-base">Order Status</h4>
                <p className="text-xs text-gray-500 mt-0.5">Real-time tracking status</p>
              </div>
            </div>
            <button
              onClick={() => setShowStatusLegend(false)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors group"
              title="Close Legend"
            >
              <X className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
            </button>
          </div>
          <div className="space-y-3 text-sm">
            {Object.entries(statusLabels).map(([status, label]) => (
              <div key={status} className="flex items-center justify-between p-3 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-5 h-5 rounded-full border-2 border-white shadow-lg flex-shrink-0" 
                    style={{ backgroundColor: getStatusColor(status) }} 
                  />
                  <span className="text-gray-700 font-medium">{label}</span>
                </div>
                <span className="text-gray-500 font-semibold bg-white px-2 py-1 rounded-lg">
                  {fulfillmentStats.statusCounts[status] || 0}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detail Panel - Enhanced Design */}
      {selectedOrder && (
        <div className="absolute bottom-6 right-6 z-10 max-w-md animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20">
            <SmallParcelPanel
              order={selectedOrder}
              onClose={() => onOrderSelect(null)}
            />
          </div>
        </div>
      )}

      {/* Zoom level indicator - Enhanced Design */}
      <div className="absolute bottom-6 right-6 z-10 bg-gray-900/90 backdrop-blur-sm text-white text-xs px-4 py-2 rounded-xl font-medium">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          Zoom: {position.zoom.toFixed(1)}x
        </div>
      </div>
    </div>
  )
}