import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { X, ZoomIn, ZoomOut, Search, RotateCcw, MapPin, Target, Calculator, Layers } from 'lucide-react'
import type { SmallParcelOrder, SmallParcelFilters, SmallParcelDashboardData, Warehouse } from '../types/smallParcel'
import { SmallParcelPanel } from './SmallParcelPanel'

const geoUrl = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-110m.json'

interface SmallParcelCoverageMapViewProps {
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

export function SmallParcelCoverageMapView({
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
}: SmallParcelCoverageMapViewProps) {
  // 默认聚焦到美国中部
  const [position, setPosition] = useState({ coordinates: [-98, 39] as [number, number], zoom: 3 })
  const [showCoverageZones, setShowCoverageZones] = useState(true)
  const [showOptimization, setShowOptimization] = useState(true)
  const [showCostAnalysis, setShowCostAnalysis] = useState(true)
  const [selectedWarehouse, setSelectedWarehouse] = useState<any | null>(null)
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

  // 仓库覆盖分析
  const warehouseCoverageAnalysis = useMemo(() => {
    const warehouses = dashboardData.fulfillmentData.warehouses
    
    return warehouses.map(warehouse => {
      // 计算该仓库服务的订单
      const warehouseOrders = filteredOrdersByTime.filter(order => 
        order.origin.warehouseId === warehouse.id
      )
      
      // 计算覆盖统计
      const totalOrders = warehouseOrders.length
      const totalRevenue = warehouseOrders.reduce((sum, order) => sum + order.shippingCost, 0)
      const avgShippingCost = totalRevenue / totalOrders || 0
      
      // 计算配送区域
      const serviceStates = new Set(warehouseOrders.map(order => order.destination.state))
      const serviceCities = new Set(warehouseOrders.map(order => order.destination.city))
      
      // 计算利用率
      const utilizationRate = (warehouse.currentVolume / warehouse.capacity) * 100
      
      // 计算成本效率
      const costEfficiency = totalOrders > 0 ? (totalOrders / warehouse.operatingCost) * 1000 : 0
      
      return {
        ...warehouse,
        totalOrders,
        totalRevenue: Math.round(totalRevenue),
        avgShippingCost: Math.round(avgShippingCost * 100) / 100,
        serviceStates: serviceStates.size,
        serviceCities: serviceCities.size,
        utilizationRate: Math.round(utilizationRate),
        costEfficiency: Math.round(costEfficiency),
        // 模拟覆盖半径（基于订单分布）
        oneDayRadius: 300 + (totalOrders / 10), // 基础300km + 订单密度调整
        twoDayRadius: 800 + (totalOrders / 5)   // 基础800km + 订单密度调整
      }
    })
  }, [dashboardData.fulfillmentData.warehouses, filteredOrdersByTime])

  // 最优发货推荐
  const optimizationRecommendations = useMemo(() => {
    // 分析订单密度高但仓库覆盖不足的区域
    const ordersByState = filteredOrdersByTime.reduce((acc, order) => {
      const state = order.destination.state
      if (!acc[state]) {
        acc[state] = { orders: [], avgCost: 0, totalCost: 0 }
      }
      acc[state].orders.push(order)
      acc[state].totalCost += order.shippingCost
      return acc
    }, {} as Record<string, any>)

    // 计算每个州的平均成本和推荐
    const stateAnalysis = Object.entries(ordersByState).map(([state, data]) => {
      const avgCost = data.totalCost / data.orders.length
      const orderCount = data.orders.length
      
      // 找到最近的仓库
      const sampleOrder = data.orders[0]
      const nearestWarehouse = warehouseCoverageAnalysis.reduce((nearest, warehouse) => {
        const distance = calculateDistance(
          sampleOrder.destination.coordinates,
          warehouse.coordinates
        )
        return !nearest || distance < nearest.distance 
          ? { warehouse, distance }
          : nearest
      }, null as any)

      return {
        state,
        orderCount,
        avgCost: Math.round(avgCost * 100) / 100,
        totalRevenue: Math.round(data.totalCost),
        nearestWarehouse: nearestWarehouse?.warehouse.name || 'N/A',
        distance: Math.round(nearestWarehouse?.distance || 0),
        recommendation: orderCount > 100 && avgCost > 15 ? 'new_warehouse' : 
                      orderCount > 50 && avgCost > 12 ? 'expand_coverage' : 'optimize_routing'
      }
    }).sort((a, b) => b.orderCount - a.orderCount).slice(0, 10)

    return stateAnalysis
  }, [filteredOrdersByTime, warehouseCoverageAnalysis])

  // 计算两点间距离（简化版）
  const calculateDistance = (coord1: [number, number], coord2: [number, number]) => {
    const [lng1, lat1] = coord1
    const [lng2, lat2] = coord2
    const R = 6371 // 地球半径（公里）
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLng = (lng2 - lng1) * Math.PI / 180
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R * c
  }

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
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <MapPin className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">仓库覆盖</h1>
            <p className="text-sm text-gray-600">覆盖范围分析、最优发货推荐</p>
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
                  placeholder="Search warehouse, city, state..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm w-80 bg-gray-50/50 transition-all hover:bg-white hover:shadow-sm"
                />
              </div>
            )}
            {onFiltersChange && filters && availableWarehouses.length > 0 && (
              <select
                value={filters.warehouses.length === 1 ? filters.warehouses[0] : 'all'}
                onChange={(e) => onFiltersChange({ 
                  ...filters, 
                  warehouses: e.target.value === 'all' ? [] : [e.target.value] 
                })}
                className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm bg-gray-50/50 hover:bg-white transition-all cursor-pointer hover:shadow-sm min-w-[180px]"
              >
                <option value="all">All Warehouses</option>
                {availableWarehouses.map(warehouse => (
                  <option key={warehouse} value={warehouse}>{warehouse}</option>
                ))}
              </select>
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

      {/* Coverage Analysis Panel */}
      {showCoverageZones && (
        <div className={`absolute ${(onSearchChange || onFiltersChange) ? 'top-64' : 'top-24'} left-4 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[220px] backdrop-blur-md bg-white/95`}>
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-green-50 rounded-lg">
                <Target className="w-4 h-4 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">覆盖分析</h3>
            </div>
            <button
              onClick={() => setShowCoverageZones(false)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close Coverage Analysis"
            >
              <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
            </button>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 font-medium">总仓库数</span>
              <span className="font-bold text-gray-900 px-2.5 py-1 bg-gray-100 rounded-lg">{warehouseCoverageAnalysis.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">平均利用率</span>
              <span className="font-semibold text-blue-600 px-2.5 py-1 bg-blue-50 rounded-lg">
                {Math.round(warehouseCoverageAnalysis.reduce((sum, w) => sum + w.utilizationRate, 0) / warehouseCoverageAnalysis.length)}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">服务州数</span>
              <span className="font-semibold text-green-600 px-2.5 py-1 bg-green-50 rounded-lg">
                {new Set(filteredOrdersByTime.map(o => o.destination.state)).size}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">服务城市数</span>
              <span className="font-semibold text-purple-600 px-2.5 py-1 bg-purple-50 rounded-lg">
                {new Set(filteredOrdersByTime.map(o => o.destination.city)).size}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Optimization Recommendations Panel */}
      {showOptimization && (
        <div className={`absolute ${(onSearchChange || onFiltersChange) ? 'top-64' : 'top-24'} left-64 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[250px] backdrop-blur-md bg-white/95`}>
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-yellow-50 rounded-lg">
                <Calculator className="w-4 h-4 text-yellow-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">优化推荐</h3>
            </div>
            <button
              onClick={() => setShowOptimization(false)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close Optimization"
            >
              <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
            </button>
          </div>
          <div className="space-y-2 text-sm max-h-64 overflow-y-auto">
            {optimizationRecommendations.slice(0, 5).map((rec, index) => (
              <div key={rec.state} className="p-2 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900">{rec.state}</span>
                  <span className="text-xs text-gray-600">{rec.orderCount} 订单</span>
                </div>
                <div className="text-xs text-gray-600 mb-1">
                  平均成本: ${rec.avgCost} | 距离: {rec.distance}km
                </div>
                <div className={`text-xs px-2 py-1 rounded ${
                  rec.recommendation === 'new_warehouse' ? 'bg-red-100 text-red-700' :
                  rec.recommendation === 'expand_coverage' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {rec.recommendation === 'new_warehouse' ? '建议新建仓库' :
                   rec.recommendation === 'expand_coverage' ? '扩大覆盖范围' :
                   '优化路由'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cost Analysis Panel */}
      {showCostAnalysis && (
        <div className={`absolute ${(onSearchChange || onFiltersChange) ? 'top-64' : 'top-24'} right-4 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[200px] backdrop-blur-md bg-white/95`}>
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Layers className="w-4 h-4 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">成本分析</h3>
            </div>
            <button
              onClick={() => setShowCostAnalysis(false)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close Cost Analysis"
            >
              <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
            </button>
          </div>
          <div className="space-y-2 text-sm">
            {warehouseCoverageAnalysis.slice(0, 4).map((warehouse, index) => (
              <div key={warehouse.id} className="p-2 bg-gray-50 rounded-lg">
                <div className="font-medium text-gray-900 mb-1">{warehouse.name.split(' ')[0]}</div>
                <div className="text-xs text-gray-600 space-y-1">
                  <div>订单: {warehouse.totalOrders}</div>
                  <div>利用率: {warehouse.utilizationRate}%</div>
                  <div>效率: {warehouse.costEfficiency}</div>
                  <div>平均成本: ${warehouse.avgShippingCost}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Zoom Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 bg-white rounded-xl shadow-xl border border-gray-200 p-2 backdrop-blur-md bg-white/95">
        <button
          onClick={handleZoomIn}
          className="p-3 bg-transparent rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 transition-all flex items-center justify-center group active:scale-95"
          title="Zoom In (Scroll Up)"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-gray-200"></div>
        <button
          onClick={handleZoomOut}
          className="p-3 bg-transparent rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 transition-all flex items-center justify-center group active:scale-95"
          title="Zoom Out (Scroll Down)"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-gray-200"></div>
        <button
          onClick={handleResetZoom}
          className="p-3 bg-transparent rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 transition-all flex items-center justify-center group active:scale-95"
          title="Reset View"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-gray-200"></div>
        <button
          onClick={() => setShowCoverageZones(!showCoverageZones)}
          className={`p-3 rounded-lg transition-all flex items-center justify-center group active:scale-95 ${
            showCoverageZones ? 'bg-green-50 text-green-600' : 'bg-transparent text-gray-700 hover:bg-gray-50'
          }`}
          title={showCoverageZones ? "Hide Coverage Zones" : "Show Coverage Zones"}
        >
          <Target className="w-5 h-5" />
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

            {/* Coverage Zones */}
            {showCoverageZones && warehouseCoverageAnalysis.map((warehouse) => (
              <g key={`coverage-${warehouse.id}`}>
                {/* 2天配送圈 */}
                <Marker coordinates={warehouse.coordinates}>
                  <circle
                    r={Math.min(warehouse.twoDayRadius / 50, 100)} // 缩放到地图比例
                    fill="none"
                    stroke="#10b981"
                    strokeWidth={1}
                    strokeOpacity={0.4}
                    strokeDasharray="5,5"
                  />
                </Marker>
                {/* 1天配送圈 */}
                <Marker coordinates={warehouse.coordinates}>
                  <circle
                    r={Math.min(warehouse.oneDayRadius / 50, 60)} // 缩放到地图比例
                    fill="none"
                    stroke="#059669"
                    strokeWidth={2}
                    strokeOpacity={0.6}
                  />
                </Marker>
              </g>
            ))}

            {/* Warehouse markers */}
            {warehouseCoverageAnalysis.map((warehouse) => (
              <Marker 
                key={warehouse.id} 
                coordinates={warehouse.coordinates}
                onClick={() => setSelectedWarehouse(selectedWarehouse?.id === warehouse.id ? null : warehouse)}
              >
                <g className="cursor-pointer">
                  <rect
                    x={-12}
                    y={-12}
                    width={24}
                    height={24}
                    fill="#10b981"
                    stroke="#ffffff"
                    strokeWidth={2}
                    rx={4}
                    className="hover:fill-green-600 transition-colors"
                  />
                  <text
                    textAnchor="middle"
                    y={4}
                    className="text-xs font-bold fill-white"
                    style={{ fontSize: '10px' }}
                  >
                    {warehouse.totalOrders}
                  </text>
                  <text
                    textAnchor="middle"
                    y={-18}
                    className="text-xs font-medium fill-gray-700"
                  >
                    {warehouse.name.split(' ')[0]}
                  </text>
                </g>
              </Marker>
            ))}

            {/* Order destination markers */}
            {filteredOrdersByTime.slice(0, 100).map((order) => (
              <Marker 
                key={order.id} 
                coordinates={order.destination.coordinates}
              >
                <circle
                  r={2}
                  fill="#8b5cf6"
                  stroke="#ffffff"
                  strokeWidth={0.5}
                  className="cursor-pointer hover:r-3 transition-all"
                  onClick={() => onOrderSelect(order)}
                />
              </Marker>
            ))}

          </ZoomableGroup>
        </ComposableMap>
      </div>

      {/* Selected Warehouse Detail Panel */}
      {selectedWarehouse && (
        <div className="absolute bottom-24 left-4 z-10 max-w-md animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 backdrop-blur-md bg-white/95 p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">{selectedWarehouse.name}</h4>
              <button
                onClick={() => setSelectedWarehouse(null)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-gray-600">订单量</div>
                <div className="font-bold text-gray-900">{selectedWarehouse.totalOrders.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-gray-600">利用率</div>
                <div className={`font-bold ${
                  selectedWarehouse.utilizationRate > 80 ? 'text-red-600' :
                  selectedWarehouse.utilizationRate > 60 ? 'text-yellow-600' : 'text-green-600'
                }`}>
                  {selectedWarehouse.utilizationRate}%
                </div>
              </div>
              <div>
                <div className="text-gray-600">服务州数</div>
                <div className="font-bold text-gray-900">{selectedWarehouse.serviceStates}</div>
              </div>
              <div>
                <div className="text-gray-600">服务城市数</div>
                <div className="font-bold text-gray-900">{selectedWarehouse.serviceCities}</div>
              </div>
              <div>
                <div className="text-gray-600">平均成本</div>
                <div className="font-bold text-gray-900">${selectedWarehouse.avgShippingCost}</div>
              </div>
              <div>
                <div className="text-gray-600">成本效率</div>
                <div className="font-bold text-gray-900">{selectedWarehouse.costEfficiency}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detail Panel for selected order */}
      {selectedOrder && (
        <div className="absolute bottom-24 right-4 z-10 max-w-md animate-in slide-in-from-bottom-4 duration-300">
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

      {/* Coverage Legend */}
      <div className="absolute bottom-4 left-4 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[200px] backdrop-blur-md bg-white/95">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-2 bg-green-50 rounded-lg">
            <MapPin className="w-4 h-4 text-green-600" />
          </div>
          <h4 className="font-semibold text-gray-900 text-sm">覆盖范围图例</h4>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-green-700 rounded"></div>
            <span className="text-gray-700">1天配送圈</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-green-500 border-dashed rounded"></div>
            <span className="text-gray-700">2天配送圈</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-600 rounded"></div>
            <span className="text-gray-700">仓库位置</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
            <span className="text-gray-700">订单目的地</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-600">
          显示 {Math.min(100, filteredOrdersByTime.length)} / {filteredOrdersByTime.length} 个订单
        </div>
      </div>
    </div>
  )
}