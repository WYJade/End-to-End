import React from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { Package, TrendingUp, AlertCircle, Clock, BarChart3, MapPin, User } from 'lucide-react'
import type { LastMileDelivery } from '@/types/outbound'

interface LastMileReportViewProps {
  deliveries: LastMileDelivery[]
  stats: {
    total: number
    byStatus: Record<string, number>
    byCarrier: Record<string, number>
  }
}

export function LastMileReportView({ deliveries, stats }: LastMileReportViewProps) {
  // 计算额外的统计数据
  const activeDeliveries = deliveries.filter(d => 
    ['Picked Up', 'In Transit', 'Out for Delivery'].includes(d.status)
  ).length

  const totalPackages = deliveries.reduce((sum, d) => sum + (d.packages || 0), 0)
  const totalWeight = deliveries.reduce((sum, d) => sum + (d.weight || 0), 0)

  const avgPackages = stats.total > 0 ? totalPackages / stats.total : 0
  const avgWeight = stats.total > 0 ? totalWeight / stats.total : 0

  // 按承运商分组
  const byCarrier = deliveries.reduce((acc, delivery) => {
    const carrier = delivery.carrier
    if (!acc[carrier]) {
      acc[carrier] = { count: 0, packages: 0, weight: 0 }
    }
    acc[carrier].count++
    acc[carrier].packages += delivery.packages || 0
    acc[carrier].weight += delivery.weight || 0
    return acc
  }, {} as Record<string, { count: 0; packages: number; weight: number }>)

  const topCarriers = Object.entries(byCarrier)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 5)

  // 计算进度百分比用于可视化
  const getPercentage = (value: number, max: number) => {
    return max > 0 ? (value / max) * 100 : 0
  }

  const maxCarrierCount = Math.max(...Object.values(byCarrier).map(c => c.count), 1)

  return (
    <div className="h-full overflow-y-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Last Mile Delivery Report</h2>
        <p className="text-sm text-gray-600 mt-1">
          Comprehensive last mile delivery analysis and insights
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Deliveries</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {stats.total}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {activeDeliveries} active
                </p>
              </div>
              <Package className="w-10 h-10 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Packages</p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {totalPackages}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Avg: {avgPackages.toFixed(1)}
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
                <p className="text-sm font-medium text-gray-600">Total Weight</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">
                  {totalWeight.toFixed(1)}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  lbs | Avg: {avgWeight.toFixed(1)}
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-purple-600" />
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

      {/* Status Distribution */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-purple-600" />
            Status Distribution
          </h3>
          <div className="space-y-3">
            {Object.entries(stats.byStatus).map(([status, count]) => {
              const percentage = getPercentage(count, stats.total)
              const statusColors: Record<string, string> = {
                'Pending': 'bg-gray-500',
                'Picked Up': 'bg-blue-500',
                'In Transit': 'bg-purple-500',
                'Out for Delivery': 'bg-cyan-500',
                'Delivered': 'bg-green-500',
                'Failed Delivery': 'bg-red-500',
                'Returned': 'bg-orange-500',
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

      {/* Top Carriers */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            Top 5 Carriers by Delivery Count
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
                        {data.count} deliveries
                      </p>
                      <p className="text-xs text-gray-500">
                        {data.packages} packages
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-600">
                    Weight: {data.weight.toFixed(1)} lbs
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
                  Average Packages per Delivery: {avgPackages.toFixed(1)}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Typical package count across all deliveries
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {activeDeliveries} Active Deliveries
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Currently in transit or out for delivery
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
                  {topCarriers[0]?.[1]?.count || 0} deliveries, {topCarriers[0]?.[1]?.packages || 0} packages
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

