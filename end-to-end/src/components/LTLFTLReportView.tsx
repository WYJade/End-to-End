import React from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { Truck, TrendingUp, AlertCircle, Clock, Package, BarChart3, MapPin } from 'lucide-react'
import type { LTLFTLShipment } from '@/types/outbound'

interface LTLFTLReportViewProps {
  shipments: LTLFTLShipment[]
  stats: {
    total: number
    byStatus: Record<string, number>
    byType: Record<string, number>
  }
}

export function LTLFTLReportView({ shipments, stats }: LTLFTLReportViewProps) {
  // 计算额外的统计数据
  const activeShipments = shipments.filter(s => 
    ['In Transit', 'At Hub', 'Out for Delivery'].includes(s.status)
  ).length

  const totalWeight = shipments.reduce((sum, s) => sum + (s.weight || 0), 0)
  const totalVolume = shipments.reduce((sum, s) => sum + (s.volume || 0), 0)
  const totalPallets = shipments.reduce((sum, s) => sum + (s.pallets || 0), 0)
  const totalPackages = shipments.reduce((sum, s) => sum + (s.totalPackages || 0), 0)

  const avgWeight = stats.total > 0 ? totalWeight / stats.total : 0
  const avgVolume = stats.total > 0 ? totalVolume / stats.total : 0

  // 按承运商分组
  const byCarrier = shipments.reduce((acc, shipment) => {
    const carrier = shipment.carrier
    if (!acc[carrier]) {
      acc[carrier] = { count: 0, weight: 0, volume: 0, pallets: 0 }
    }
    acc[carrier].count++
    acc[carrier].weight += shipment.weight || 0
    acc[carrier].volume += shipment.volume || 0
    acc[carrier].pallets += shipment.pallets || 0
    return acc
  }, {} as Record<string, { count: number; weight: number; volume: number; pallets: number }>)

  const topCarriers = Object.entries(byCarrier)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 5)

  // 按起点仓库分组
  const byWarehouse = shipments.reduce((acc, shipment) => {
    const warehouse = shipment.originWarehouse.name
    if (!acc[warehouse]) {
      acc[warehouse] = { count: 0, weight: 0, packages: 0 }
    }
    acc[warehouse].count++
    acc[warehouse].weight += shipment.weight || 0
    acc[warehouse].packages += shipment.totalPackages || 0
    return acc
  }, {} as Record<string, { count: number; weight: number; packages: number }>)

  const topWarehouses = Object.entries(byWarehouse)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 5)

  // 按日期分组（基于 outboundDate）
  const byDate = shipments.reduce((acc, shipment) => {
    const date = shipment.outboundDate ? new Date(shipment.outboundDate).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    }) : 'Unknown Date'
    if (!acc[date]) {
      acc[date] = { count: 0, weight: 0, volume: 0 }
    }
    acc[date].count++
    acc[date].weight += shipment.weight || 0
    acc[date].volume += shipment.volume || 0
    return acc
  }, {} as Record<string, { count: number; weight: number; volume: number }>)

  const dateData = Object.entries(byDate)
    .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
    .slice(-7) // 最近7天

  // 计算进度百分比用于可视化
  const getPercentage = (value: number, max: number) => {
    return max > 0 ? (value / max) * 100 : 0
  }

  const maxCarrierCount = Math.max(...Object.values(byCarrier).map(c => c.count), 1)
  const maxWarehouseCount = Math.max(...Object.values(byWarehouse).map(w => w.count), 1)
  const maxDateCount = Math.max(...Object.values(byDate).map(d => d.count), 1)

  return (
    <div className="h-full overflow-y-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">LTL/FTL Shipment Report</h2>
        <p className="text-sm text-gray-600 mt-1">
          Comprehensive freight shipment analysis and insights
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Shipments</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {stats.total}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {activeShipments} active
                </p>
              </div>
              <Truck className="w-10 h-10 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Weight</p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {(totalWeight / 1000).toFixed(1)}K
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  lbs | Avg: {Math.round(avgWeight).toLocaleString()}
                </p>
              </div>
              <Package className="w-10 h-10 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Pallets</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">
                  {totalPallets}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Volume: {totalVolume.toLocaleString()} cu.ft
                </p>
              </div>
              <BarChart3 className="w-10 h-10 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Carriers</p>
                <p className="text-3xl font-bold text-orange-600 mt-2">
                  {Object.keys(byCarrier).length}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Active partners
                </p>
              </div>
              <MapPin className="w-10 h-10 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Shipment Type Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-600" />
              Shipment Type Distribution
            </h3>
            <div className="space-y-3">
              {Object.entries(stats.byType).map(([type, count]) => {
                const percentage = getPercentage(count, stats.total)
                const typeColors: Record<string, string> = {
                  'LTL': 'bg-blue-500',
                  'FTL': 'bg-green-500',
                }
                const color = typeColors[type] || 'bg-gray-500'

                return (
                  <div key={type} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-900">{type}</span>
                      <span className="text-gray-600">
                        {count} ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className={`${color} h-2.5 rounded-full transition-all duration-300`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Status Distribution */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-600" />
              Status Distribution
            </h3>
            <div className="space-y-3">
              {Object.entries(stats.byStatus).map(([status, count]) => {
                const percentage = getPercentage(count, stats.total)
                const statusColors: Record<string, string> = {
                  'Preparing': 'bg-gray-500',
                  'In Transit': 'bg-blue-500',
                  'At Hub': 'bg-purple-500',
                  'Out for Delivery': 'bg-cyan-500',
                  'Delivered': 'bg-green-500',
                  'Delayed': 'bg-red-500',
                  'Exception': 'bg-orange-500',
                }
                const color = statusColors[status] || 'bg-gray-500'

                return (
                  <div key={status} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-900">{status}</span>
                      <span className="text-gray-600">
                        {count} ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className={`${color} h-2.5 rounded-full transition-all duration-300`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Carriers */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            Top 5 Carriers by Shipment Count
          </h3>
          <div className="space-y-4">
            {topCarriers.map(([carrier, data], index) => {
              const percentage = getPercentage(data.count, maxCarrierCount)

              return (
                <div key={carrier} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">
                        #{index + 1} {carrier}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-green-600">
                        {data.count} shipments
                      </p>
                      <p className="text-xs text-gray-500">
                        {(data.weight / 1000).toFixed(1)}K lbs
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Pallets: {data.pallets}</span>
                    <span>Volume: {data.volume.toLocaleString()} cu.ft</span>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Top Warehouses */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-600" />
            Top 5 Origin Warehouses
          </h3>
          <div className="space-y-4">
            {topWarehouses.map(([warehouse, data], index) => {
              const percentage = getPercentage(data.count, maxWarehouseCount)

              return (
                <div key={warehouse} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">
                        #{index + 1} {warehouse}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-blue-600">
                        {data.count} shipments
                      </p>
                      <p className="text-xs text-gray-500">
                        {data.packages} packages
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-600">
                    Weight: {(data.weight / 1000).toFixed(1)}K lbs
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Daily Trend */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            Daily Shipment Trend (Last 7 Days)
          </h3>
          <div className="space-y-4">
            {dateData.map(([date, data]) => {
              const percentage = getPercentage(data.count, maxDateCount)

              return (
                <div key={date} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900">{date}</span>
                    <div className="text-right">
                      <p className="text-sm font-bold text-purple-600">
                        {data.count} shipments
                      </p>
                      <p className="text-xs text-gray-500">
                        {(data.weight / 1000).toFixed(1)}K lbs
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-purple-600 h-3 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Key Insights */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            Key Insights
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  Average Weight per Shipment: {Math.round(avgWeight).toLocaleString()} lbs
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Typical freight weight across all shipments
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {activeShipments} Active Shipments
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Currently in transit or awaiting delivery
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  Top Carrier: {topCarriers[0]?.[0] || 'N/A'}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  {topCarriers[0]?.[1]?.count || 0} shipments, {((topCarriers[0]?.[1]?.weight || 0) / 1000).toFixed(1)}K lbs
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-orange-500 mt-1.5"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  Total Capacity Utilized
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  {totalPallets} pallets across {totalPackages} packages
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


