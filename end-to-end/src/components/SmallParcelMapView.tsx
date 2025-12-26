import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { X, ZoomIn, ZoomOut, Layers, List, Search, RotateCcw, Flame } from 'lucide-react'
import type { SmallParcelOrder, SmallParcelFilters, SmallParcelDashboardData } from '../types/smallParcel'
import { SmallParcelPanel } from './SmallParcelPanel'

const geoUrl = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-110m.json'

interface SmallParcelMapViewProps {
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

// 获取订单状态对应的颜色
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
  'picked_up': '已揽收',
  'in_transit': '运输中',
  'out_for_delivery': '派送中',
  'delivered': '已送达',
  'exception': '异常',
  'pending': '待处理'
}

export function SmallParcelMapView({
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
}: SmallParcelMapViewProps) {
  // 默认聚焦到美国中部
  const [position, setPosition] = useState({ coordinates: [-98, 39] as [number, number], zoom: 3 })
  const [showLegend, setShowLegend] = useState(true)
  const [showStatistics, setShowStatistics] = useState(true)
  const [showHeatmap, setShowHeatmap] = useState(true)
  const mapRef = useRef<HTMLDivElement>(null)

  // 时间范围状态
  const [timeRange, setTimeRange] = useState(() => {
    const now = new Date()
    const thirtyDaysAgo = new Date(now)
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
    return {
      start: thirtyDaysAgo,
      end: now,
    }
  })

  // 计算最小和最大日期
  const dateRange = useMemo(() => {
    if (orders.length === 0) {
      const now = new Date()
      const thirtyDaysAgo = new Date(now)
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
      return { min: thirtyDaysAgo, max: now }
    }
    
    const dates = orders.map(order => new Date(order.orderDate))
    return {
      min: new Date(Math.min(...dates.map(d => d.getTime()))),
      max: new Date(Math.max(...dates.map(d => d.getTime()))),
    }
  }, [orders])

  // 根据时间范围过滤订单
  const filteredOrdersByTime = useMemo(() => {
    return orders.filter(order => {
      const orderDate = new Date(order.orderDate)
      return orderDate >= timeRange.start && orderDate <= timeRange.end
    })
  }, [orders, timeRange])

  // 计算热力图数据（基于目的地）
  const heatmapData = useMemo(() => {
    if (!showHeatmap) return []
    
    const heatmapPoints: Array<{
      coordinates: [number, number]
      intensity: number
      orderCount: number
      city: string
    }> = []
    
    const locationMap = new Map<string, { coordinates: [number, number], orders: SmallParcelOrder[], city: string }>()
    
    filteredOrdersByTime.forEach(order => {
      const dest = order.destination
      if (dest?.coordinates) {
        // 使用坐标的近似值作为key（保留2位小数）
        const key = `${Math.round(dest.coordinates[0] * 100) / 100},${Math.round(dest.coordinates[1] * 100) / 100}`
        
        if (locationMap.has(key)) {
          locationMap.get(key)!.orders.push(order)
        } else {
          locationMap.set(key, {
            coordinates: dest.coordinates,
            orders: [order],
            city: dest.city || 'Unknown'
          })
        }
      }
    })
    
    // 计算最大订单数（用于归一化）
    const maxOrders = Math.max(...Array.from(locationMap.values()).map(loc => loc.orders.length), 1)
    
    locationMap.forEach((location) => {
      const intensity = location.orders.length / maxOrders // 0-1之间的值
      heatmapPoints.push({
        coordinates: location.coordinates,
        intensity,
        orderCount: location.orders.length,
        city: location.city
      })
    })
    
    return heatmapPoints
  }, [filteredOrdersByTime, showHeatmap])

  // 计算最佳视图位置
  const calculateBestView = useCallback(() => {
    if (heatmapData.length === 0) {
      return { coordinates: [-98, 39] as [number, number], zoom: 3 }
    }
    
    const allCoords = heatmapData.map(point => point.coordinates)
    const avgLng = allCoords.reduce((sum, coord) => sum + coord[0], 0) / allCoords.length
    const avgLat = allCoords.reduce((sum, coord) => sum + coord[1], 0) / allCoords.length
    
    // 计算范围以确定缩放级别
    const lngs = allCoords.map(c => c[0])
    const lats = allCoords.map(c => c[1])
    const lngRange = Math.max(...lngs) - Math.min(...lngs)
    const latRange = Math.max(...lats) - Math.min(...lats)
    const maxRange = Math.max(lngRange, latRange)
    
    let zoom = 3
    if (maxRange > 50) {
      zoom = 2
    } else if (maxRange > 20) {
      zoom = 2.5
    } else if (maxRange > 10) {
      zoom = 3
    } else {
      zoom = 4
    }
    
    return {
      coordinates: [avgLng, avgLat] as [number, number],
      zoom
    }
  }, [heatmapData])

  // 初始化地图位置
  useEffect(() => {
    const bestView = calculateBestView()
    setPosition(bestView)
  }, [calculateBestView])

  // 统计信息
  const stats = useMemo(() => {
    return {
      total: filteredOrdersByTime.length,
      picked_up: filteredOrdersByTime.filter(o => o.status === 'picked_up').length,
      in_transit: filteredOrdersByTime.filter(o => o.status === 'in_transit').length,
      out_for_delivery: filteredOrdersByTime.filter(o => o.status === 'out_for_delivery').length,
      delivered: filteredOrdersByTime.filter(o => o.status === 'delivered').length,
      exception: filteredOrdersByTime.filter(o => o.status === 'exception').length,
    }
  }, [filteredOrdersByTime])

  // 缩放控制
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
    const bestView = calculateBestView()
    setPosition(bestView)
  }, [calculateBestView])

  // 处理鼠标滚轮缩放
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

  // 处理地图移动
  const handleMoveEnd = useCallback((position: any) => {
    setPosition(position)
  }, [])

  return (
    <div className="w-full h-full relative bg-gray-50" ref={mapRef}>
      {/* Search and Filters Panel with Time Range Slider */}
      {(onSearchChange || onFiltersChange) && (
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-3">
          {/* Search and Filters Row */}
          <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-3 flex flex-wrap items-center gap-3 backdrop-blur-md bg-white/95">
            {onSearchChange && (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tracking#, order#, customer..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm w-80 bg-gray-50/50 transition-all hover:bg-white hover:shadow-sm"
                />
              </div>
            )}
            {onFiltersChange && filters && (
              <>
                <select
                  value={filters.carriers.length === 1 ? filters.carriers[0] : 'all'}
                  onChange={(e) => onFiltersChange({ 
                    ...filters, 
                    carriers: e.target.value === 'all' ? [] : [e.target.value] 
                  })}
                  className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm bg-gray-50/50 hover:bg-white transition-all cursor-pointer hover:shadow-sm"
                >
                  <option value="all">All Carriers</option>
                  {availableCarriers.map(carrier => (
                    <option key={carrier} value={carrier}>{carrier}</option>
                  ))}
                </select>
                <select
                  value={filters.statuses.length === 1 ? filters.statuses[0] : 'all'}
                  onChange={(e) => onFiltersChange({ 
                    ...filters, 
                    statuses: e.target.value === 'all' ? [] : [e.target.value] 
                  })}
                  className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm bg-gray-50/50 hover:bg-white transition-all cursor-pointer hover:shadow-sm"
                >
                  <option value="all">All Status</option>
                  {Object.entries(statusLabels).map(([status, label]) => (
                    <option key={status} value={status}>{label}</option>
                  ))}
                </select>
                {availableWarehouses.length > 0 && (
                  <select
                    value={filters.warehouses.length === 1 ? filters.warehouses[0] : 'all'}
                    onChange={(e) => onFiltersChange({ 
                      ...filters, 
                      warehouses: e.target.value === 'all' ? [] : [e.target.value] 
                    })}
                    className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm bg-gray-50/50 hover:bg-white transition-all cursor-pointer hover:shadow-sm min-w-[180px]"
                  >
                    <option value="all">All Warehouses</option>
                    {availableWarehouses.map(warehouse => (
                      <option key={warehouse} value={warehouse}>{warehouse}</option>
                    ))}
                  </select>
                )}
              </>
            )}
          </div>
          
          {/* Time Range Slider Row - Temporarily disabled */}
          {/* <div className="w-full max-w-2xl">
            <TimeRangeSlider
              startDate={timeRange.start}
              endDate={timeRange.end}
              minDate={dateRange.min}
              maxDate={dateRange.max}
              onRangeChange={(start, end) => setTimeRange({ start, end })}
            />
          </div> */}
        </div>
      )}

      {/* Statistics Panel */}
      {showStatistics && (
        <div className={`absolute ${(onSearchChange || onFiltersChange) ? 'top-48' : 'top-4'} left-4 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[180px] backdrop-blur-md bg-white/95`}>
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-50 rounded-lg">
                <Layers className="w-4 h-4 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">Statistics</h3>
            </div>
            <button
              onClick={() => setShowStatistics(false)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close Statistics"
            >
              <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
            </button>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 font-medium">Total</span>
              <span className="font-bold text-gray-900 px-2.5 py-1 bg-gray-100 rounded-lg">{stats.total}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">In Transit</span>
              <span className="font-semibold text-blue-600 px-2.5 py-1 bg-blue-50 rounded-lg">{stats.in_transit}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Out for Delivery</span>
              <span className="font-semibold text-orange-600 px-2.5 py-1 bg-orange-50 rounded-lg">{stats.out_for_delivery}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Delivered</span>
              <span className="font-semibold text-green-600 px-2.5 py-1 bg-green-50 rounded-lg">{stats.delivered}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Exception</span>
              <span className="font-semibold text-red-600 px-2.5 py-1 bg-red-50 rounded-lg">{stats.exception}</span>
            </div>
          </div>
        </div>
      )}

      {/* Zoom Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 bg-white rounded-xl shadow-xl border border-gray-200 p-2 backdrop-blur-md bg-white/95">
        <button
          onClick={handleZoomIn}
          className="p-3 bg-transparent rounded-lg text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-all flex items-center justify-center group active:scale-95"
          title="Zoom In (Scroll Up)"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-gray-200"></div>
        <button
          onClick={handleZoomOut}
          className="p-3 bg-transparent rounded-lg text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-all flex items-center justify-center group active:scale-95"
          title="Zoom Out (Scroll Down)"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-gray-200"></div>
        <button
          onClick={handleResetZoom}
          className="p-3 bg-transparent rounded-lg text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-all flex items-center justify-center group active:scale-95"
          title="Reset View"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-gray-200"></div>
        <button
          onClick={() => setShowHeatmap(!showHeatmap)}
          className={`p-3 rounded-lg transition-all flex items-center justify-center group active:scale-95 ${
            showHeatmap ? 'bg-orange-50 text-orange-600' : 'bg-transparent text-gray-700 hover:bg-gray-50'
          }`}
          title={showHeatmap ? "Hide Heatmap" : "Show Heatmap"}
        >
          <Flame className="w-5 h-5" />
        </button>
      </div>

      {/* Legend */}
      {showLegend && !showHeatmap && (
        <div className="absolute top-4 right-20 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[200px] backdrop-blur-md bg-white/95">
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-green-50 rounded-lg">
                <List className="w-4 h-4 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 text-sm">Legend</h4>
            </div>
            <button
              onClick={() => setShowLegend(false)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close Legend"
            >
              <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
            </button>
          </div>
          <div className="space-y-3 mb-4">
            <h5 className="text-xs font-bold text-gray-500 uppercase tracking-wide">Status Colors</h5>
            <div className="space-y-2.5 text-sm">
              {Object.entries(statusLabels).map(([status, label]) => (
                <div key={status} className="flex items-center gap-2.5">
                  <div 
                    className="w-5 h-5 rounded-full border-2 border-white shadow-md flex-shrink-0" 
                    style={{ backgroundColor: getStatusColor(status) }} 
                  />
                  <span className="text-gray-700 font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Map */}
      <div 
        className="w-full h-full flex items-center justify-center overflow-hidden"
        style={{ cursor: 'grab' }}
      >
        <ComposableMap
          projection="geoAlbersUsa"
          className="w-full h-full"
          style={{ outline: 'none' }}
        >
          <ZoomableGroup
            center={position.coordinates}
            zoom={position.zoom}
            onMoveEnd={handleMoveEnd}
            translateExtent={[[-1000, -500], [1000, 500]]}
          >
            {/* Heatmap gradient definition */}
            {showHeatmap && (
              <defs>
                <radialGradient id="heatmapGradient">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0.1" />
                </radialGradient>
              </defs>
            )}

            <Geographies geography={geoUrl}>
              {({ geographies }: { geographies: any[] }) =>
                geographies.map((geo: any) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#F3F4F6"
                    stroke="#E5E7EB"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: 'none' },
                      hover: { fill: '#E5E7EB', outline: 'none', transition: 'fill 0.2s ease' },
                      pressed: { outline: 'none' },
                    }}
                  />
                ))
              }
            </Geographies>

            {/* Heatmap */}
            {showHeatmap && heatmapData.map((point, index) => {
              const radius = Math.max(4, Math.min(20, point.intensity * 20))
              const opacity = Math.max(0.15, Math.min(0.4, point.intensity * 0.4))
              
              return (
                <Marker key={`heatmap-${index}`} coordinates={point.coordinates}>
                  <g>
                    <circle
                      cx={0}
                      cy={0}
                      r={radius}
                      fill="url(#heatmapGradient)"
                      opacity={opacity * 0.5}
                    />
                    <circle
                      cx={0}
                      cy={0}
                      r={radius * 0.7}
                      fill="url(#heatmapGradient)"
                      opacity={opacity * 0.8}
                      stroke="#8b5cf6"
                      strokeWidth={0.5}
                      strokeOpacity={0.6}
                    />
                  </g>
                </Marker>
              )
            })}

            {/* Order markers */}
            {!showHeatmap && filteredOrdersByTime.slice(0, 200).map((order) => (
              <Marker 
                key={order.id} 
                coordinates={order.destination.coordinates}
              >
                <circle
                  r={4}
                  fill={getStatusColor(order.status)}
                  stroke="#ffffff"
                  strokeWidth={1.5}
                  className="cursor-pointer hover:r-6 transition-all"
                  onClick={() => onOrderSelect(order)}
                />
              </Marker>
            ))}

            {/* Warehouse markers */}
            {dashboardData.fulfillmentData.warehouses.map((warehouse) => (
              <Marker key={warehouse.id} coordinates={warehouse.coordinates}>
                <g>
                  <rect
                    x={-8}
                    y={-8}
                    width={16}
                    height={16}
                    fill="#8b5cf6"
                    stroke="#ffffff"
                    strokeWidth={2}
                    rx={2}
                  />
                  <text
                    textAnchor="middle"
                    y={-12}
                    className="text-xs font-medium fill-gray-700"
                  >
                    {warehouse.name.split(' ')[0]}
                  </text>
                </g>
              </Marker>
            ))}

          </ZoomableGroup>
        </ComposableMap>
      </div>

      {/* Detail Panel */}
      {selectedOrder && (
        <div className="absolute bottom-24 left-4 right-4 z-10 max-w-md animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 backdrop-blur-md bg-white/95">
            <SmallParcelPanel
              order={selectedOrder}
              position="bottom-left"
              onClose={() => onOrderSelect(null)}
            />
          </div>
        </div>
      )}

      {/* Zoom level indicator */}
      <div className="absolute bottom-24 right-4 z-10 bg-gray-900/80 text-white text-xs px-3 py-1.5 rounded-lg backdrop-blur-sm">
        Zoom: {position.zoom.toFixed(1)}x
      </div>

      {/* Heatmap Legend */}
      {showHeatmap && (
        <div className="absolute top-4 right-20 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[200px] backdrop-blur-md bg-white/95">
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-orange-50 rounded-lg">
                <Flame className="w-4 h-4 text-orange-600" />
              </div>
              <h4 className="font-semibold text-gray-900 text-sm">Heatmap</h4>
            </div>
            <button
              onClick={() => setShowHeatmap(false)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close Heatmap"
            >
              <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
            </button>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-purple-400 opacity-60"></div>
              <span className="text-gray-700">High Order Density</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-400 to-purple-300 opacity-50"></div>
              <span className="text-gray-700">Medium Order Density</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-purple-300 opacity-40"></div>
              <span className="text-gray-700">Low Order Density</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-600">
            Showing {heatmapData.length} locations with {filteredOrdersByTime.length} orders
          </div>
        </div>
      )}
    </div>
  )
}