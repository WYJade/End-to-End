import { useState, useMemo } from 'react'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, ComposedChart, Legend
} from 'recharts'
import { 
  Download, Truck, Clock, AlertTriangle, 
  Activity, CheckCircle2, TrendingUp, Target
} from 'lucide-react'
import type { SmallParcelOrder, SmallParcelDashboardData } from '../types/smallParcel'

interface SmallParcelFulfillmentReportViewProps {
  orders: SmallParcelOrder[]
  dashboardData: SmallParcelDashboardData
}

type ReportType = 'performance' | 'sla' | 'exception' | 'carrier'

export function SmallParcelFulfillmentReportView({ orders, dashboardData }: SmallParcelFulfillmentReportViewProps) {
  const [reportType, setReportType] = useState<ReportType>('performance')

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#84cc16']

  // 报表类型选项
  const reportOptions = [
    {
      id: 'performance' as ReportType,
      name: '履约表现',
      description: '整体履约指标',
      icon: Activity,
      color: 'bg-blue-500'
    },
    {
      id: 'sla' as ReportType,
      name: 'SLA分析',
      description: '服务水平协议',
      icon: Target,
      color: 'bg-green-500'
    },
    {
      id: 'exception' as ReportType,
      name: '异常分析',
      description: '异常类型与趋势',
      icon: AlertTriangle,
      color: 'bg-red-500'
    },
    {
      id: 'carrier' as ReportType,
      name: '承运商对比',
      description: '承运商履约表现',
      icon: Truck,
      color: 'bg-yellow-500'
    }
  ]

  // 履约表现数据
  const performanceMetrics = useMemo(() => {
    const totalOrders = orders.length
    const deliveredOrders = orders.filter(o => o.status === 'delivered').length
    const exceptionOrders = orders.filter(o => o.status === 'exception').length
    
    // 计算平均履约时间
    const deliveredWithTimes = orders.filter(o => 
      o.status === 'delivered' && o.pickupDate && o.actualDelivery
    )
    const avgFulfillmentTime = deliveredWithTimes.length > 0 
      ? deliveredWithTimes.reduce((sum, order) => {
          const pickup = new Date(order.pickupDate!).getTime()
          const delivery = new Date(order.actualDelivery!).getTime()
          return sum + (delivery - pickup) / (1000 * 60 * 60 * 24)
        }, 0) / deliveredWithTimes.length
      : 0

    // 按月份统计履约表现
    const monthlyPerformance = orders.reduce((acc, order) => {
      const month = new Date(order.orderDate).toISOString().slice(0, 7)
      if (!acc[month]) {
        acc[month] = { 
          month, 
          total: 0, 
          delivered: 0, 
          exceptions: 0, 
          avgTime: 0, 
          timeSum: 0, 
          timeCount: 0 
        }
      }
      
      acc[month].total += 1
      if (order.status === 'delivered') acc[month].delivered += 1
      if (order.status === 'exception') acc[month].exceptions += 1
      
      if (order.status === 'delivered' && order.pickupDate && order.actualDelivery) {
        const pickup = new Date(order.pickupDate).getTime()
        const delivery = new Date(order.actualDelivery).getTime()
        const days = (delivery - pickup) / (1000 * 60 * 60 * 24)
        acc[month].timeSum += days
        acc[month].timeCount += 1
      }
      
      return acc
    }, {} as Record<string, any>)

    const monthlyData = Object.values(monthlyPerformance)
      .map((data: any) => ({
        month: new Date(data.month + '-01').toLocaleDateString('zh-CN', { year: 'numeric', month: 'short' }),
        onTimeRate: Math.round((data.delivered / data.total) * 100),
        exceptionRate: Math.round((data.exceptions / data.total) * 100),
        avgFulfillmentTime: data.timeCount > 0 ? Math.round((data.timeSum / data.timeCount) * 10) / 10 : 0,
        totalOrders: data.total
      }))
      .sort((a, b) => a.month.localeCompare(b.month))

    return {
      totalOrders,
      deliveredOrders,
      exceptionOrders,
      onTimeRate: Math.round((deliveredOrders / totalOrders) * 100),
      exceptionRate: Math.round((exceptionOrders / totalOrders) * 100),
      avgFulfillmentTime: Math.round(avgFulfillmentTime * 10) / 10,
      monthlyData
    }
  }, [orders])

  // SLA分析数据
  const slaAnalysis = useMemo(() => {
    // 按服务类型分析SLA表现
    const serviceTypeAnalysis = orders.reduce((acc, order) => {
      if (!acc[order.serviceType]) {
        acc[order.serviceType] = {
          serviceType: order.serviceType,
          total: 0,
          onTime: 0,
          delayed: 0,
          avgTime: 0,
          timeSum: 0,
          timeCount: 0,
          slaTarget: order.serviceType === 'overnight' ? 1 : 
                     order.serviceType === 'express' ? 2 : 
                     order.serviceType === 'priority' ? 3 : 5
        }
      }
      
      acc[order.serviceType].total += 1
      
      if (order.status === 'delivered' && order.pickupDate && order.actualDelivery) {
        const pickup = new Date(order.pickupDate).getTime()
        const delivery = new Date(order.actualDelivery).getTime()
        const days = (delivery - pickup) / (1000 * 60 * 60 * 24)
        
        acc[order.serviceType].timeSum += days
        acc[order.serviceType].timeCount += 1
        
        if (days <= acc[order.serviceType].slaTarget) {
          acc[order.serviceType].onTime += 1
        } else {
          acc[order.serviceType].delayed += 1
        }
      }
      
      return acc
    }, {} as Record<string, any>)

    const slaData = Object.values(serviceTypeAnalysis).map((data: any) => ({
      serviceType: data.serviceType,
      total: data.total,
      slaCompliance: Math.round((data.onTime / data.total) * 100),
      avgTime: data.timeCount > 0 ? Math.round((data.timeSum / data.timeCount) * 10) / 10 : 0,
      slaTarget: data.slaTarget,
      onTime: data.onTime,
      delayed: data.delayed
    }))

    return { slaData }
  }, [orders])

  // 异常分析数据
  const exceptionAnalysis = useMemo(() => {
    const exceptionOrders = orders.filter(order => order.status === 'exception' && order.exception)
    
    // 按异常类型统计
    const exceptionTypes = exceptionOrders.reduce((acc, order) => {
      const type = order.exception!.type
      if (!acc[type]) {
        acc[type] = { type, count: 0, orders: [] }
      }
      acc[type].count += 1
      acc[type].orders.push(order)
      return acc
    }, {} as Record<string, any>)

    const typeData = Object.values(exceptionTypes).map((data: any) => ({
      type: data.type,
      count: data.count,
      percentage: Math.round((data.count / exceptionOrders.length) * 100)
    }))

    // 按承运商统计异常
    const carrierExceptions = exceptionOrders.reduce((acc, order) => {
      if (!acc[order.carrier]) {
        acc[order.carrier] = { carrier: order.carrier, exceptions: 0, total: 0 }
      }
      acc[order.carrier].exceptions += 1
      return acc
    }, {} as Record<string, any>)

    // 补充总订单数
    orders.forEach(order => {
      if (carrierExceptions[order.carrier]) {
        carrierExceptions[order.carrier].total += 1
      }
    })

    const carrierData = Object.values(carrierExceptions).map((data: any) => ({
      carrier: data.carrier,
      exceptions: data.exceptions,
      exceptionRate: Math.round((data.exceptions / data.total) * 100)
    }))

    // 按时间统计异常趋势
    const exceptionTrend = exceptionOrders.reduce((acc, order) => {
      const date = new Date(order.orderDate).toISOString().split('T')[0]
      acc[date] = (acc[date] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const trendData = Object.entries(exceptionTrend)
      .map(([date, count]) => ({
        date: new Date(date).toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
        exceptions: count
      }))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-30) // 最近30天

    return {
      totalExceptions: exceptionOrders.length,
      typeData,
      carrierData,
      trendData
    }
  }, [orders])

  // 承运商对比数据
  const carrierComparison = useMemo(() => {
    const carrierStats = orders.reduce((acc, order) => {
      if (!acc[order.carrier]) {
        acc[order.carrier] = {
          carrier: order.carrier,
          total: 0,
          delivered: 0,
          exceptions: 0,
          timeSum: 0,
          timeCount: 0,
          costSum: 0
        }
      }
      
      acc[order.carrier].total += 1
      acc[order.carrier].costSum += order.shippingCost
      
      if (order.status === 'delivered') acc[order.carrier].delivered += 1
      if (order.status === 'exception') acc[order.carrier].exceptions += 1
      
      if (order.status === 'delivered' && order.pickupDate && order.actualDelivery) {
        const pickup = new Date(order.pickupDate).getTime()
        const delivery = new Date(order.actualDelivery).getTime()
        const days = (delivery - pickup) / (1000 * 60 * 60 * 24)
        acc[order.carrier].timeSum += days
        acc[order.carrier].timeCount += 1
      }
      
      return acc
    }, {} as Record<string, any>)

    const carrierData = Object.values(carrierStats).map((stats: any) => ({
      carrier: stats.carrier,
      total: stats.total,
      onTimeRate: Math.round((stats.delivered / stats.total) * 100),
      exceptionRate: Math.round((stats.exceptions / stats.total) * 100),
      avgFulfillmentTime: stats.timeCount > 0 ? 
        Math.round((stats.timeSum / stats.timeCount) * 10) / 10 : 0,
      avgCost: Math.round((stats.costSum / stats.total) * 100) / 100,
      marketShare: Math.round((stats.total / orders.length) * 100)
    }))

    return { carrierData }
  }, [orders])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(value)
  }

  const renderPerformanceReport = () => (
    <div className="space-y-6">
      {/* 关键指标卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{performanceMetrics.onTimeRate}%</div>
              <div className="text-sm text-gray-600">准时交付率</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{performanceMetrics.deliveredOrders.toLocaleString()}</div>
              <div className="text-sm text-gray-600">已完成订单</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{performanceMetrics.avgFulfillmentTime}天</div>
              <div className="text-sm text-gray-600">平均履约时间</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{performanceMetrics.exceptionRate}%</div>
              <div className="text-sm text-gray-600">异常率</div>
            </div>
          </div>
        </div>
      </div>

      {/* 月度履约趋势 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">月度履约表现趋势</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={performanceMetrics.monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="totalOrders" fill="#e5e7eb" name="订单量" />
              <Line yAxisId="right" type="monotone" dataKey="onTimeRate" stroke="#10b981" strokeWidth={2} name="准时率%" />
              <Line yAxisId="right" type="monotone" dataKey="exceptionRate" stroke="#ef4444" strokeWidth={2} name="异常率%" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )

  const renderSLAReport = () => (
    <div className="space-y-6">
      {/* SLA合规性 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">服务类型SLA合规性</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={slaAnalysis.slaData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="serviceType" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="slaCompliance" fill="#10b981" name="SLA合规率%" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SLA详细数据表 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">SLA详细分析</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">服务类型</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">SLA目标</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">平均时效</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">合规率</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">准时订单</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">延迟订单</th>
              </tr>
            </thead>
            <tbody>
              {slaAnalysis.slaData.map((service, index) => (
                <tr key={service.serviceType} className="border-b border-gray-100">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      ></div>
                      <span className="font-medium">{service.serviceType}</span>
                    </div>
                  </td>
                  <td className="text-right py-3 px-4">{service.slaTarget}天</td>
                  <td className="text-right py-3 px-4">{service.avgTime}天</td>
                  <td className="text-right py-3 px-4">
                    <span className={`${
                      service.slaCompliance >= 95 ? 'text-green-600' : 
                      service.slaCompliance >= 90 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {service.slaCompliance}%
                    </span>
                  </td>
                  <td className="text-right py-3 px-4">{service.onTime.toLocaleString()}</td>
                  <td className="text-right py-3 px-4">{service.delayed.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderExceptionReport = () => (
    <div className="space-y-6">
      {/* 异常类型分布 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">异常类型分布</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={exceptionAnalysis.typeData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="count"
                  label={({ type, percentage }) => `${type} ${percentage}%`}
                >
                  {exceptionAnalysis.typeData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">承运商异常率对比</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={exceptionAnalysis.carrierData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="carrier" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="exceptionRate" fill="#ef4444" name="异常率%" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 异常趋势 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">异常趋势 (最近30天)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={exceptionAnalysis.trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="exceptions" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )

  const renderCarrierReport = () => (
    <div className="space-y-6">
      {/* 承运商综合表现 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">承运商综合表现对比</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={carrierComparison.carrierData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="carrier" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="total" fill="#e5e7eb" name="订单量" />
              <Line yAxisId="right" type="monotone" dataKey="onTimeRate" stroke="#10b981" strokeWidth={2} name="准时率%" />
              <Line yAxisId="right" type="monotone" dataKey="exceptionRate" stroke="#ef4444" strokeWidth={2} name="异常率%" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 承运商详细对比表 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">承运商详细对比</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">承运商</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">订单量</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">市场份额</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">准时率</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">异常率</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">平均时效</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">平均成本</th>
              </tr>
            </thead>
            <tbody>
              {carrierComparison.carrierData.map((carrier, index) => (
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
                  <td className="text-right py-3 px-4">{carrier.marketShare}%</td>
                  <td className="text-right py-3 px-4">
                    <span className={`${
                      carrier.onTimeRate >= 90 ? 'text-green-600' : 
                      carrier.onTimeRate >= 80 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {carrier.onTimeRate}%
                    </span>
                  </td>
                  <td className="text-right py-3 px-4">
                    <span className={`${
                      carrier.exceptionRate <= 5 ? 'text-green-600' : 
                      carrier.exceptionRate <= 10 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {carrier.exceptionRate}%
                    </span>
                  </td>
                  <td className="text-right py-3 px-4">{carrier.avgFulfillmentTime}天</td>
                  <td className="text-right py-3 px-4">{formatCurrency(carrier.avgCost)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderCurrentReport = () => {
    switch (reportType) {
      case 'performance':
        return renderPerformanceReport()
      case 'sla':
        return renderSLAReport()
      case 'exception':
        return renderExceptionReport()
      case 'carrier':
        return renderCarrierReport()
      default:
        return renderPerformanceReport()
    }
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* 工具栏 */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Truck className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">履约进度 - 数据报表</h3>
              <p className="text-sm text-gray-600">实时状态跟踪、异常监控、时效分析</p>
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
                    ? 'bg-blue-50 border border-blue-200 text-blue-700'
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