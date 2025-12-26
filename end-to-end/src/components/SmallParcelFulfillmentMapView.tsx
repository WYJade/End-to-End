import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { X, ZoomIn, ZoomOut, Search, RotateCcw, Truck, Clock, AlertTriangle, Activity } from 'lucide-react'
import type { SmallParcelOrder, SmallParcelFilters, SmallParcelDashboardData } from '../types/smallParcel'
import { SmallParcelPanel } from './SmallParcelPanel'

const geoUrl = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-110m.json'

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

interface SmallParcelFulfillmentMapViewProps {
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

const statusLabels = {
  'picked_up': '已揽收',
  'in_transit': '运输中',
  'out_for_delivery': '派送中',
  'delivered': '已送达',
  'exception': '异常',
  'pending': '待处理'
}

export function SmallParcelFulfillmentMapView({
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
}: SmallParcelFulfillmentMapViewProps) {
  // 默认聚焦到美国中部
  const [position, setPosition] = useState({ coordinates: [-98, 39] as [number, number], zoom: 3 })
  const [showStatistics, setShowStatistics] = useState(true)
  const [showExceptionAlert, setShowExceptionAlert] = useState(true)
  const [showRoutes, setShowRoutes] = useState(false)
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

  // 履约统计信息
  const fulfillmentStats = useMemo(() => {
    const totalOrders = filteredOrdersByTime.length
    const statusCounts = filteredOrdersByTime.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const delivered = statusCounts.delivered || 0
    const inTransit = statusCounts.in_transit || 0
    const outForDelivery = statusCounts.out_for_delivery || 0
    const exceptions = statusCounts.exception || 0
    const pending = statusCounts.pending || 0

    const onTimeRate = totalOrders > 0 ? Math.round((delivered / totalOrders) * 100) : 0
    const exceptionRate = totalOrders > 0 ? Math.round((exceptions / totalOrders) * 100) : 0

    // 计算平均履约时间
    const deliveredOrders = filteredOrdersByTime.filter(o => o.status === 'delivered' && o.actualDelivery && o.pickupDate)
    const avgFulfillmentTime = deliveredOrders.length > 0 
      ? Math.round(deliveredOrders.reduce((sum, order) => {
          const pickup = new Date(order.pickupDate!).getTime()
          const delivery = new Date(order.actualDelivery!).getTime()
          return sum + (delivery - pickup) / (1000 * 60 * 60 * 24)
        }, 0) / deliveredOrders.length * 10) / 10
      : 0

    return {
      totalOrders,
      delivered,
      inTransit,
      outForDelivery,
      exceptions,
      pending,
      onTimeRate,
      exceptionRate,
      avgFulfillmentTime
    }
  }, [filteredOrdersByTime])

  // 异常订单分析
  const exceptionAnalysis = useMemo(() => {
    const exceptionOrders = filteredOrdersByTime.filter(order => order.status === 'exception')
    const exceptionTypes = exceptionOrders.reduce((acc, order) => {
      if (order.exception) {
        acc[order.exception.type] = (acc[order.exception.type] || 0) + 1
      }
      return acc
    }, {} as Record<string, number>)

    const criticalExceptions = exceptionOrders.filter(order => 
      order.exception && ['lost', 'damage'].includes(order.exception.type)
    ).length

    return {
      totalExceptions: exceptionOrders.length,
      exceptionTypes,
      criticalExceptions,
      topExceptionType: Object.entries(exceptionTypes).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'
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
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Truck className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">履约进度</h1>
            <p className="text-sm text-gray-600">实时状态跟踪、异常监控、时效分析</p>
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
                  className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-80 bg-gray-50/50 transition-all hover:bg-white hover:shadow-sm"
                />
              </div>
            )}
            {onFiltersChange && filters && (
              <>
                <select
                  value={filters.statuses.length === 1 ? filters.statuses[0] : 'all'}
                  onChange={(e) => onFiltersChange({ 
                    ...filters, 
                    statuses: e.target.value === 'all' ? [] : [e.target.value] 
                  })}
                  className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-gray-50/50 hover:bg-white transition-all cursor-pointer hover:shadow-sm"
                >
                  <option value="all">All Status</option>
                  {Object.entries(statusLabels).map(([status, label]) => (
                    <option key={status} value={status}>{label}</option>
                  ))}
                </select>
                <select
                  value={filters.carriers.length === 1 ? filters.carriers[0] : 'all'}
                  onChange={(e) => onFiltersChange({ 
                    ...filters, 
                    carriers: e.target.value === 'all' ? [] : [e.target.value] 
                  })}
                  className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-gray-50/50 hover:bg-white transition-all cursor-pointer hover:shadow-sm"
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
                    className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-gray-50/50 hover:bg-white transition-all cursor-pointer hover:shadow-sm min-w-[180px]"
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

      {/* Fulfillment Statistics Panel */}
      {showStatistics && (
        <div className={`absolute ${(onSearchChange || onFiltersChange) ? 'top-64' : 'top-24'} left-4 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[220px] backdrop-blur-md bg-white/95`}>
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Activity className="w-4 h-4 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">履约指标</h3>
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
              <span className="font-bold text-gray-900 px-2.5 py-1 bg-gray-100 rounded-lg">{fulfillmentStats.totalOrders.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">运输中</span>
              <span className="font-semibold text-blue-600 px-2.5 py-1 bg-blue-50 rounded-lg">{fulfillmentStats.inTransit}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">派送中</span>
              <span className="font-semibold text-orange-600 px-2.5 py-1 bg-orange-50 rounded-lg">{fulfillmentStats.outForDelivery}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">已送达</span>
              <span className="font-semibold text-green-600 px-2.5 py-1 bg-green-50 rounded-lg">{fulfillmentStats.delivered}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">准时率</span>
              <span className={`font-semibold px-2.5 py-1 rounded-lg ${
                fulfillmentStats.onTimeRate >= 90 ? 'text-green-600 bg-green-50' : 
                fulfillmentStats.onTimeRate >= 80 ? 'text-yellow-600 bg-yellow-50' : 
                'text-red-600 bg-red-50'
              }`}>
                {fulfillmentStats.onTimeRate}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">平均时效</span>
              <span className="font-semibold text-purple-600 px-2.5 py-1 bg-purple-50 rounded-lg">{fulfillmentStats.avgFulfillmentTime}天</span>
            </div>
          </div>
        </div>
      )}

      {/* Exception Alert Panel */}
      {showExceptionAlert && exceptionAnalysis.totalExceptions > 0 && (
        <div className={`absolute ${(onSearchChange || onFiltersChange) ? 'top-64' : 'top-24'} left-64 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[200px] backdrop-blur-md bg-white/95`}>
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-red-50 rounded-lg">
                <AlertTriangle className="w-4 h-4 text-red-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">异常监控</h3>
            </div>
            <button
              onClick={() => setShowExceptionAlert(false)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close Exception Alert"
            >
              <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
            </button>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">异常订单</span>
              <span className="font-semibold text-red-600 px-2.5 py-1 bg-red-50 rounded-lg">{exceptionAnalysis.totalExceptions}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">异常率</span>
              <span className={`font-semibold px-2.5 py-1 rounded-lg ${
                fulfillmentStats.exceptionRate <= 2 ? 'text-green-600 bg-green-50' : 
                fulfillmentStats.exceptionRate <= 5 ? 'text-yellow-600 bg-yellow-50' : 
                'text-red-600 bg-red-50'
              }`}>
                {fulfillmentStats.exceptionRate}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">严重异常</span>
              <span className="font-semibold text-red-600 px-2.5 py-1 bg-red-50 rounded-lg">{exceptionAnalysis.criticalExceptions}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">主要类型</span>
              <span className="font-semibold text-orange-600 px-2.5 py-1 bg-orange-50 rounded-lg text-xs">{exceptionAnalysis.topExceptionType}</span>
            </div>
          </div>
        </div>
      )}

      {/* Zoom Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 bg-white rounded-xl shadow-xl border border-gray-200 p-2 backdrop-blur-md bg-white/95">
        <button
          onClick={handleZoomIn}
          className="p-3 bg-transparent rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all flex items-center justify-center group active:scale-95"
          title="Zoom In (Scroll Up)"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-gray-200"></div>
        <button
          onClick={handleZoomOut}
          className="p-3 bg-transparent rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all flex items-center justify-center group active:scale-95"
          title="Zoom Out (Scroll Down)"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-gray-200"></div>
        <button
          onClick={handleResetZoom}
          className="p-3 bg-transparent rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all flex items-center justify-center group active:scale-95"
          title="Reset View"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-gray-200"></div>
        <button
          onClick={() => setShowRoutes(!showRoutes)}
          className={`p-3 rounded-lg transition-all flex items-center justify-center group active:scale-95 ${
            showRoutes ? 'bg-blue-50 text-blue-600' : 'bg-transparent text-gray-700 hover:bg-gray-50'
          }`}
          title={showRoutes ? "Hide Routes" : "Show Routes"}
        >
          <Clock className="w-5 h-5" />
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

            {/* Status markers for fulfillment tracking */}
            {filteredOrdersByTime.slice(0, 50).map((order) => (
              <Marker 
                key={order.orderId} 
                coordinates={order.destination.coordinates}
                onClick={() => onOrderSelect(order)}
              >
                <circle
                  r={6}
                  fill={getStatusColor(order.status)}
                  stroke="#ffffff"
                  strokeWidth={2}
                  style={{ cursor: 'pointer' }}
                />
              </Marker>
            ))}

            {/* Order markers - 按状态显示不同样式 */}
            {filteredOrdersByTime.slice(0, 200).map((order) => {
              const color = getStatusColor(order.status)
              const isException = order.status === 'exception'
              const isInTransit = order.status === 'in_transit' || order.status === 'out_for_delivery'
              
              return (
                <Marker 
                  key={order.id} 
                  coordinates={order.destination.coordinates}
                >
                  <g>
                    {/* 异常订单特殊标记 */}
                    {isException && (
                      <circle
                        r={8}
                        fill="none"
                        stroke="#dc2626"
                        strokeWidth={2}
                        className="animate-pulse"
                      />
                    )}
                    
                    {/* 运输中订单动画效果 */}
                    {isInTransit && (
                      <circle
                        r={6}
                        fill="none"
                        stroke={color}
                        strokeWidth={1}
                        opacity={0.6}
                        className="animate-ping"
                      />
                    )}
                    
                    {/* 主要标记 */}
                    <circle
                      r={isException ? 5 : 4}
                      fill={color}
                      stroke="#ffffff"
                      strokeWidth={1.5}
                      className="cursor-pointer hover:r-6 transition-all"
                      onClick={() => onOrderSelect(order)}
                    />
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
                    fill="#3b82f6"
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

      {/* Status Legend */}
      <div className="absolute top-4 right-20 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[200px] backdrop-blur-md bg-white/95">
        <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Truck className="w-4 h-4 text-blue-600" />
            </div>
            <h4 className="font-semibold text-gray-900 text-sm">履约状态</h4>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          {Object.entries(statusLabels).map(([status, label]) => (
            <div key={status} className="flex items-center gap-2">
              <div 
                className="w-4 h-4 rounded-full border-2 border-white shadow-md flex-shrink-0" 
                style={{ backgroundColor: getStatusColor(status) }} 
              />
              <span className="text-gray-700 font-medium">{label}</span>
              <span className="text-gray-500 text-xs ml-auto">
                {fulfillmentStats[status as keyof typeof fulfillmentStats] || 0}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-600">
          显示 {Math.min(200, filteredOrdersByTime.length)} / {filteredOrdersByTime.length} 个订单
        </div>
      </div>
    </div>
  )
}