import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { X, ZoomIn, ZoomOut, Layers, Search, RotateCcw, Flame, TrendingUp, BarChart3 } from 'lucide-react'
import type { SmallParcelOrder, SmallParcelFilters, SmallParcelDashboardData } from '../types/smallParcel'
import { SmallParcelPanel } from './SmallParcelPanel'

const geoUrl = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-110m.json'

interface SmallParcelOperationsMapViewProps {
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

export function SmallParcelOperationsMapView({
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
}: SmallParcelOperationsMapViewProps) {
  // 默认聚焦到美国中部
  const [position, setPosition] = useState({ coordinates: [-98, 39] as [number, number], zoom: 3 })
  const [showStatistics, setShowStatistics] = useState(true)
  const [showHeatmap, setShowHeatmap] = useState(true)
  const [showTrendAnalysis, setShowTrendAnalysis] = useState(true)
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

  // 计算热力图数据（基于目的地订单密度）
  const heatmapData = useMemo(() => {
    if (!showHeatmap) return []
    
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
        // 使用坐标的近似值作为key（保留2位小数）
        const key = `${Math.round(dest.coordinates[0] * 100) / 100},${Math.round(dest.coordinates[1] * 100) / 100}`
        
        if (locationMap.has(key)) {
          const existing = locationMap.get(key)!
          existing.orders.push(order)
          existing.revenue += order.shippingCost
        } else {
          locationMap.set(key, {
            coordinates: dest.coordinates,
            orders: [order],
            city: dest.city || 'Unknown',
            revenue: order.shippingCost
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
        city: location.city,
        revenue: location.revenue
      })
    })
    
    return heatmapPoints
  }, [filteredOrdersByTime, showHeatmap])

