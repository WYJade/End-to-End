import React, { useState, useMemo } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, TrendingDown, Minus, MapPin, BarChart3, AlertTriangle } from 'lucide-react'
import { SmallParcelDashboardData, SmallParcelFilters } from '../types/smallParcel'

const geoUrl = "https://cdn.jsdelivr.net/npm/us-atlas@3/states-110m.json"

interface SmallParcelHeatmapViewProps {
  data: SmallParcelDashboardData
  filters: SmallParcelFilters
}

export function SmallParcelHeatmapView({ data, filters }: SmallParcelHeatmapViewProps) {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [mapCenter, setMapCenter] = useState<[number, number]>([-96, 38])
  const [mapZoom, setMapZoom] = useState(1)

  // 处理热力图数据
  const heatmapData = useMemo(() => {
    return data.heatmapData.map(point => ({
      ...point,
      radius: Math.max(5, Math.min(25, point.intensity * 30)),
      opacity: Math.max(0.3, point.intensity)
    }))
  }, [data.heatmapData])

  // 区域趋势数据
  const regionTrendData = useMemo(() => {
    return data.regionalPerformance.map(region => ({
      name: region.region,
      orders: region.metrics.totalOrders,
      growth: region.trends.orderGrowth,
      onTimeRate: region.metrics.onTimeDeliveryRate,
      exceptionRate: region.metrics.exceptionRate
    }))
  }, [data.regionalPerformance])

  // 订单分布数据（按承运商）
  const carrierDistribution = useMemo(() => {
    const carrierCounts = data.fulfillmentData.orders.reduce((acc, order) => {
      acc[order.carrier] = (acc[order.carrier] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return Object.entries(carrierCounts).map(([carrier, count]) => ({
      name: carrier,
      value: count,
      percentage: Math.round((count / data.fulfillmentData.orders.length) * 100)
    }))
  }, [data.fulfillmentData.orders])

  const COLORS = ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444']

  const getTrendIcon = (growth: number) => {
    if (growth > 5) return <TrendingUp className="w-4 h-4 text-green-500" />
    if (growth < -5) return <TrendingDown className="w-4 h-4 text-red-500" />
    return <Minus className="w-4 h-4 text-gray-500" />
  }

  const getIntensityColor = (intensity: number) => {
    if (intensity > 0.8) return '#dc2626' // 红色 - 高密度
    if (intensity > 0.6) return '#ea580c' // 橙红色
    if (intensity > 0.4) return '#d97706' // 橙色
    if (intensity > 0.2) return '#ca8a04' // 黄色
    return '#65a30d' // 绿色 - 低密度
  }

  return (
    <div className="h-full flex bg-gray-50">
      {/* 主地图区域 */}
      <div className="flex-1 bg-white rounded-lg m-4 shadow-sm border border-gray-200 overflow-hidden">
        <div className="h-full flex flex-col">
          {/* 地图标题 */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">订单热力图</h3>
                <p className="text-sm text-gray-600">按地区显示订单密度和发货量分布</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span>低密度</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span>中密度</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span>高密度</span>
                </div>
              </div>
            </div>
          </div>

          {/* 地图 */}
          <div className="flex-1 relative">
            <ComposableMap
              projection="geoAlbersUsa"
              projectionConfig={{
                scale: 1000,
              }}
              width={800}
              height={500}
              className="w-full h-full"
            >
              <ZoomableGroup center={mapCenter} zoom={mapZoom}>
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill="#f3f4f6"
                        stroke="#d1d5db"
                        strokeWidth={0.5}
                        style={{
                          default: { outline: "none" },
                          hover: { outline: "none", fill: "#e5e7eb" },
                          pressed: { outline: "none" },
                        }}
                      />
                    ))
                  }
                </Geographies>

                {/* 热力图点 */}
                {heatmapData.map((point, index) => (
                  <Marker key={index} coordinates={point.coordinates}>
                    <circle
                      r={point.radius}
                      fill={getIntensityColor(point.intensity)}
                      fillOpacity={point.opacity}
                      stroke="#ffffff"
                      strokeWidth={1}
                      className="cursor-pointer hover:stroke-2"
                      onClick={() => setSelectedRegion(point.zipCode)}
                    />
                  </Marker>
                ))}

                {/* 仓库位置 */}
                {data.fulfillmentData.warehouses.map((warehouse) => (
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

            {/* 选中区域信息 */}
            {selectedRegion && (
              <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg border border-gray-200 p-4 w-64">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">区域详情</h4>
                  <button
                    onClick={() => setSelectedRegion(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">ZIP码:</span>
                    <span className="font-medium">{selectedRegion}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">日订单量:</span>
                    <span className="font-medium">
                      {heatmapData.find(p => p.zipCode === selectedRegion)?.orderCount || 0}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 右侧分析面板 */}
      <div className="w-96 space-y-4 p-4">
        {/* 区域趋势 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-gray-900">区域趋势</h3>
          </div>
          
          <div className="space-y-3">
            {regionTrendData.slice(0, 5).map((region, index) => (
              <div key={region.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    {getTrendIcon(region.growth)}
                    <span className="text-sm font-medium text-gray-900">{region.name}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">
                    {region.orders.toLocaleString()}
                  </div>
                  <div className={`text-xs ${
                    region.growth > 0 ? 'text-green-600' : 
                    region.growth < 0 ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {region.growth > 0 ? '+' : ''}{region.growth.toFixed(1)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 承运商分布 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-2 mb-4">
            <MapPin className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">承运商分布</h3>
          </div>
          
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={carrierDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {carrierDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => [value.toLocaleString(), '订单数']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-2 mt-4">
            {carrierDistribution.map((carrier, index) => (
              <div key={carrier.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  ></div>
                  <span className="text-sm text-gray-700">{carrier.name}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {carrier.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 关键洞察 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center space-x-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            <h3 className="font-semibold text-gray-900">关键洞察</h3>
          </div>
          
          <div className="space-y-3">
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="text-sm font-medium text-green-800">📈 增长热点</div>
              <div className="text-sm text-green-700 mt-1">
                加州地区订单量增长15.2%，建议增加仓库容量
              </div>
            </div>
            
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="text-sm font-medium text-yellow-800">⚠️ 注意区域</div>
              <div className="text-sm text-yellow-700 mt-1">
                德州地区订单量下降5.3%，需要分析原因
              </div>
            </div>
            
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="text-sm font-medium text-blue-800">💡 优化建议</div>
              <div className="text-sm text-blue-700 mt-1">
                UPS在东海岸表现优异，可考虑扩大合作
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}