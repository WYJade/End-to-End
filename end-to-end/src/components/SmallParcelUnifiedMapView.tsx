import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { 
  X, ZoomIn, ZoomOut, Search, RotateCcw, Flame, 
  BarChart3, Truck, MapPin, Layers, 
  Clock, Activity, Target, TrendingUp, Package, 
  DollarSign, CheckCircle2, AlertTriangle
} from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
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
  currentPerspective: BusinessPerspective
  onPerspectiveChange: (perspective: BusinessPerspective) => void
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
  currentPerspective,
  onPerspectiveChange,
}: SmallParcelUnifiedMapViewProps) {
  // Map state
  const [position, setPosition] = useState({ coordinates: [-98, 39] as [number, number], zoom: 3 })
  const mapRef = useRef<HTMLDivElement>(null)
  
  // Display control state
  const [showHeatmap, setShowHeatmap] = useState(true) // 默认打开热力图
  const [showStatistics, setShowStatistics] = useState(false)
  const [showStatusLegend, setShowStatusLegend] = useState(false)
  const [showCoverageZones, setShowCoverageZones] = useState(true) // 默认打开覆盖区域
  const [selectedWarehouse, setSelectedWarehouse] = useState<string | null>(null)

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

  // Chart data for Operations - Daily trend
  const operationsTrendData = useMemo(() => {
    const dailyStats = filteredOrdersByTime.reduce((acc, order) => {
      const date = new Date(order.orderDate).toISOString().split('T')[0]
      if (!acc[date]) {
        acc[date] = { date, orders: 0, revenue: 0 }
      }
      acc[date].orders += 1
      acc[date].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { date: string, orders: number, revenue: number }>)

    return Object.values(dailyStats)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-14) // Last 14 days
      .map(item => ({
        date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        orders: item.orders,
        revenue: Math.round(item.revenue)
      }))
  }, [filteredOrdersByTime])

  // Chart data for Operations - Carrier distribution
  const carrierDistributionData = useMemo(() => {
    const carrierStats = filteredOrdersByTime.reduce((acc, order) => {
      if (!acc[order.carrier]) {
        acc[order.carrier] = 0
      }
      acc[order.carrier] += 1
      return acc
    }, {} as Record<string, number>)

    return Object.entries(carrierStats)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5) // Top 5 carriers
  }, [filteredOrdersByTime])

  // Chart data for Fulfillment - Status distribution
  const statusDistributionData = useMemo(() => {
    return Object.entries(fulfillmentStats.statusCounts).map(([status, count]) => ({
      name: statusLabels[status as keyof typeof statusLabels] || status,
      value: count,
      color: getStatusColor(status)
    }))
  }, [fulfillmentStats.statusCounts])

  // Colors for charts
  const CHART_COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4']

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
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Map Container - Full height like Sales Order */}
      <div className="relative flex-1 min-h-0" ref={mapRef}>
        {/* Business Perspective Switcher - Moved to top right as small icons */}
        <div className="absolute top-4 right-4 z-20 bg-white/95 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 p-2 flex gap-1">
          {Object.values(businessPerspectiveConfig).map((config) => {
            const Icon = config.icon
            const isActive = currentPerspective === config.id
            
            return (
              <button
                key={config.id}
                onClick={() => onPerspectiveChange(config.id)}
                className={`group p-2.5 rounded-lg transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md scale-105'
                    : 'bg-gray-50/80 text-gray-600 hover:bg-white hover:shadow-sm hover:scale-102'
                }`}
                title={config.name}
              >
                <Icon className="w-4 h-4" />
              </button>
            )
          })}
        </div>

        {/* Search and Filter Panel - Simplified */}
        {(onSearchChange || onFiltersChange) && (
          <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 p-3 flex flex-wrap items-center gap-3">
            {onSearchChange && (
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Search tracking#, order#..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 text-sm w-80 bg-white/80 transition-all hover:bg-white placeholder-gray-400"
                />
              </div>
            )}
            {onFiltersChange && filters && (
              <div className="flex items-center gap-2">
                <select
                  value={filters.carriers.length === 1 ? filters.carriers[0] : 'all'}
                  onChange={(e) => onFiltersChange({ 
                    ...filters, 
                    carriers: e.target.value === 'all' ? [] : [e.target.value] 
                  })}
                  className="px-3 py-2 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm bg-white/80 hover:bg-white transition-all cursor-pointer"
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
                    className="px-3 py-2 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm bg-white/80 hover:bg-white transition-all cursor-pointer min-w-[150px]"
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

        {/* Statistics Panel - Compact version, hidden by default */}
        {showStatistics && (
          <div className="absolute top-20 left-4 z-10 bg-white/95 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 p-4 min-w-[240px]">
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${
                  currentPerspective === 'operations' ? 'from-purple-500 to-purple-600' :
                  currentPerspective === 'fulfillment' ? 'from-blue-500 to-blue-600' :
                  'from-green-500 to-green-600'
                }`}>
                  {currentPerspective === 'operations' && <Layers className="w-4 h-4 text-white" />}
                  {currentPerspective === 'fulfillment' && <Activity className="w-4 h-4 text-white" />}
                  {currentPerspective === 'coverage' && <Target className="w-4 h-4 text-white" />}
                </div>
                <h3 className="font-bold text-gray-900 text-sm">
                  {currentPerspective === 'operations' && 'Operations'}
                  {currentPerspective === 'fulfillment' && 'Fulfillment'}
                  {currentPerspective === 'coverage' && 'Coverage'}
                </h3>
              </div>
              <button
                onClick={() => setShowStatistics(false)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            
            <div className="space-y-2 text-sm">
              {currentPerspective === 'operations' && (
                <>
                  <div className="flex justify-between p-2 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Orders</span>
                    <span className="font-bold text-gray-900">{operationsStats.totalOrders.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-green-50 rounded-lg">
                    <span className="text-gray-600">Revenue</span>
                    <span className="font-bold text-green-700">${operationsStats.totalRevenue.toLocaleString()}</span>
                  </div>
                </>
              )}
              
              {currentPerspective === 'fulfillment' && (
                <>
                  <div className="flex justify-between p-2 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Total</span>
                    <span className="font-bold text-gray-900">{fulfillmentStats.totalOrders.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-green-50 rounded-lg">
                    <span className="text-gray-600">Delivered</span>
                    <span className="font-bold text-green-700">{fulfillmentStats.deliveredCount}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-red-50 rounded-lg">
                    <span className="text-gray-600">Exceptions</span>
                    <span className="font-bold text-red-700">{fulfillmentStats.exceptionCount}</span>
                  </div>
                </>
              )}
              
              {currentPerspective === 'coverage' && (
                <>
                  <div className="flex justify-between p-2 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Warehouses</span>
                    <span className="font-bold text-gray-900">{warehouseCoverageAnalysis.length}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-green-50 rounded-lg">
                    <span className="text-gray-600">Avg Coverage</span>
                    <span className="font-bold text-green-700">
                      {Math.round(warehouseCoverageAnalysis.reduce((sum, w) => sum + w.coverage, 0) / warehouseCoverageAnalysis.length)}%
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Zoom Controls - Hidden as requested */}
        {false && (
        <div className="absolute bottom-4 right-4 z-10 flex flex-col gap-1 bg-white/95 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 p-2">
          <button
            onClick={handleZoomIn}
            className="p-2.5 bg-transparent rounded-lg text-gray-600 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white transition-all duration-300 flex items-center justify-center group active:scale-95"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <div className="w-full h-px bg-gray-200"></div>
          <button
            onClick={handleZoomOut}
            className="p-2.5 bg-transparent rounded-lg text-gray-600 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white transition-all duration-300 flex items-center justify-center group active:scale-95"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <div className="w-full h-px bg-gray-200"></div>
          <button
            onClick={handleResetZoom}
            className="p-2.5 bg-transparent rounded-lg text-gray-600 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white transition-all duration-300 flex items-center justify-center group active:scale-95"
            title="Reset View"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <div className="w-full h-px bg-gray-200"></div>
          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`p-2.5 rounded-lg transition-all duration-300 flex items-center justify-center group active:scale-95 ${
              showHeatmap 
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md' 
                : 'bg-transparent text-gray-600 hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 hover:text-white'
            }`}
            title={showHeatmap ? "Hide Heatmap" : "Show Heatmap"}
          >
            <Flame className="w-4 h-4" />
          </button>
          
          {/* Coverage zones toggle - only show for coverage perspective */}
          {currentPerspective === 'coverage' && (
            <>
              <div className="w-full h-px bg-gray-200"></div>
              <button
                onClick={() => setShowCoverageZones(!showCoverageZones)}
                className={`p-2.5 rounded-lg transition-all duration-300 flex items-center justify-center group active:scale-95 ${
                  showCoverageZones 
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md' 
                    : 'bg-transparent text-gray-600 hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-500 hover:text-white'
                }`}
                title={showCoverageZones ? "Hide Coverage Zones" : "Show Coverage Zones"}
              >
                <Layers className="w-4 h-4" />
              </button>
            </>
          )}
          
          {/* Statistics toggle */}
          <div className="w-full h-px bg-gray-200"></div>
          <button
            onClick={() => setShowStatistics(!showStatistics)}
            className={`p-2.5 rounded-lg transition-all duration-300 flex items-center justify-center group active:scale-95 ${
              showStatistics 
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md' 
                : 'bg-transparent text-gray-600 hover:bg-gradient-to-r hover:from-purple-500 hover:to-blue-500 hover:text-white'
            }`}
            title={showStatistics ? "Hide Statistics" : "Show Statistics"}
          >
            <BarChart3 className="w-4 h-4" />
          </button>
        </div>
        )}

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

            {/* Operations Overview - Smaller heatmap markers */}
            {currentPerspective === 'operations' && showHeatmap && heatmapData.map((point, index) => {
              const baseRadius = Math.max(2, Math.min(8, point.intensity * 8)) // Reduced from 4-16 to 2-8
              const opacity = Math.max(0.4, Math.min(0.8, point.intensity * 0.8))
              
              return (
                <Marker key={`heatmap-${index}`} coordinates={point.coordinates}>
                  <g>
                    {/* Outer glow ring - smaller */}
                    <circle
                      cx={0}
                      cy={0}
                      r={baseRadius + 2}
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth={0.5}
                      strokeOpacity={opacity * 0.3}
                      className="animate-pulse"
                    />
                    
                    {/* Main heatmap circle - smaller */}
                    <circle
                      cx={0}
                      cy={0}
                      r={baseRadius}
                      fill="url(#operationsHeatmapGradient)"
                      opacity={opacity * 0.7}
                    />
                    
                    {/* Inner core - smaller */}
                    <circle
                      cx={0}
                      cy={0}
                      r={baseRadius * 0.5}
                      fill="#8b5cf6"
                      opacity={opacity}
                    />
                    
                    {/* Order count label for significant clusters - only show for larger clusters */}
                    {point.orderCount > 15 && (
                      <text
                        textAnchor="middle"
                        y={2}
                        className="text-xs font-bold fill-white"
                        style={{ 
                          fontSize: '8px', 
                          textShadow: '0 1px 2px rgba(0,0,0,0.8)',
                          pointerEvents: 'none'
                        }}
                      >
                        {point.orderCount}
                      </text>
                    )}
                  </g>
                </Marker>
              )
            })}

            {/* Fulfillment Progress - Smaller status markers */}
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
                    {/* Status indicator circle - smaller */}
                    <circle
                      r={isException ? 5 : isDelivered ? 4 : 3} // Reduced from 8/6/5 to 5/4/3
                      fill={statusColor}
                      stroke="#ffffff"
                      strokeWidth={1.5}
                      opacity={0.9}
                      className={isException ? 'animate-pulse' : ''}
                    />
                    
                    {/* Exception warning ring - smaller */}
                    {isException && (
                      <circle
                        r={9}
                        fill="none"
                        stroke="#dc2626"
                        strokeWidth={1.5}
                        strokeDasharray="3,3"
                        opacity={0.8}
                      >
                        <animate attributeName="r" values="9;12;9" dur="2s" repeatCount="indefinite"/>
                        <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2s" repeatCount="indefinite"/>
                      </circle>
                    )}
                    
                    {/* Delivered success indicator - smaller */}
                    {isDelivered && (
                      <circle
                        r={7}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth={1}
                        strokeOpacity={0.6}
                        strokeDasharray="2,2"
                      />
                    )}
                    
                    {/* In transit movement indicator - smaller */}
                    {order.status === 'in_transit' && (
                      <circle
                        r={6}
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth={0.8}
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

            {/* Warehouse Coverage - Concentric circles like the screenshot */}
            {currentPerspective === 'coverage' && showCoverageZones && warehouseCoverageAnalysis.map((warehouse) => (
              <g key={`coverage-${warehouse.id}`}>
                {/* Outer zone - 3-day delivery (pink/light red) */}
                <Marker coordinates={warehouse.coordinates}>
                  <circle
                    r={Math.min(warehouse.threeDayRadius / 45, 140)}
                    fill="#fecaca"
                    fillOpacity={0.15}
                    stroke="#f87171"
                    strokeWidth={1}
                    strokeOpacity={0.3}
                  />
                </Marker>
                
                {/* Middle zone - 2-day delivery (orange) */}
                <Marker coordinates={warehouse.coordinates}>
                  <circle
                    r={Math.min(warehouse.twoDayRadius / 45, 100)}
                    fill="#fed7aa"
                    fillOpacity={0.2}
                    stroke="#fb923c"
                    strokeWidth={1}
                    strokeOpacity={0.4}
                  />
                </Marker>
                
                {/* Inner zone - 1-day delivery (green) */}
                <Marker coordinates={warehouse.coordinates}>
                  <circle
                    r={Math.min(warehouse.twoDayRadius / 60, 70)}
                    fill="#bbf7d0"
                    fillOpacity={0.25}
                    stroke="#10b981"
                    strokeWidth={1.5}
                    strokeOpacity={0.5}
                  />
                </Marker>
              </g>
            ))}

            {/* Minimal Warehouse markers - 8x8px */}
            {dashboardData.fulfillmentData.warehouses.map((warehouse) => {
              const warehouseData = warehouseCoverageAnalysis.find(w => w.id === warehouse.id)
              const orderCount = warehouseData?.orderCount || 0
              const isSelected = selectedWarehouse === warehouse.id
              
              return (
                <Marker 
                  key={warehouse.id} 
                  coordinates={warehouse.coordinates}
                  onClick={() => setSelectedWarehouse(isSelected ? null : warehouse.id)}
                >
                  <g style={{ cursor: 'pointer' }}>
                    {/* Tiny warehouse icon - 8x8 */}
                    <rect
                      x={-4}
                      y={-4}
                      width={8}
                      height={8}
                      fill={businessPerspectiveConfig[currentPerspective].primaryColor}
                      stroke="#ffffff"
                      strokeWidth={1}
                      rx={1.5}
                      opacity={0.9}
                      className="transition-all hover:scale-125"
                    />
                    
                    {/* Warehouse icon detail - smaller */}
                    <rect
                      x={-2}
                      y={-2}
                      width={4}
                      height={4}
                      fill="#ffffff"
                      rx={0.5}
                      opacity={0.8}
                    />
                    
                    {/* Order count badge - only for coverage perspective and high volume */}
                    {currentPerspective === 'coverage' && orderCount > 20 && (
                      <g>
                        <circle
                          cx={4}
                          cy={-4}
                          r={3}
                          fill="#dc2626"
                          stroke="#ffffff"
                          strokeWidth={0.8}
                        />
                        <text
                          x={4}
                          y={-2.5}
                          textAnchor="middle"
                          className="text-xs font-bold fill-white"
                          style={{ fontSize: '5px', pointerEvents: 'none' }}
                        >
                          {orderCount > 99 ? '99' : orderCount}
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

      {/* Warehouse Detail Panel */}
      {selectedWarehouse && (
        <div className="absolute top-20 left-4 z-10 w-80 animate-in slide-in-from-left-4 duration-300">
          <div className="bg-white/95 backdrop-blur-lg rounded-xl shadow-xl border border-white/20 p-5">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${
                  currentPerspective === 'operations' ? 'from-purple-500 to-purple-600' :
                  currentPerspective === 'fulfillment' ? 'from-blue-500 to-blue-600' :
                  'from-green-500 to-green-600'
                }`}>
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    {dashboardData.fulfillmentData.warehouses.find(w => w.id === selectedWarehouse)?.name}
                  </h3>
                  <p className="text-xs text-gray-500">Warehouse Details</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedWarehouse(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            
            {(() => {
              const warehouseData = warehouseCoverageAnalysis.find(w => w.id === selectedWarehouse)
              if (!warehouseData) return null
              
              return (
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Orders</span>
                    <span className="font-bold text-gray-900">{warehouseData.orderCount}</span>
                  </div>
                  <div className="flex justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-gray-600">Revenue</span>
                    <span className="font-bold text-green-700">${Math.round(warehouseData.revenue).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-gray-600">Coverage</span>
                    <span className="font-bold text-blue-700">{warehouseData.coverage}%</span>
                  </div>
                  <div className="flex justify-between p-3 bg-purple-50 rounded-lg">
                    <span className="text-gray-600">2-Day Radius</span>
                    <span className="font-bold text-purple-700">{warehouseData.twoDayRadius}mi</span>
                  </div>
                  <div className="flex justify-between p-3 bg-orange-50 rounded-lg">
                    <span className="text-gray-600">3-Day Radius</span>
                    <span className="font-bold text-orange-700">{warehouseData.threeDayRadius}mi</span>
                  </div>
                </div>
              )
            })()}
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

      {/* Report Section - Increased height for better content display */}
      <div className="flex-shrink-0 h-[450px] bg-gradient-to-br from-gray-50 to-gray-100 border-t border-gray-200 p-4 overflow-y-auto">
        <div className="h-full w-full flex flex-col">
          {/* Operations Report */}
          {currentPerspective === 'operations' && (
            <div className="h-full flex flex-col">
              {/* Header - Fixed */}
              <div className="flex items-center justify-between mb-3 flex-shrink-0">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Operations Analytics</h2>
                  <p className="text-xs text-gray-600 mt-0.5">Order density, regional trends, and carrier performance</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>Last 30 days</span>
                </div>
              </div>

              {/* Content - Flexible */}
              <div className="flex-1 min-h-0 grid grid-cols-12 gap-3">
                {/* Left: Key Metrics - 5 columns */}
                <div className="col-span-5 grid grid-cols-2 gap-3 content-start">
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Package className="w-4 h-4 text-purple-600" />
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Orders</div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{operationsStats.totalOrders.toLocaleString()}</div>
                    <div className="flex items-center text-xs text-green-600 mt-2">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      <span>+12.5%</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <DollarSign className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Revenue</div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">${operationsStats.totalRevenue.toLocaleString()}</div>
                    <div className="text-xs text-gray-600 mt-2">Shipping costs</div>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <BarChart3 className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Avg Value</div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">${operationsStats.avgOrderValue}</div>
                    <div className="text-xs text-gray-600 mt-2">Per order</div>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <Truck className="w-4 h-4 text-orange-600" />
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Top Carrier</div>
                    </div>
                    <div className="text-xl font-bold text-gray-900">{operationsStats.topCarrier}</div>
                    <div className="text-xs text-gray-600 mt-2">Most orders</div>
                  </div>
                </div>

                {/* Right: Charts - 7 columns */}
                <div className="col-span-7 grid grid-rows-2 gap-3">
                  {/* Daily Trend Chart */}
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <h3 className="text-sm font-bold text-gray-900 mb-2">Daily Order Trend</h3>
                    <ResponsiveContainer width="100%" height="85%">
                      <LineChart data={operationsTrendData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#9ca3af" />
                        <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="#9ca3af" />
                        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="#9ca3af" />
                        <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '11px' }} />
                        <Legend wrapperStyle={{ fontSize: '10px' }} />
                        <Line yAxisId="left" type="monotone" dataKey="orders" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 3 }} name="Orders" />
                        <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} name="Revenue ($)" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Carrier Distribution Chart */}
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <h3 className="text-sm font-bold text-gray-900 mb-2">Top Carriers Distribution</h3>
                    <ResponsiveContainer width="100%" height="85%">
                      <BarChart data={carrierDistributionData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#9ca3af" />
                        <YAxis tick={{ fontSize: 10 }} stroke="#9ca3af" />
                        <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '11px' }} />
                        <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Orders" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Fulfillment Report */}
          {currentPerspective === 'fulfillment' && (
            <div className="h-full flex flex-col">
              {/* Header - Fixed */}
              <div className="flex items-center justify-between mb-3 flex-shrink-0">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Fulfillment Performance</h2>
                  <p className="text-xs text-gray-600 mt-0.5">Real-time status tracking and delivery metrics</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Activity className="w-3 h-3" />
                  <span>Live data</span>
                </div>
              </div>

              {/* Content - Flexible */}
              <div className="flex-1 min-h-0 grid grid-cols-12 gap-3">
                {/* Left: Status Metrics - 6 columns */}
                <div className="col-span-6 grid grid-cols-3 gap-3 content-start">
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <Package className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Total</div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{fulfillmentStats.totalOrders.toLocaleString()}</div>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Delivered</div>
                    </div>
                    <div className="text-2xl font-bold text-green-600">{fulfillmentStats.deliveredCount}</div>
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-red-100 rounded-lg">
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Exceptions</div>
                    </div>
                    <div className="text-2xl font-bold text-red-600">{fulfillmentStats.exceptionCount}</div>
                  </div>

                  <div className="col-span-3 bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Target className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">On-Time Rate</div>
                        </div>
                        <div className="text-3xl font-bold text-blue-600">{fulfillmentStats.onTimeRate}%</div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="p-2 bg-orange-100 rounded-lg">
                            <Clock className="w-4 h-4 text-orange-600" />
                          </div>
                          <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Exception Rate</div>
                        </div>
                        <div className="text-3xl font-bold text-orange-600">{fulfillmentStats.exceptionRate}%</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Status Distribution Chart - 6 columns */}
                <div className="col-span-6 bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">Order Status Distribution</h3>
                  <ResponsiveContainer width="100%" height="90%">
                    <PieChart>
                      <Pie
                        data={statusDistributionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {statusDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '11px' }} />
                      <Legend wrapperStyle={{ fontSize: '10px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Coverage Report */}
          {currentPerspective === 'coverage' && (
            <div className="h-full flex flex-col">
              {/* Header - Fixed */}
              <div className="flex items-center justify-between mb-3 flex-shrink-0">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Warehouse Coverage Analysis</h2>
                  <p className="text-xs text-gray-600 mt-0.5">Delivery zones and warehouse performance metrics</p>
                </div>
                <div className="text-xs text-gray-500">
                  {warehouseCoverageAnalysis.length} Active Warehouses
                </div>
              </div>

              {/* Content - Flexible */}
              <div className="flex-1 min-h-0 grid grid-cols-12 gap-3">
                {/* Warehouse Cards - 7 columns */}
                <div className="col-span-7 grid grid-cols-2 gap-3 content-start">
                  {warehouseCoverageAnalysis.slice(0, 4).map((warehouse) => (
                    <div key={warehouse.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-green-100 rounded-lg">
                            <MapPin className="w-4 h-4 text-green-600" />
                          </div>
                          <div>
                            <h3 className="font-bold text-sm text-gray-900">{warehouse.name.split(' ')[0]}</h3>
                            <p className="text-xs text-gray-500">DC</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-green-600">{warehouse.coverage}%</div>
                          <div className="text-xs text-gray-500">Coverage</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2 bg-gray-50 rounded-lg">
                          <div className="text-gray-600">Orders</div>
                          <div className="font-bold text-gray-900">{warehouse.orderCount}</div>
                        </div>
                        <div className="p-2 bg-green-50 rounded-lg">
                          <div className="text-gray-600">Revenue</div>
                          <div className="font-bold text-green-700">${Math.round(warehouse.revenue/1000)}K</div>
                        </div>
                        <div className="p-2 bg-blue-50 rounded-lg">
                          <div className="text-gray-600">2-Day</div>
                          <div className="font-bold text-blue-700">{warehouse.twoDayRadius}mi</div>
                        </div>
                        <div className="p-2 bg-purple-50 rounded-lg">
                          <div className="text-gray-600">3-Day</div>
                          <div className="font-bold text-purple-700">{warehouse.threeDayRadius}mi</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Warehouse Performance Chart - 5 columns */}
                <div className="col-span-5 bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">Performance Comparison</h3>
                  <ResponsiveContainer width="100%" height="90%">
                    <BarChart data={warehouseCoverageAnalysis}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="#9ca3af" angle={-15} textAnchor="end" height={60} />
                      <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="#9ca3af" />
                      <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="#9ca3af" />
                      <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '11px' }} />
                      <Legend wrapperStyle={{ fontSize: '10px' }} />
                      <Bar yAxisId="left" dataKey="orderCount" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Orders" />
                      <Bar yAxisId="right" dataKey="coverage" fill="#10b981" radius={[6, 6, 0, 0]} name="Coverage %" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}