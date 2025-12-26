import { useState, useMemo } from 'react'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, ComposedChart, Legend
} from 'recharts'
import { 
  Download, TrendingUp, Package, Clock, 
  DollarSign, AlertTriangle, BarChart3, Activity
} from 'lucide-react'
import type { SmallParcelOrder, SmallParcelDashboardData } from '../types/smallParcel'

interface SmallParcelReportViewProps {
  orders: SmallParcelOrder[]
  dashboardData: SmallParcelDashboardData
}

type ReportType = 'overview' | 'performance' | 'cost' | 'trend'

export function SmallParcelReportView({ orders, dashboardData }: SmallParcelReportViewProps) {
  const [reportType, setReportType] = useState<ReportType>('overview')

  const COLORS = ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444']

  // 报表类型选项
  const reportOptions = [
    {
      id: 'overview' as ReportType,
      name: '总览报表',
      description: '关键指标概览',
      icon: BarChart3,
      color: 'bg-purple-500'
    },
    {
      id: 'performance' as ReportType,
      name: '性能分析',
      description: '承运商表现',
      icon: Activity,
      color: 'bg-blue-500'
    },
    {
      id: 'cost' as ReportType,
      name: '成本分析',
      description: '运费成本优化',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    {
      id: 'trend' as ReportType,
      name: '趋势分析',
      description: '时间序列分析',
      icon: TrendingUp,
      color: 'bg-yellow-500'
    }
  ]

  // 总览数据
  const overviewMetrics = useMemo(() => {
    const totalOrders = orders.length
    const deliveredOrders = orders.filter(o => o.status === 'delivered').length
    const exceptionOrders = orders.filter(o => o.status === 'exception').length
    const totalCost = orders.reduce((sum, o) => sum + o.shippingCost, 0)
    const avgCost = totalCost / totalOrders

    return {
      totalOrders,
      deliveredOrders,
      exceptionOrders,
      onTimeRate: Math.round((deliveredOrders / totalOrders) * 100),
      exceptionRate: Math.round((exceptionOrders / totalOrders) * 100),
      totalCost: Math.round(totalCost),
      avgCost: Math.round(avgCost * 100) / 100,
      totalVolume: dashboardData.heatmapData.reduce((sum, h) => sum + h.orderCount, 0)
    }
  }, [orders, dashboardData])

  // 承运商性能数据
  const carrierPerformanceData = useMemo(() => {
    const carrierStats = orders.reduce((acc, order) => {
      if (!acc[order.carrier]) {
        acc[order.carrier] = {
          carrier: order.carrier,
          total: 0,
          delivered: 0,
          exception: 0,
          totalCost: 0,
          totalTransitTime: 0,
          transitTimeCount: 0
        }
      }
      
      acc[order.carrier].total += 1
      acc[order.carrier].totalCost += order.shippingCost
      
      if (order.status === 'delivered') acc[order.carrier].delivered += 1
      if (order.status === 'exception') acc[order.carrier].exception += 1
      
      if (order.pickupDate && order.actualDelivery) {
        const pickup = new Date(order.pickupDate)
        const delivery = new Date(order.actualDelivery)
        const transitTime = (delivery.getTime() - pickup.getTime()) / (1000 * 60 * 60 * 24)
        acc[order.carrier].totalTransitTime += transitTime
        acc[order.carrier].transitTimeCount += 1
      }
      
      return acc
    }, {} as Record<string, any>)

    return Object.values(carrierStats).map((stats: any) => ({
      carrier: stats.carrier,
      total: stats.total,
      onTimeRate: Math.round((stats.delivered / stats.total) * 100),
      exceptionRate: Math.round((stats.exception / stats.total) * 100),
      avgCost: Math.round((stats.totalCost / stats.total) * 100) / 100,
      avgTransitTime: stats.transitTimeCount > 0 ? 
        Math.round((stats.totalTransitTime / stats.transitTimeCount) * 10) / 10 : 0
    }))
  }, [orders])

  // 成本分析数据
  const costAnalysisData = useMemo(() => {
    // Zone成本分析
    const zoneCosts = Array.from({ length: 8 }, (_, i) => {
      const zone = i + 1
      const zoneOrders = orders.filter(order => 
        order.zone === `Zone ${zone}`
      )
      
      if (zoneOrders.length === 0) return null
      
      const totalCost = zoneOrders.reduce((sum, order) => sum + order.shippingCost, 0)
      const avgCost = totalCost / zoneOrders.length
      
      return {
        zone: `Zone ${zone}`,
        orderCount: zoneOrders.length,
        totalCost: Math.round(totalCost),
        avgCost: Math.round(avgCost * 100) / 100,
        percentage: Math.round((totalCost / overviewMetrics.totalCost) * 100)
      }
    }).filter(Boolean)

    // 服务类型成本分析
    const serviceTypeCosts = ['ground', 'express', 'overnight', 'priority'].map(serviceType => {
      const serviceOrders = orders.filter(order => order.serviceType === serviceType)
      if (serviceOrders.length === 0) return null
      
      const totalCost = serviceOrders.reduce((sum, order) => sum + order.shippingCost, 0)
      const avgCost = totalCost / serviceOrders.length
      
      return {
        serviceType,
        orderCount: serviceOrders.length,
        totalCost: Math.round(totalCost),
        avgCost: Math.round(avgCost * 100) / 100,
        percentage: Math.round((totalCost / overviewMetrics.totalCost) * 100)
      }
    }).filter(Boolean)

    return { zoneCosts, serviceTypeCosts }
  }, [orders, overviewMetrics.totalCost])

  // 趋势分析数据
  const trendAnalysisData = useMemo(() => {
    // 模拟30天的趋势数据
    const days = Array.from({ length: 30 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (29 - i))
      
      // 模拟每日数据
      const baseOrders = 150 + Math.random() * 100
      const seasonalFactor = 1 + 0.3 * Math.sin((i / 30) * 2 * Math.PI)
      const dailyOrders = Math.round(baseOrders * seasonalFactor)
      
      const onTimeRate = 85 + Math.random() * 10
      const avgCost = 12 + Math.random() * 8
      const exceptionRate = 2 + Math.random() * 6
      
      return {
        date: date.toISOString().split('T')[0],
        dateLabel: date.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
        orders: dailyOrders,
        onTimeRate: Math.round(onTimeRate),
        avgCost: Math.round(avgCost * 100) / 100,
        exceptionRate: Math.round(exceptionRate * 10) / 10,
        revenue: Math.round(dailyOrders * avgCost)
      }
    })

    return days
  }, [])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(value)
  }

  const renderOverviewReport = () => (
    <div className="space-y-6">
      {/* 关键指标卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{overviewMetrics.totalOrders.toLocaleString()}</div>
              <div className="text-sm text-gray-600">总订单量</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{overviewMetrics.onTimeRate}%</div>
              <div className="text-sm text-gray-600">准时交付率</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{overviewMetrics.exceptionRate}%</div>
              <div className="text-sm text-gray-600">异常率</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(overviewMetrics.avgCost)}</div>
              <div className="text-sm text-gray-600">平均运费</div>
            </div>
          </div>
        </div>
      </div>

      {/* 承运商分布和区域性能 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">承运商订单分布</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={carrierPerformanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="total"
                >
                  {carrierPerformanceData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [value.toLocaleString(), '订单数']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">承运商性能对比</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={carrierPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="carrier" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="onTimeRate" fill="#10b981" name="准时率%" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )

  const renderPerformanceReport = () => (
    <div className="space-y-6">
      {/* 承运商性能对比 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">承运商性能对比</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={carrierPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="carrier" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="onTimeRate" fill="#10b981" name="准时率%" />
              <Bar yAxisId="left" dataKey="exceptionRate" fill="#ef4444" name="异常率%" />
              <Line yAxisId="right" type="monotone" dataKey="avgTransitTime" stroke="#8b5cf6" name="平均时效(天)" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 承运商详细数据表 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">承运商详细数据</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">承运商</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">订单量</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">准时率</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">异常率</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">平均成本</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">平均时效</th>
              </tr>
            </thead>
            <tbody>
              {carrierPerformanceData.map((carrier, index) => (
                <tr key={carrier.carrier} className="border-b border-gray-100">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      ></div>
                      <span className="font-medium">{carrier.carrier}</span>
                    </div>
                  </td>
                  <td className="text-right py-3 px-4">{carrier.total.toLocaleString()}</td>
                  <td className="text-right py-3 px-4">
                    <span className={`${carrier.onTimeRate >= 90 ? 'text-green-600' : carrier.onTimeRate >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {carrier.onTimeRate}%
                    </span>
                  </td>
                  <td className="text-right py-3 px-4">
                    <span className={`${carrier.exceptionRate <= 5 ? 'text-green-600' : carrier.exceptionRate <= 10 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {carrier.exceptionRate}%
                    </span>
                  </td>
                  <td className="text-right py-3 px-4">{formatCurrency(carrier.avgCost)}</td>
                  <td className="text-right py-3 px-4">{carrier.avgTransitTime}天</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderCostReport = () => (
    <div className="space-y-6">
      {/* Zone成本分析 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Zone成本分布</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costAnalysisData.zoneCosts}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="zone" />
                <YAxis />
                <Tooltip formatter={(value: number) => [formatCurrency(value), '平均成本']} />
                <Bar dataKey="avgCost" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">服务类型成本</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={costAnalysisData.serviceTypeCosts}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="totalCost"
                  label={({ serviceType, percentage }) => `${serviceType} ${percentage}%`}
                >
                  {costAnalysisData.serviceTypeCosts.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [formatCurrency(value), '总成本']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 成本优化建议 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">成本优化建议</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="text-sm font-medium text-blue-800">Zone优化</div>
            <div className="text-sm text-blue-700 mt-1">
              Zone 1-3使用陆运可节省25%成本
            </div>
            <div className="text-xs text-blue-600 mt-2">预计节省: {formatCurrency(15420)}/月</div>
          </div>
          
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="text-sm font-medium text-green-800">承运商优化</div>
            <div className="text-sm text-green-700 mt-1">
              调整UPS/FedEx比例可降低8%成本
            </div>
            <div className="text-xs text-green-600 mt-2">预计节省: {formatCurrency(8750)}/月</div>
          </div>
          
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="text-sm font-medium text-yellow-800">服务类型优化</div>
            <div className="text-sm text-yellow-700 mt-1">
              减少overnight服务可节省12%成本
            </div>
            <div className="text-xs text-yellow-600 mt-2">预计节省: {formatCurrency(12300)}/月</div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderTrendReport = () => (
    <div className="space-y-6">
      {/* 订单量趋势 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">订单量趋势 (30天)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendAnalysisData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="dateLabel" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="orders" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 性能指标趋势 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">性能指标趋势</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={trendAnalysisData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="dateLabel" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="onTimeRate" stroke="#10b981" name="准时率%" />
              <Line yAxisId="left" type="monotone" dataKey="exceptionRate" stroke="#ef4444" name="异常率%" />
              <Bar yAxisId="right" dataKey="avgCost" fill="#f59e0b" name="平均成本($)" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 收入趋势 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">收入趋势</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendAnalysisData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="dateLabel" />
              <YAxis />
              <Tooltip formatter={(value: number) => [formatCurrency(value), '收入']} />
              <Line type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )

  const renderCurrentReport = () => {
    switch (reportType) {
      case 'overview':
        return renderOverviewReport()
      case 'performance':
        return renderPerformanceReport()
      case 'cost':
        return renderCostReport()
      case 'trend':
        return renderTrendReport()
      default:
        return renderOverviewReport()
    }
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* 工具栏 */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">数据报表</h3>
            <p className="text-sm text-gray-600">统计分析与业务洞察</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" />
              <span>导出报表</span>
            </button>
          </div>
        </div>

        {/* 报表类型切换 */}
        <div className="flex space-x-1">
          {reportOptions.map((option) => {
            const Icon = option.icon
            const isActive = reportType === option.id
            
            return (
              <button
                key={option.id}
                onClick={() => setReportType(option.id)}
                className={`flex items-center space-x-3 px-6 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-purple-50 border border-purple-200 text-purple-700'
                    : 'bg-gray-50 border border-transparent text-gray-600 hover:bg-gray-100'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  isActive ? option.color : 'bg-gray-400'
                }`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-medium">{option.name}</div>
                  <div className="text-xs text-gray-500">{option.description}</div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* 报表内容 */}
      <div className="flex-1 overflow-auto p-6">
        {renderCurrentReport()}
      </div>
    </div>
  )
}