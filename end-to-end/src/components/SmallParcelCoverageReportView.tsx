import { useState, useMemo } from 'react'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, ScatterChart, Scatter, ComposedChart, Legend
} from 'recharts'
import { 
  Download, MapPin, Target, Calculator, 
  TrendingUp, DollarSign, Activity, Zap
} from 'lucide-react'
import type { SmallParcelOrder, SmallParcelDashboardData } from '../types/smallParcel'

interface SmallParcelCoverageReportViewProps {
  orders: SmallParcelOrder[]
  dashboardData: SmallParcelDashboardData
}

type ReportType = 'coverage' | 'utilization' | 'cost' | 'optimization'

export function SmallParcelCoverageReportView({ orders, dashboardData }: SmallParcelCoverageReportViewProps) {
  const [reportType, setReportType] = useState<ReportType>('coverage')

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#84cc16']

  // 报表类型选项
  const reportOptions = [
    {
      id: 'coverage' as ReportType,
      name: '覆盖分析',
      description: '地理覆盖范围',
      icon: MapPin,
      color: 'bg-green-500'
    },
    {
      id: 'utilization' as ReportType,
      name: '利用率分析',
      description: '仓库利用效率',
      icon: Activity,
      color: 'bg-blue-500'
    },
    {
      id: 'cost' as ReportType,
      name: '成本分析',
      description: '运营成本优化',
      icon: DollarSign,
      color: 'bg-yellow-500'
    },
    {
      id: 'optimization' as ReportType,
      name: '优化建议',
      description: '最优发货推荐',
      icon: Target,
      color: 'bg-purple-500'
    }
  ]

  // 覆盖分析数据
  const coverageAnalysis = useMemo(() => {
    const warehouses = dashboardData.fulfillmentData.warehouses
    
    const warehouseData = warehouses.map(warehouse => {
      const warehouseOrders = orders.filter(order => order.origin.warehouseId === warehouse.id)
      const serviceStates = new Set(warehouseOrders.map(order => order.destination.state))
      const serviceCities = new Set(warehouseOrders.map(order => order.destination.city))
      
      return {
        name: warehouse.name.split(' ')[0],
        warehouseId: warehouse.id,
        totalOrders: warehouseOrders.length,
        serviceStates: serviceStates.size,
        serviceCities: serviceCities.size,
        coordinates: warehouse.coordinates,
        capacity: warehouse.capacity,
        currentVolume: warehouse.currentVolume
      }
    })

    // 按州统计覆盖情况
    const stateCoverage = orders.reduce((acc, order) => {
      const state = order.destination.state
      if (!acc[state]) {
        acc[state] = { state, orders: 0, warehouses: new Set() }
      }
      acc[state].orders += 1
      acc[state].warehouses.add(order.origin.warehouseId)
      return acc
    }, {} as Record<string, any>)

    const stateData = Object.values(stateCoverage).map((data: any) => ({
      state: data.state,
      orders: data.orders,
      warehouseCount: data.warehouses.size,
      coverage: data.warehouses.size > 1 ? 'multiple' : 'single'
    })).sort((a, b) => b.orders - a.orders).slice(0, 15)

    return { warehouseData, stateData }
  }, [orders, dashboardData.fulfillmentData.warehouses])

  // 利用率分析数据
  const utilizationAnalysis = useMemo(() => {
    const warehouses = dashboardData.fulfillmentData.warehouses
    
    const utilizationData = warehouses.map(warehouse => {
      const warehouseOrders = orders.filter(order => order.origin.warehouseId === warehouse.id)
      const utilizationRate = (warehouse.currentVolume / warehouse.capacity) * 100
      
      return {
        name: warehouse.name.split(' ')[0],
        utilizationRate: Math.round(utilizationRate),
        capacity: warehouse.capacity,
        currentVolume: warehouse.currentVolume,
        orders: warehouseOrders.length,
        efficiency: warehouseOrders.length > 0 ? (warehouseOrders.length / warehouse.operatingCost) * 1000 : 0
      }
    }).sort((a, b) => b.utilizationRate - a.utilizationRate)

    // 利用率分布
    const utilizationDistribution = [
      { range: '0-20%', count: utilizationData.filter(w => w.utilizationRate <= 20).length },
      { range: '21-40%', count: utilizationData.filter(w => w.utilizationRate > 20 && w.utilizationRate <= 40).length },
      { range: '41-60%', count: utilizationData.filter(w => w.utilizationRate > 40 && w.utilizationRate <= 60).length },
      { range: '61-80%', count: utilizationData.filter(w => w.utilizationRate > 60 && w.utilizationRate <= 80).length },
      { range: '81-100%', count: utilizationData.filter(w => w.utilizationRate > 80).length }
    ]

    return { utilizationData, utilizationDistribution }
  }, [orders, dashboardData.fulfillmentData.warehouses])

  // 成本分析数据
  const costAnalysis = useMemo(() => {
    const warehouses = dashboardData.fulfillmentData.warehouses
    
    const costData = warehouses.map(warehouse => {
      const warehouseOrders = orders.filter(order => order.origin.warehouseId === warehouse.id)
      const totalRevenue = warehouseOrders.reduce((sum, order) => sum + order.shippingCost, 0)
      const avgShippingCost = totalRevenue / warehouseOrders.length || 0
      const costEfficiency = warehouseOrders.length > 0 ? (warehouseOrders.length / warehouse.operatingCost) * 1000 : 0
      
      return {
        name: warehouse.name.split(' ')[0],
        operatingCost: warehouse.operatingCost / 1000, // 转换为千美元
        avgShippingCost: Math.round(avgShippingCost * 100) / 100,
        totalRevenue: Math.round(totalRevenue / 1000), // 转换为千美元
        costEfficiency: Math.round(costEfficiency),
        orders: warehouseOrders.length
      }
    }).sort((a, b) => b.costEfficiency - a.costEfficiency)

    return { costData }
  }, [orders, dashboardData.fulfillmentData.warehouses])

  // 优化建议数据
  const optimizationRecommendations = useMemo(() => {
    // 分析订单密度高但成本高的区域
    const stateAnalysis = orders.reduce((acc, order) => {
      const state = order.destination.state
      if (!acc[state]) {
        acc[state] = { orders: [], totalCost: 0 }
      }
      acc[state].orders.push(order)
      acc[state].totalCost += order.shippingCost
      return acc
    }, {} as Record<string, any>)

    const recommendations = Object.entries(stateAnalysis)
      .map(([state, data]) => {
        const avgCost = data.totalCost / data.orders.length
        const orderCount = data.orders.length
        
        let recommendation = 'optimize_routing'
        let priority = 'low'
        
        if (orderCount > 100 && avgCost > 15) {
          recommendation = 'new_warehouse'
          priority = 'high'
        } else if (orderCount > 50 && avgCost > 12) {
          recommendation = 'expand_coverage'
          priority = 'medium'
        }
        
        return {
          state,
          orderCount,
          avgCost: Math.round(avgCost * 100) / 100,
          totalRevenue: Math.round(data.totalCost),
          recommendation,
          priority,
          potentialSavings: orderCount > 50 ? Math.round(orderCount * (avgCost - 10) * 0.3) : 0
        }
      })
      .sort((a, b) => b.orderCount - a.orderCount)
      .slice(0, 10)

    return { recommendations }
  }, [orders])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(value)
  }

  const renderCoverageReport = () => (
    <div className="space-y-6">
      {/* 仓库覆盖对比 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">仓库覆盖范围对比</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={coverageAnalysis.warehouseData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="totalOrders" fill="#10b981" name="订单量" />
              <Line yAxisId="right" type="monotone" dataKey="serviceStates" stroke="#3b82f6" strokeWidth={2} name="覆盖州数" />
              <Line yAxisId="right" type="monotone" dataKey="serviceCities" stroke="#f59e0b" strokeWidth={2} name="覆盖城市数" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 州级覆盖分析 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">主要州覆盖情况 (Top 15)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={coverageAnalysis.stateData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="state" type="category" width={60} />
              <Tooltip />
              <Bar dataKey="orders" fill="#10b981" name="订单数" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )

  const renderUtilizationReport = () => (
    <div className="space-y-6">
      {/* 仓库利用率对比 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">仓库利用率对比</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={utilizationAnalysis.utilizationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="utilizationRate" fill="#3b82f6" name="利用率%" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 利用率分布 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">利用率分布</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={utilizationAnalysis.utilizationDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="count"
                  label={({ range, count }) => `${range}: ${count}`}
                >
                  {utilizationAnalysis.utilizationDistribution.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">效率散点图</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart data={utilizationAnalysis.utilizationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="utilizationRate" name="利用率%" />
                <YAxis dataKey="efficiency" name="效率" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter dataKey="orders" fill="#8b5cf6" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )

  const renderCostReport = () => (
    <div className="space-y-6">
      {/* 成本效率对比 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">仓库成本效率对比</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={costAnalysis.costData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="operatingCost" fill="#ef4444" name="运营成本(千$)" />
              <Bar yAxisId="left" dataKey="totalRevenue" fill="#10b981" name="总收入(千$)" />
              <Line yAxisId="right" type="monotone" dataKey="costEfficiency" stroke="#8b5cf6" strokeWidth={2} name="成本效率" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 成本详细分析表 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">成本详细分析</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">仓库</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">订单量</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">运营成本</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">总收入</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">平均运费</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">成本效率</th>
              </tr>
            </thead>
            <tbody>
              {costAnalysis.costData.map((warehouse, index) => (
                <tr key={warehouse.name} className="border-b border-gray-100">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      ></div>
                      <span className="font-medium">{warehouse.name}</span>
                    </div>
                  </td>
                  <td className="text-right py-3 px-4">{warehouse.orders.toLocaleString()}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(warehouse.operatingCost * 1000)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(warehouse.totalRevenue * 1000)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(warehouse.avgShippingCost)}</td>
                  <td className="text-right py-3 px-4">
                    <span className={`${
                      warehouse.costEfficiency > 100 ? 'text-green-600' : 
                      warehouse.costEfficiency > 50 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {warehouse.costEfficiency}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderOptimizationReport = () => (
    <div className="space-y-6">
      {/* 优化建议概览 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-red-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {optimizationRecommendations.recommendations.filter(r => r.recommendation === 'new_warehouse').length}
              </div>
              <div className="text-sm text-gray-600">建议新建仓库</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {optimizationRecommendations.recommendations.filter(r => r.recommendation === 'expand_coverage').length}
              </div>
              <div className="text-sm text-gray-600">扩大覆盖范围</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(optimizationRecommendations.recommendations.reduce((sum, r) => sum + r.potentialSavings, 0))}
              </div>
              <div className="text-sm text-gray-600">潜在节省</div>
            </div>
          </div>
        </div>
      </div>

      {/* 详细优化建议 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">详细优化建议</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">州</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">订单量</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">平均成本</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">总收入</th>
                <th className="text-center py-3 px-4 font-medium text-gray-900">优先级</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">建议</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">潜在节省</th>
              </tr>
            </thead>
            <tbody>
              {optimizationRecommendations.recommendations.map((rec, index) => (
                <tr key={rec.state} className="border-b border-gray-100">
                  <td className="py-3 px-4">
                    <span className="font-medium">{rec.state}</span>
                  </td>
                  <td className="text-right py-3 px-4">{rec.orderCount.toLocaleString()}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(rec.avgCost)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(rec.totalRevenue)}</td>
                  <td className="text-center py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      rec.priority === 'high' ? 'bg-red-100 text-red-800' :
                      rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {rec.priority === 'high' ? '高' : rec.priority === 'medium' ? '中' : '低'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm">
                      {rec.recommendation === 'new_warehouse' ? '建议新建仓库' :
                       rec.recommendation === 'expand_coverage' ? '扩大覆盖范围' :
                       '优化路由'}
                    </span>
                  </td>
                  <td className="text-right py-3 px-4">
                    <span className="text-green-600 font-medium">
                      {formatCurrency(rec.potentialSavings)}
                    </span>
                  </td>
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
      case 'coverage':
        return renderCoverageReport()
      case 'utilization':
        return renderUtilizationReport()
      case 'cost':
        return renderCostReport()
      case 'optimization':
        return renderOptimizationReport()
      default:
        return renderCoverageReport()
    }
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* 工具栏 */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">仓库覆盖 - 数据报表</h3>
              <p className="text-sm text-gray-600">覆盖范围分析、最优发货推荐</p>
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
                    ? 'bg-green-50 border border-green-200 text-green-700'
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