import React from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { Package, TrendingUp, AlertCircle, Clock, DollarSign, BarChart3 } from 'lucide-react'
import type { PO } from '@/types'

interface POReportViewProps {
  pos: PO[]
  stats: {
    totalPOs: number
    totalValue: number
    totalQuantity: number
    byStatus: Record<string, number>
  }
}

export function POReportView({ pos, stats }: POReportViewProps) {
  // 计算额外的统计数据
  const activePOs = pos.filter(po => 
    !['Completed', 'Cancelled', 'Delivered'].includes(po.status)
  ).length

  const avgPOValue = stats.totalPOs > 0 ? stats.totalValue / stats.totalPOs : 0
  const avgPOQuantity = stats.totalPOs > 0 ? stats.totalQuantity / stats.totalPOs : 0

  // 按供应商分组
  const bySupplier = pos.reduce((acc, po) => {
    if (!acc[po.supplier]) {
      acc[po.supplier] = { count: 0, value: 0, quantity: 0 }
    }
    acc[po.supplier].count++
    acc[po.supplier].value += po.totalValue
    acc[po.supplier].quantity += po.quantity
    return acc
  }, {} as Record<string, { count: number; value: number; quantity: number }>)

  const topSuppliers = Object.entries(bySupplier)
    .sort((a, b) => b[1].value - a[1].value)
    .slice(0, 5)

  // 按月份分组（基于 createdAt）
  const byMonth = pos.reduce((acc, po) => {
    const month = new Date(po.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
    if (!acc[month]) {
      acc[month] = { count: 0, value: 0 }
    }
    acc[month].count++
    acc[month].value += po.totalValue
    return acc
  }, {} as Record<string, { count: number; value: number }>)

  const monthlyData = Object.entries(byMonth)
    .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
    .slice(-6) // 最近6个月

  // 计算进度百分比用于可视化
  const getPercentage = (value: number, max: number) => {
    return max > 0 ? (value / max) * 100 : 0
  }

  const maxSupplierValue = Math.max(...Object.values(bySupplier).map(s => s.value), 1)
  const maxMonthValue = Math.max(...Object.values(byMonth).map(m => m.value), 1)

  return (
    <div className="h-full overflow-y-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Purchase Order Report</h2>
        <p className="text-sm text-gray-600 mt-1">
          Comprehensive PO analysis and insights
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total POs</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {stats.totalPOs}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {activePOs} active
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
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  ${(stats.totalValue / 1000).toFixed(0)}K
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Avg: ${(avgPOValue / 1000).toFixed(1)}K
                </p>
              </div>
              <DollarSign className="w-10 h-10 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Quantity</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">
                  {stats.totalQuantity.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Avg: {Math.round(avgPOQuantity).toLocaleString()}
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
                <p className="text-sm font-medium text-gray-600">Suppliers</p>
                <p className="text-3xl font-bold text-orange-600 mt-2">
                  {Object.keys(bySupplier).length}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Active partners
                </p>
              </div>
              <BarChart3 className="w-10 h-10 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Distribution */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            Status Distribution
          </h3>
          <div className="space-y-3">
            {Object.entries(stats.byStatus).map(([status, count]) => {
              const percentage = getPercentage(count, stats.totalPOs)
              const statusColors: Record<string, string> = {
                'Draft': 'bg-gray-500',
                'Confirmed': 'bg-blue-500',
                'Ready': 'bg-purple-500',
                'Shipped': 'bg-green-500',
                'In Transit': 'bg-cyan-500',
                'Arrived': 'bg-lime-500',
                'Delivered': 'bg-emerald-500',
                'Completed': 'bg-teal-500',
                'Cancelled': 'bg-red-500',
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

      {/* Top Suppliers */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            Top 5 Suppliers by Value
          </h3>
          <div className="space-y-4">
            {topSuppliers.map(([supplier, data], index) => {
              const percentage = getPercentage(data.value, maxSupplierValue)

              return (
                <div key={supplier} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">
                        #{index + 1} {supplier}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-green-600">
                        ${(data.value / 1000).toFixed(1)}K
                      </p>
                      <p className="text-xs text-gray-500">
                        {data.count} POs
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
                    <span>Quantity: {data.quantity.toLocaleString()}</span>
                    <span>Avg Value: ${(data.value / data.count / 1000).toFixed(1)}K</span>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Monthly Trend */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            Monthly Trend (Last 6 Months)
          </h3>
          <div className="space-y-4">
            {monthlyData.map(([month, data]) => {
              const percentage = getPercentage(data.value, maxMonthValue)

              return (
                <div key={month} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900">{month}</span>
                    <div className="text-right">
                      <p className="text-sm font-bold text-purple-600">
                        ${(data.value / 1000).toFixed(1)}K
                      </p>
                      <p className="text-xs text-gray-500">
                        {data.count} POs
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

      {/* Insights */}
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
                  Average PO Value: ${(avgPOValue / 1000).toFixed(1)}K
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Typical order size across all suppliers
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {activePOs} Active POs
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Currently in progress or pending completion
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  Top Supplier: {topSuppliers[0]?.[0] || 'N/A'}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  ${((topSuppliers[0]?.[1]?.value || 0) / 1000).toFixed(1)}K across {topSuppliers[0]?.[1]?.count || 0} orders
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