  // 运营统计信息
  const operationsStats = useMemo(() => {
    const totalOrders = filteredOrdersByTime.length
    const totalRevenue = filteredOrdersByTime.reduce((sum, order) => sum + order.shippingCost, 0)
    const avgOrderValue = totalRevenue / totalOrders || 0
    
    // 按承运商分组统计
    const carrierStats = filteredOrdersByTime.reduce((acc, order) => {
      if (!acc[order.carrier]) {
        acc[order.carrier] = { orders: 0, revenue: 0 }
      }
      acc[order.carrier].orders += 1
      acc[order.carrier].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { orders: number, revenue: number }>)
    
    // 按区域分组统计
    const regionStats = filteredOrdersByTime.reduce((acc, order) => {
      const region = order.destination.state
      if (!acc[region]) {
        acc[region] = { orders: 0, revenue: 0 }
      }
      acc[region].orders += 1
      acc[region].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { orders: number, revenue: number }>)

    return {
      totalOrders,
      totalRevenue: Math.round(totalRevenue),
      avgOrderValue: Math.round(avgOrderValue * 100) / 100,
      carrierStats,
      regionStats,
      topCarrier: Object.entries(carrierStats).sort((a, b) => b[1].orders - a[1].orders)[0]?.[0] || 'N/A',
      topRegion: Object.entries(regionStats).sort((a, b) => b[1].orders - a[1].orders)[0]?.[0] || 'N/A'
    }
  }, [filteredOrdersByTime])

  // 趋势分析数据
  const trendData = useMemo(() => {
    // 按日期分组计算趋势
    const dailyStats = filteredOrdersByTime.reduce((acc, order) => {
      const date = new Date(order.orderDate).toISOString().split('T')[0]
      if (!acc[date]) {
        acc[date] = { orders: 0, revenue: 0 }
      }
      acc[date].orders += 1
      acc[date].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { orders: number, revenue: number }>)

    const sortedDates = Object.keys(dailyStats).sort()
    const recentDays = sortedDates.slice(-7) // 最近7天
    const previousDays = sortedDates.slice(-14, -7) // 前7天

    const recentTotal = recentDays.reduce((sum, date) => sum + dailyStats[date].orders, 0)
    const previousTotal = previousDays.reduce((sum, date) => sum + dailyStats[date].orders, 0)
    
    const growthRate = previousTotal > 0 ? ((recentTotal - previousTotal) / previousTotal) * 100 : 0

    return {
      growthRate: Math.round(growthRate * 10) / 10,
      recentAvg: Math.round(recentTotal / 7),
      previousAvg: Math.round(previousTotal / 7)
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
    setPosition({ coordinates: [-98, 39], zoom: 3 })
  }, [])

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
      {/* 页面标题 */}
      <div className="absolute top-4 left-4 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 backdrop-blur-md bg-white/95">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">运营总览</h1>
            <p className="text-sm text-gray-600">订单密度分析、区域趋势、承运商分布</p>
          </div>
        </div>
      </div>

      {/* Search and Filters Panel with Time Range Slider */}
      {(onSearchChange || onFiltersChange) && (
        <div className="absolute top-24 left-4 z-10 flex flex-col gap-3">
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

      {/* Operations Statistics Panel */}
      {showStatistics && (
        <div className={`absolute ${(onSearchChange || onFiltersChange) ? 'top-64' : 'top-24'} left-4 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[220px] backdrop-blur-md bg-white/95`}>
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-50 rounded-lg">
                <Layers className="w-4 h-4 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">运营指标</h3>
            </div>
            <button
              onClick={() => setShowStatistics(false)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close Statistics"
            >
              <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
            </button>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 font-medium">总订单量</span>
              <span className="font-bold text-gray-900 px-2.5 py-1 bg-gray-100 rounded-lg">{operationsStats.totalOrders.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">总收入</span>
              <span className="font-semibold text-green-600 px-2.5 py-1 bg-green-50 rounded-lg">${operationsStats.totalRevenue.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">平均订单价值</span>
              <span className="font-semibold text-blue-600 px-2.5 py-1 bg-blue-50 rounded-lg">${operationsStats.avgOrderValue}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">主要承运商</span>
              <span className="font-semibold text-purple-600 px-2.5 py-1 bg-purple-50 rounded-lg">{operationsStats.topCarrier}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">主要区域</span>
              <span className="font-semibold text-orange-600 px-2.5 py-1 bg-orange-50 rounded-lg">{operationsStats.topRegion}</span>
            </div>
          </div>
        </div>
      )}

      {/* Trend Analysis Panel */}
      {showTrendAnalysis && (
        <div className={`absolute ${(onSearchChange || onFiltersChange) ? 'top-64' : 'top-24'} left-64 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[200px] backdrop-blur-md bg-white/95`}>
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-green-50 rounded-lg">
                <TrendingUp className="w-4 h-4 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">趋势分析</h3>
            </div>
            <button
              onClick={() => setShowTrendAnalysis(false)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close Trend Analysis"
            >
              <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
            </button>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">增长率</span>
              <span className={`font-semibold px-2.5 py-1 rounded-lg ${
                trendData.growthRate >= 0 
                  ? 'text-green-600 bg-green-50' 
                  : 'text-red-600 bg-red-50'
              }`}>
                {trendData.growthRate >= 0 ? '+' : ''}{trendData.growthRate}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">近7天日均</span>
              <span className="font-semibold text-blue-600 px-2.5 py-1 bg-blue-50 rounded-lg">{trendData.recentAvg}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">前7天日均</span>
              <span className="font-semibold text-gray-600 px-2.5 py-1 bg-gray-50 rounded-lg">{trendData.previousAvg}</span>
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
                <radialGradient id="operationsHeatmapGradient">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0.2" />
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

            {/* Heatmap - 订单密度热力图 */}
            {showHeatmap && heatmapData.map((point, index) => {
              const radius = Math.max(6, Math.min(25, point.intensity * 25))
              const opacity = Math.max(0.2, Math.min(0.6, point.intensity * 0.6))
              
              return (
                <Marker key={`heatmap-${index}`} coordinates={point.coordinates}>
                  <g>
                    <circle
                      cx={0}
                      cy={0}
                      r={radius}
                      fill="url(#operationsHeatmapGradient)"
                      opacity={opacity * 0.7}
                    />
                    <circle
                      cx={0}
                      cy={0}
                      r={radius * 0.6}
                      fill="url(#operationsHeatmapGradient)"
                      opacity={opacity}
                      stroke="#8b5cf6"
                      strokeWidth={0.5}
                      strokeOpacity={0.8}
                    />
                    {/* 显示订单数量标签 */}
                    {point.orderCount > 10 && (
                      <text
                        textAnchor="middle"
                        y={4}
                        className="text-xs font-bold fill-white"
                        style={{ fontSize: '10px' }}
                      >
                        {point.orderCount}
                      </text>
                    )}
                  </g>
                </Marker>
              )
            })}

            {/* Warehouse markers */}
            {dashboardData.fulfillmentData.warehouses.map((warehouse) => (
              <Marker key={warehouse.id} coordinates={warehouse.coordinates}>
                <g>
                  <rect
                    x={-10}
                    y={-10}
                    width={20}
                    height={20}
                    fill="#8b5cf6"
                    stroke="#ffffff"
                    strokeWidth={2}
                    rx={3}
                  />
                  <text
                    textAnchor="middle"
                    y={-15}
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
              <div className="p-2 bg-purple-50 rounded-lg">
                <Flame className="w-4 h-4 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 text-sm">订单密度热力图</h4>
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
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-600 to-purple-500 opacity-80"></div>
              <span className="text-gray-700">高订单密度区域</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-purple-400 opacity-60"></div>
              <span className="text-gray-700">中等订单密度区域</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-purple-400 opacity-40"></div>
              <span className="text-gray-700">低订单密度区域</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-600">
            显示 {heatmapData.length} 个区域，共 {filteredOrdersByTime.length} 个订单
          </div>
        </div>
      )}
    </div>
  )
}