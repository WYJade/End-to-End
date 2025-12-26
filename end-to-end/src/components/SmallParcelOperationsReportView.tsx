import { useState, useMemo } from 'react'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, ComposedChart, Legend
} from 'recharts'
import { 
  Download, TrendingUp, Package, BarChart3, 
  DollarSign, MapPin, Truck, Users
} from 'lucide-react'
import type { SmallParcelOrder, SmallParcelDashboardData } from '../types/smallParcel'

interface SmallParcelOperationsReportViewProps {
  orders: SmallParcelOrder[]
  dashboardData: SmallParcelDashboardData
}

type ReportType = 'overview' | 'density' | 'carrier' | 'regional'

export function SmallParcelOperationsReportView({ orders, dashboardData }: SmallParcelOperationsReportViewProps) {
  const [reportType, setReportType] = useState<ReportType>('overview')

  const COLORS = ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4']

  // 报表类型选项
  const reportOptions = [
    {
      id: 'overview' as ReportType,
      name: '运营概览',
      description: '整体运营指标',
      icon: BarChart3,
      color: 'bg-purple-500'
    },
    {
      id: 'density' as ReportType,
      name: '订单密度',
      description: '地理分布分析',
      icon: MapPin,
      color: 'bg-blue-500'
    },
    {
      id: 'carrier' as ReportType,
      name: '承运商分析',
      description: '承运商表现对比',
      icon: Truck,
      color: 'bg-green-500'
    },
    {
      id: 'regional' as ReportType,
      name: '区域趋势',
      description: '区域市场分析',
      icon: Users,
      color: 'bg-yellow-500'
    }
  ]

  // 运营概览数据
  const overviewMetrics = useMemo(() => {
    const totalOrders = orders.length
    const totalRevenue = orders.reduce((sum, o) => sum + o.shippingCost, 0)
    const avgOrderValue = totalRevenue / totalOrders

    // 按月份统计
    const monthlyStats = orders.reduce((acc, order) => {
      const month = new Date(order.orderDate).toISOString().slice(0, 7)
      if (!acc[month]) {
        acc[month] = { orders: 0, revenue: 0 }
      }
      acc[month].orders += 1
      acc[month].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { orders: number, revenue: number }>)

    const monthlyData = Object.entries(monthlyStats)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, data]) => ({
        month: new Date(month + '-01').toLocaleDateString('zh-CN', { year: 'numeric', month: 'short' }),
        orders: data.orders,
        revenue: Math.round(data.revenue),
        avgValue: Math.round((data.revenue / data.orders) * 100) / 100
      }))

    return {
      totalOrders,
      totalRevenue: Math.round(totalRevenue),
      avgOrderValue: Math.round(avgOrderValue * 100) / 100,
      monthlyData
    }
  }, [orders])

  // 订单密度数据
  const densityData = useMemo(() => {
    // 按州分组统计
    const stateStats = orders.reduce((acc, order) => {
      const state = order.destination.state
      if (!acc[state]) {
        acc[state] = { orders: 0, revenue: 0, cities: new Set() }
      }
      acc[state].orders += 1
      acc[state].revenue += order.shippingCost
      acc[state].cities.add(order.destination.city)
      return acc
    }, {} as Record<string, { orders: number, revenue: number, cities: Set<string> }>)

    const stateData = Object.entries(stateStats)
      .map(([state, data]) => ({
        state,
        orders: data.orders,
        revenue: Math.round(data.revenue),
        cities: data.cities.size,
        density: Math.round((data.orders / data.cities.size) * 100) / 100
      }))
      .sort((a, b) => b.orders - a.orders)
      .slice(0, 10)

    // 按城市分组统计（Top 15）
    const cityStats = orders.reduce((acc, order) => {
      const city = `${order.destination.city}, ${order.destination.state}`
      if (!acc[city]) {
        acc[city] = { orders: 0, revenue: 0 }
      }
      acc[city].orders += 1
      acc[city].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { orders: number, revenue: number }>)

    const cityData = Object.entries(cityStats)
      .map(([city, data]) => ({
        city,
        orders: data.orders,
        revenue: Math.round(data.revenue)
      }))
      .sort((a, b) => b.orders - a.orders)
      .slice(0, 15)

    return { stateData, cityData }
  }, [orders])

  // 承运商分析数据
  const carrierData = useMemo(() => {
    const carrierStats = orders.reduce((acc, order) => {
      if (!acc[order.carrier]) {
        acc[order.carrier] = {
          carrier: order.carrier,
          orders: 0,
          revenue: 0,
          zones: new Set(),
          serviceTypes: new Set()
        }
      }
      
      acc[order.carrier].orders += 1
      acc[order.carrier].revenue += order.shippingCost
      acc[order.carrier].zones.add(order.zone)
      acc[order.carrier].serviceTypes.add(order.serviceType)
      
      return acc
    }, {} as Record<string, any>)

    const carrierAnalysis = Object.values(carrierStats).map((stats: any) => ({
      carrier: stats.carrier,
      orders: stats.orders,
      revenue: Math.round(stats.revenue),
      avgOrderValue: Math.round((stats.revenue / stats.orders) * 100) / 100,
      marketShare: Math.round((stats.orders / orders.length) * 100),
      zones: stats.zones.size,
      serviceTypes: stats.serviceTypes.size
    }))

    // 承运商服务类型分布
    const serviceTypeDistribution = orders.reduce((acc, order) => {
      const key = `${order.carrier}-${order.serviceType}`
      if (!acc[key]) {
        acc[key] = { carrier: order.carrier, serviceType: order.serviceType, orders: 0 }
      }
      acc[key].orders += 1
      return acc
    }, {} as Record<string, any>)

    const serviceData = Object.values(serviceTypeDistribution)

    return { carrierAnalysis, serviceData }
  }, [orders])

  // 区域趋势数据
  const regionalData = useMemo(() => {
    // 按区域和时间统计
    const regionalTrends = orders.reduce((acc, order) => {
      const region = order.destination.state
      const month = new Date(order.orderDate).toISOString().slice(0, 7)
      const key = `${region}-${month}`
      
      if (!acc[key]) {
        acc[key] = { region, month, orders: 0, revenue: 0 }
      }
      acc[key].orders += 1
      acc[key].revenue += order.shippingCost
      return acc
    }, {} as Record<string, any>)

    // 获取Top 5区域
    const topRegions = Object.entries(
      orders.reduce((acc, order) => {
        const region = order.destination.state
        acc[region] = (acc[region] || 0) + 1
        return acc
      }, {} as Record<string, number>)
    )
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([region]) => region)

    // 构建趋势数据
    const months = [...new Set(orders.map(o => new Date(o.orderDate).toISOString().slice(0, 7)))].sort()
    
    const trendData = months.map(month => {
      const monthData: any = {
        month: new Date(month + '-01').toLocaleDateString('zh-CN', { year: 'numeric', month: 'short' })
      }
      
      topRegions.forEach(region => {
        const key = `${region}-${month}`
        monthData[region] = regionalTrends[key]?.orders || 0
      })
      
      return monthData
    })

    return { trendData, topRegions }
  }, [orders])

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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(overviewMetrics.totalRevenue)}</div>
              <div className="text-sm text-gray-600">总收入</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(overviewMetrics.avgOrderValue)}</div>
              <div className="text-sm text-gray-600">平均订单价值</div>
            </div>
          </div>
        </div>
      </div>

      {/* 月度趋势 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">月度运营趋势</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={overviewMetrics.monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="orders" fill="#8b5cf6" name="订单量" />
              <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name="收入($)" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )

  const renderDensityReport = () => (
    <div className="space-y-6">
      {/* 州级订单密度 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">各州订单密度 (Top 10)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={densityData.stateData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="state" type="category" width={60} />
              <Tooltip />
              <Bar dataKey="orders" fill="#8b5cf6" name="订单数" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 城市订单分布 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">主要城市订单分布 (Top 15)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={densityData.cityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="city" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#06b6d4" name="订单数" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 密度统计表 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">州级密度详细数据</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">州</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">订单量</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">收入</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">城市数</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">平均密度</th>
              </tr>
            </thead>
            <tbody>
              {densityData.stateData.map((state, index) => (
                <tr key={state.state} className="border-b border-gray-100">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      ></div>
                      <span className="font-medium">{state.state}</span>
                    </div>
                  </td>
                  <td className="text-right py-3 px-4">{state.orders.toLocaleString()}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(state.revenue)}</td>
                  <td className="text-right py-3 px-4">{state.cities}</td>
                  <td className="text-right py-3 px-4">{state.density}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderCarrierReport = () => (
    <div className="space-y-6">
      {/* 承运商市场份额 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">承运商市场份额</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={carrierData.carrierAnalysis}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="orders"
                  label={({ carrier, marketShare }) => `${carrier} ${marketShare}%`}
                >
                  {carrierData.carrierAnalysis.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [value.toLocaleString(), '订单数']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">承运商收入对比</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={carrierData.carrierAnalysis}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="carrier" />
                <YAxis />
                <Tooltip formatter={(value: number) => [formatCurrency(value), '收入']} />
                <Bar dataKey="revenue" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 承运商详细分析 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">承运商详细分析</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">承运商</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">订单量</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">收入</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">平均订单价值</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">市场份额</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">覆盖区域</th>
              </tr>
            </thead>
            <tbody>
              {carrierData.carrierAnalysis.map((carrier, index) => (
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
                  <td className="text-right py-3 px-4">{carrier.orders.toLocaleString()}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(carrier.revenue)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(carrier.avgOrderValue)}</td>
                  <td className="text-right py-3 px-4">{carrier.marketShare}%</td>
                  <td className="text-right py-3 px-4">{carrier.zones} zones</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderRegionalReport = () => (
    <div className="space-y-6">
      {/* 区域趋势图 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">主要区域订单趋势</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={regionalData.trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              {regionalData.topRegions.map((region, index) => (
                <Line
                  key={region}
                  type="monotone"
                  dataKey={region}
                  stroke={COLORS[index % COLORS.length]}
                  strokeWidth={2}
                  name={region}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 区域增长分析 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">区域市场机会</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="text-sm font-medium text-green-800">高增长区域</div>
            <div className="text-sm text-green-700 mt-1">
              {regionalData.topRegions[0]} - 订单量持续增长
            </div>
            <div className="text-xs text-green-600 mt-2">建议：增加仓库覆盖</div>
          </div>
          
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="text-sm font-medium text-blue-800">稳定市场</div>
            <div className="text-sm text-blue-700 mt-1">
              {regionalData.topRegions[1]} - 市场成熟稳定
            </div>
            <div className="text-xs text-blue-600 mt-2">建议：优化成本结构</div>
          </div>
          
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="text-sm font-medium text-yellow-800">潜力市场</div>
            <div className="text-sm text-yellow-700 mt-1">
              {regionalData.topRegions[2]} - 有增长潜力
            </div>
            <div className="text-xs text-yellow-600 mt-2">建议：加强市场推广</div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderCurrentReport = () => {
    switch (reportType) {
      case 'overview':
        return renderOverviewReport()
      case 'density':
        return renderDensityReport()
      case 'carrier':
        return renderCarrierReport()
      case 'regional':
        return renderRegionalReport()
      default:
        return renderOverviewReport()
    }
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* 工具栏 */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">运营总览 - 数据报表</h3>
              <p className="text-sm text-gray-600">订单密度分析、区域趋势、承运商分布</p>
            </div>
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