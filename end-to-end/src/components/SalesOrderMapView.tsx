import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { ComposableMap, Geographies, Geography, Line, Marker, ZoomableGroup } from 'react-simple-maps'
import { MapPin, Package, Truck, X, ShoppingCart, ZoomIn, ZoomOut, Layers, List, Search, RotateCcw } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import type { SalesOrder, SalesOrderStatus } from '@/types/scope1'
import { formatDate } from '@/lib/utils'
import { SalesOrderPanel } from './SalesOrderPanel'
import type { SalesOrderFilters } from '@/pages/SalesOrders'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

interface SalesOrderMapViewProps {
  orders: SalesOrder[]
  selectedOrder: SalesOrder | null
  onOrderSelect: (order: SalesOrder | null) => void
  searchQuery?: string
  onSearchChange?: (query: string) => void
  filters?: SalesOrderFilters
  onFiltersChange?: (filters: SalesOrderFilters) => void
  availablePlatforms?: string[]
}

// 获取订单状态对应的颜色
const getStatusColor = (status: SalesOrderStatus): string => {
  const colorMap: Record<SalesOrderStatus, string> = {
    'Processing': '#9CA3AF',
    'Shipped': '#3B82F6',
    'In Transit': '#F59E0B',
    'Out for Delivery': '#FCD34D',
    'Delivered': '#10B981',
    'Cancelled': '#EF4444',
    'Pending': '#9CA3AF',
  }
  return colorMap[status] || '#9CA3AF'
}

// 获取路线样式
const getRouteStyle = (status: SalesOrderStatus, isSelected: boolean) => {
  const color = getStatusColor(status)
  const isPending = status === 'Pending' || status === 'Processing' || status === 'Cancelled'
  const isInTransit = status === 'In Transit' || status === 'Out for Delivery'
  
  return {
    stroke: isSelected ? '#8B5CF6' : color,
    strokeWidth: isSelected ? 4 : isInTransit ? 3 : isPending ? 1.5 : 2,
    strokeDasharray: isPending ? '5,5' : 'none',
    opacity: status === 'Delivered' ? 0.5 : isSelected ? 0.9 : 0.7,
  }
}

// 标记聚合接口
interface ClusteredMarker {
  coordinates: [number, number]
  orders: SalesOrder[]
  type: 'origin' | 'destination' | 'current'
  locationName: string
}

export function SalesOrderMapView({
  orders,
  selectedOrder,
  onOrderSelect,
  searchQuery = '',
  onSearchChange,
  filters,
  onFiltersChange,
  availablePlatforms = [],
}: SalesOrderMapViewProps) {
  const [position, setPosition] = useState({ coordinates: [-100, 40] as [number, number], zoom: 1.5 })
  const [tooltipContent, setTooltipContent] = useState<string>('')
  const [tooltipPosition, setTooltipPosition] = useState<{ x: number; y: number } | null>(null)
  const [showRoutes, setShowRoutes] = useState(true)
  const [showLegend, setShowLegend] = useState(true)
  const [showStatistics, setShowStatistics] = useState(true)
  const [hoveredMarkerId, setHoveredMarkerId] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const mapRef = useRef<HTMLDivElement>(null)

  // 聚合相同位置的标记
  const clusteredMarkers = useMemo(() => {
    const clusters = new Map<string, ClusteredMarker>()
    
    orders.forEach(order => {
      // 起点标记（仓库）
      if (order.originLocation?.coordinates || order.warehouseCoordinates) {
        const coords = order.originLocation?.coordinates || order.warehouseCoordinates!
        const locationName = order.originLocation 
          ? `${order.originLocation.city}, ${order.originLocation.state || order.originLocation.country}`
          : order.warehouseLocation || 'Warehouse'
        const key = `origin-${Math.round(coords[0] * 100) / 100}-${Math.round(coords[1] * 100) / 100}`
        
        if (clusters.has(key)) {
          clusters.get(key)!.orders.push(order)
        } else {
          clusters.set(key, {
            coordinates: coords,
            orders: [order],
            type: 'origin',
            locationName,
          })
        }
      }
      
      // 终点标记（客户地址）
      if (order.destinationLocation?.coordinates || order.customer?.coordinates) {
        const coords = order.destinationLocation?.coordinates || order.customer!.coordinates!
        const locationName = order.destinationLocation
          ? `${order.destinationLocation.city}, ${order.destinationLocation.state || order.destinationLocation.country}`
          : order.customer?.address || 'Customer'
        const key = `destination-${Math.round(coords[0] * 100) / 100}-${Math.round(coords[1] * 100) / 100}`
        
        if (clusters.has(key)) {
          clusters.get(key)!.orders.push(order)
        } else {
          clusters.set(key, {
            coordinates: coords,
            orders: [order],
            type: 'destination',
            locationName,
          })
        }
      }
      
      // 当前位置标记（如果订单在运输中）
      if ((order.status === 'In Transit' || order.status === 'Out for Delivery') && order.currentLocation?.coordinates) {
        const coords = order.currentLocation.coordinates
        const locationName = `${order.currentLocation.city}, ${order.currentLocation.state || order.currentLocation.country}`
        const key = `current-${Math.round(coords[0] * 100) / 100}-${Math.round(coords[1] * 100) / 100}`
        
        if (clusters.has(key)) {
          clusters.get(key)!.orders.push(order)
        } else {
          clusters.set(key, {
            coordinates: coords,
            orders: [order],
            type: 'current',
            locationName,
          })
        }
      }
    })
    
    return Array.from(clusters.values())
  }, [orders])

  // 计算最佳视图位置
  const calculateBestView = useCallback(() => {
    const allCoords: [number, number][] = []
    
    orders.forEach(order => {
      if (order.originLocation?.coordinates) {
        allCoords.push(order.originLocation.coordinates)
      } else if (order.warehouseCoordinates) {
        allCoords.push(order.warehouseCoordinates)
      }
      if (order.destinationLocation?.coordinates) {
        allCoords.push(order.destinationLocation.coordinates)
      } else if (order.customer?.coordinates) {
        allCoords.push(order.customer.coordinates)
      }
      if (order.currentLocation?.coordinates) {
        allCoords.push(order.currentLocation.coordinates)
      }
    })
    
    if (allCoords.length > 0) {
      const avgLng = allCoords.reduce((sum, coord) => sum + coord[0], 0) / allCoords.length
      const avgLat = allCoords.reduce((sum, coord) => sum + coord[1], 0) / allCoords.length
      
      // 计算范围以确定缩放级别
      const lngs = allCoords.map(c => c[0])
      const lats = allCoords.map(c => c[1])
      const lngRange = Math.max(...lngs) - Math.min(...lngs)
      const latRange = Math.max(...lats) - Math.min(...lats)
      const maxRange = Math.max(lngRange, latRange)
      
      let zoom = 1.5
      if (maxRange > 50) {
        zoom = 1
      } else if (maxRange > 20) {
        zoom = 1.5
      } else if (maxRange > 10) {
        zoom = 2
      } else {
        zoom = 3
      }
      
      return {
        coordinates: [avgLng, avgLat] as [number, number],
        zoom
      }
    }
    
    return { coordinates: [-100, 40] as [number, number], zoom: 1.5 }
  }, [orders])

  // 初始化地图位置
  useEffect(() => {
    const bestView = calculateBestView()
    setPosition(bestView)
  }, [calculateBestView])

  // 处理标记点击
  const handleMarkerClick = useCallback((cluster: ClusteredMarker) => {
    if (cluster.orders.length === 1) {
      // 单个订单，直接选择
      if (selectedOrder?.id === cluster.orders[0].id) {
        onOrderSelect(null)
      } else {
        onOrderSelect(cluster.orders[0])
      }
    } else {
      // 多个订单，选择第一个或切换
      if (selectedOrder && cluster.orders.some(order => order.id === selectedOrder.id)) {
        onOrderSelect(null)
      } else {
        onOrderSelect(cluster.orders[0])
      }
    }
  }, [selectedOrder, onOrderSelect])

  // 处理标记悬停
  const handleMarkerMouseEnter = useCallback((cluster: ClusteredMarker, event: React.MouseEvent) => {
    const count = cluster.orders.length
    
    if (count === 1) {
      const order = cluster.orders[0]
      setTooltipContent(`${order.orderNumber}\n${cluster.locationName}\n${order.productName}\nStatus: ${order.status}`)
    } else {
      const statusCounts = cluster.orders.reduce((acc, order) => {
        acc[order.status] = (acc[order.status] || 0) + 1
        return acc
      }, {} as Record<string, number>)
      const statusSummary = Object.entries(statusCounts)
        .map(([status, count]) => `${status}: ${count}`)
        .join(', ')
      setTooltipContent(`${count} Orders\n${cluster.locationName}\n${statusSummary}`)
    }
    
    if (mapRef.current) {
      const rect = mapRef.current.getBoundingClientRect()
      setTooltipPosition({ x: event.clientX - rect.left, y: event.clientY - rect.top })
    }
    setHoveredMarkerId(cluster.coordinates.join(','))
  }, [])

  const handleMarkerMouseLeave = useCallback(() => {
    setTooltipContent('')
    setTooltipPosition(null)
    setHoveredMarkerId(null)
  }, [])

  // 获取路线数据
  const routes = useMemo(() => {
    if (!showRoutes) return []
    
    return orders
      .filter(order => {
        const hasOrigin = order.originLocation?.coordinates || order.warehouseCoordinates
        const hasDestination = order.destinationLocation?.coordinates || order.customer?.coordinates
        return hasOrigin && hasDestination
      })
      .map(order => {
        const originCoords = order.originLocation?.coordinates || order.warehouseCoordinates!
        const destCoords = order.destinationLocation?.coordinates || order.customer!.coordinates!
        const currentCoords = order.currentLocation?.coordinates
        
        // 如果订单在运输中且有当前位置，路线从起点到当前位置；否则从起点到终点
        const toCoords = (order.status === 'In Transit' || order.status === 'Out for Delivery') && currentCoords
          ? currentCoords
          : destCoords
        
        return {
          id: order.id,
          orderId: order.id,
          from: originCoords,
          to: toCoords,
          status: order.status,
        }
      })
  }, [orders, showRoutes])

  // 统计信息
  const stats = useMemo(() => {
    return {
      total: orders.length,
      processing: orders.filter(o => o.status === 'Processing').length,
      shipped: orders.filter(o => o.status === 'Shipped').length,
      inTransit: orders.filter(o => o.status === 'In Transit').length,
      outForDelivery: orders.filter(o => o.status === 'Out for Delivery').length,
      delivered: orders.filter(o => o.status === 'Delivered').length,
      cancelled: orders.filter(o => o.status === 'Cancelled').length,
    }
  }, [orders])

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
          // 向上滚动 - 放大
          return { ...pos, zoom: Math.min(pos.zoom * 1.15, 10) }
        } else {
          // 向下滚动 - 缩小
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
      {/* Search and Filters Panel */}
      {(onSearchChange || onFiltersChange) && (
        <div className="absolute top-4 left-4 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-3 flex items-center gap-3 backdrop-blur-md bg-white/95">
          {onSearchChange && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search orders, customer, tracking#..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-80 bg-gray-50/50 transition-all hover:bg-white hover:shadow-sm"
              />
            </div>
          )}
          {onFiltersChange && filters && (
            <>
              <select
                value={filters.platform}
                onChange={(e) => onFiltersChange({ ...filters, platform: e.target.value as any })}
                className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-gray-50/50 hover:bg-white transition-all cursor-pointer hover:shadow-sm"
              >
                <option value="all">All Platforms</option>
                {availablePlatforms.map(platform => (
                  <option key={platform} value={platform}>{platform}</option>
                ))}
              </select>
              <select
                value={filters.status}
                onChange={(e) => onFiltersChange({ ...filters, status: e.target.value as any })}
                className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-gray-50/50 hover:bg-white transition-all cursor-pointer hover:shadow-sm"
              >
                <option value="all">All Status</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="In Transit">In Transit</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </>
          )}
        </div>
      )}

      {/* Statistics Panel */}
      {showStatistics && (
        <div className={`absolute ${(onSearchChange || onFiltersChange) ? 'top-24' : 'top-4'} left-4 z-10 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[180px] backdrop-blur-md bg-white/95`}>
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Layers className="w-4 h-4 text-blue-600" />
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
              <span className="text-gray-600">Shipped</span>
              <span className="font-semibold text-blue-600 px-2.5 py-1 bg-blue-50 rounded-lg">{stats.shipped}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">In Transit</span>
              <span className="font-semibold text-orange-600 px-2.5 py-1 bg-orange-50 rounded-lg">{stats.inTransit}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Delivered</span>
              <span className="font-semibold text-green-600 px-2.5 py-1 bg-green-50 rounded-lg">{stats.delivered}</span>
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
          <Truck className="w-5 h-5" />
        </button>
      </div>

      {/* Legend */}
      {showLegend && (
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
              {(['Shipped', 'In Transit', 'Delivered', 'Processing', 'Cancelled'] as SalesOrderStatus[]).map(status => (
                <div key={status} className="flex items-center gap-2.5">
                  <div 
                    className="w-5 h-5 rounded-full border-2 border-white shadow-md flex-shrink-0" 
                    style={{ backgroundColor: getStatusColor(status) }} 
                  />
                  <span className="text-gray-700 font-medium">{status}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-3 border-t border-gray-100">
            <h5 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2.5">Markers</h5>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5">
                <span className="text-lg">📦</span>
                <span className="text-gray-700 font-medium">Origin (Warehouse)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-lg">📍</span>
                <span className="text-gray-700 font-medium">Destination (Customer)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-lg">🚚</span>
                <span className="text-gray-700 font-medium">Current Location</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Map */}
      <div 
        className="w-full h-full flex items-center justify-center overflow-hidden"
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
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
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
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

            {/* Routes */}
            {showRoutes && routes.map((route) => {
              const isSelected = selectedOrder?.id === route.orderId
              const routeStyle = getRouteStyle(route.status, isSelected)
              
              return (
                <React.Fragment key={route.id}>
                  <Line
                    from={route.from}
                    to={route.to}
                    stroke={routeStyle.stroke}
                    strokeWidth={routeStyle.strokeWidth}
                    strokeDasharray={routeStyle.strokeDasharray}
                    opacity={routeStyle.opacity}
                    strokeLinecap="round"
                    style={{ 
                      pointerEvents: 'none',
                      transition: 'all 0.3s ease'
                    }}
                  />
                  {/* Direction arrow for In Transit and Out for Delivery */}
                  {(route.status === 'In Transit' || route.status === 'Out for Delivery') && (
                    <Marker coordinates={route.to} draggable={false}>
                      <g transform="translate(-6, -6)">
                        <path
                          d="M 0 0 L -8 -4 L -8 4 Z"
                          fill={routeStyle.stroke}
                          opacity={routeStyle.opacity}
                          style={{ pointerEvents: 'none' }}
                        />
                      </g>
                    </Marker>
                  )}
                </React.Fragment>
              )
            })}

            {/* Markers */}
            {clusteredMarkers.map((cluster) => {
              const markerId = cluster.coordinates.join(',')
              const isHovered = hoveredMarkerId === markerId
              const isSelected = selectedOrder && cluster.orders.some(o => o.id === selectedOrder.id)
              const statusColor = getStatusColor(cluster.orders[0].status)
              
              // 根据类型选择图标
              let icon = '📦'
              if (cluster.type === 'destination') {
                icon = '📍'
              } else if (cluster.type === 'current') {
                icon = '🚚'
              }
              
              const baseSize = cluster.type === 'current' ? 8 : 7
              const markerSize = isSelected ? baseSize + 4 : isHovered ? baseSize + 2 : baseSize
              
              return (
                <Marker key={markerId} coordinates={cluster.coordinates} draggable={false}>
                  <g
                    onClick={() => handleMarkerClick(cluster)}
                    onMouseEnter={(e) => handleMarkerMouseEnter(cluster, e)}
                    onMouseLeave={handleMarkerMouseLeave}
                    style={{ 
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {/* Pulse animation for active orders */}
                    {(cluster.orders[0].status === 'Processing' || 
                      cluster.orders[0].status === 'In Transit' || 
                      cluster.orders[0].status === 'Out for Delivery') && (
                      <circle
                        cx={0}
                        cy={0}
                        r={markerSize + 6}
                        fill={statusColor}
                        opacity={0.2}
                      >
                        <animate
                          attributeName="r"
                          from={markerSize + 4}
                          to={markerSize + 12}
                          dur="2s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.4"
                          to="0"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                    
                    {/* Outer ring for hover/selection */}
                    {(isHovered || isSelected) && (
                      <circle
                        cx={0}
                        cy={0}
                        r={markerSize + 3}
                        fill="none"
                        stroke={isSelected ? '#8B5CF6' : statusColor}
                        strokeWidth={2}
                        opacity={0.6}
                        style={{
                          transition: 'all 0.2s ease'
                        }}
                      />
                    )}
                    
                    {/* Main marker circle */}
                    <circle
                      cx={0}
                      cy={0}
                      r={markerSize}
                      fill={statusColor}
                      stroke="white"
                      strokeWidth={isSelected ? 3 : 2}
                      style={{
                        filter: isSelected 
                          ? 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.8))' 
                          : isHovered
                          ? 'drop-shadow(0 2px 6px rgba(0,0,0,0.3))'
                          : 'drop-shadow(0 1px 3px rgba(0,0,0,0.2))',
                        transition: 'all 0.2s ease'
                      }}
                    />
                    
                    {/* Icon */}
                    <text
                      x={0}
                      y={0}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize={isSelected ? 16 : isHovered ? 14 : 12}
                      style={{ 
                        pointerEvents: 'none',
                        transition: 'font-size 0.2s ease',
                        userSelect: 'none'
                      }}
                    >
                      {icon}
                    </text>
                    
                    {/* Count badge for clustered markers */}
                    {cluster.orders.length > 1 && (
                      <>
                        <circle
                          cx={markerSize * 0.8}
                          cy={-markerSize * 0.8}
                          r={6}
                          fill="#EF4444"
                          stroke="white"
                          strokeWidth={1.5}
                          style={{
                            filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))'
                          }}
                        />
                        <text
                          x={markerSize * 0.8}
                          y={-markerSize * 0.8}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fontSize={9}
                          fill="white"
                          fontWeight="bold"
                          style={{ pointerEvents: 'none', userSelect: 'none' }}
                        >
                          {cluster.orders.length}
                        </text>
                      </>
                    )}
                  </g>
                </Marker>
              )
            })}
          </ZoomableGroup>
        </ComposableMap>
      </div>

      {/* Tooltip */}
      {tooltipContent && tooltipPosition && (
        <div
          className="absolute z-30 bg-gray-900/95 text-white text-sm rounded-xl px-4 py-3 shadow-2xl pointer-events-none max-w-[320px] whitespace-pre-line border border-gray-700 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2 duration-200"
          style={{
            left: `${tooltipPosition.x + 16}px`,
            top: `${tooltipPosition.y - 16}px`,
            transform: 'translateY(-100%)',
          }}
        >
          <div className="flex items-start gap-3">
            <div className="w-1 h-full bg-blue-400 rounded-full flex-shrink-0 mt-1"></div>
            <div className="flex-1">
              {tooltipContent.split('\n').map((line, idx) => (
                <div 
                  key={idx} 
                  className={idx === 0 ? 'font-bold text-blue-300 mb-1.5 text-base' : 'text-gray-200'}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Detail Panel */}
      {selectedOrder && (
        <div className="absolute bottom-4 left-4 right-4 z-10 max-w-md animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 backdrop-blur-md bg-white/95">
            <SalesOrderPanel
              order={selectedOrder}
              position="bottom-left"
              onClose={() => onOrderSelect(null)}
            />
          </div>
        </div>
      )}

      {/* Zoom level indicator */}
      <div className="absolute bottom-4 right-4 z-10 bg-gray-900/80 text-white text-xs px-3 py-1.5 rounded-lg backdrop-blur-sm">
        Zoom: {position.zoom.toFixed(1)}x
      </div>
    </div>
  )
}
