import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { TrendingUp, Package, Truck, MapPin, Clock, DollarSign } from 'lucide-react'
import type { SmallParcelOrder, SmallParcelDashboardData } from '../types/smallParcel'

interface SmallParcelUnifiedReportViewProps {
  orders: SmallParcelOrder[]
  dashboardData: SmallParcelDashboardData
}

const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#6b7280']

export function SmallParcelUnifiedReportView({
  orders,
  dashboardData,
}: SmallParcelUnifiedReportViewProps) {
  
  // 按日期统计订单量
  const dailyOrderStats = useMemo(() => {
    const stats = orders.reduce((acc, order) => {
      const date = new Date(order.orderDate).toISOString().split('T')[0]
      if (!acc[date]) {
        acc[date] = { date, orders: 0, revenue: 0 }
      }
      acc[date].orders += 1
      acc[date].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { date: string, orders: number, revenue: number }>)
    
    return Object.values(stats).sort((a, b) => a.date.localeCompare(b.date)).slice(-30)
  }, [orders])

  // 按承运商统计
  const carrierStats = useMemo(() => {
    const stats = orders.reduce((acc, order) => {
      if (!acc[order.carrier]) {
        acc[order.carrier] = { name: order.carrier, orders: 0, revenue: 0 }
      }
      acc[order.carrier].orders += 1
      acc[order.carrier].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { name: string, orders: number, revenue: number }>)
    
    return Object.values(stats).sort((a, b) => b.orders - a.orders)
  }, [orders])

  // 按状态统计
  const statusStats = useMemo(() => {
    const statusLabels = {
      'picked_up': '已揽收',
      'in_transit': '运输中',
      'out_for_delivery': '派送中',
      'delivered': '已送达',
      'exception': '异常',
      'pending': '待处理'
    }
    
    const stats = orders.reduce((acc, order) => {
      const status = order.status
      if (!acc[status]) {
        acc[status] = { name: statusLabels[status as keyof typeof statusLabels] || status, value: 0 }
      }
      acc[status].value += 1
      return acc
    }, {} as Record<string, { name: string, value: number }>)
    
    return Object.values(stats)
  }, [orders])

  // 按地区统计
  const regionStats = useMemo(() => {
    const stats = orders.reduce((acc, order) => {
      const region = order.destination.state
      if (!acc[region]) {
        acc[region] = { name: region, orders: 0, revenue: 0 }
      }
      acc[region].orders += 1
      acc[region].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { name: string, orders: number, revenue: number }>)
    
    return Object.values(stats).sort((a, b) => b.orders - a.orders).slice(0, 10)
  }, [orders])

  // 总体统计
  const overallStats = useMemo(() => {
    const totalOrders = orders.length
    const totalRevenue = orders.reduce((sum, order) => sum + order.shippingCost, 0)
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0
    const deliveredOrders = orders.filter(order => order.status === 'delivered').length
    const deliveryRate = totalOrders > 0 ? (deliveredOrders / totalOrders) * 100 : 0
    const exceptionOrders = orders.filter(order => order.status === 'exception').length
    const exceptionRate = totalOrders > 0 ? (exceptionOrders / totalOrders) * 100 : 0
    
    return {
      totalOrders,
      totalRevenue,
      avgOrderValue,
      deliveryRate,
      exceptionRate,
      uniqueCarriers: new Set(orders.map(o => o.carrier)).size,
      uniqueRegions: new Set(orders.map(o => o.destination.state)).size
    }
  }, [orders])

  return (
    <div className="h-full w-full overflow-auto bg-gray-50">
      <div className="p-6">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Small Parcel Analytics</h1>
          <p className="text-gray-600 mt-2">Comprehensive small parcel business analytics report</p>
        </div>

        {/* Overall Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900">{overallStats.totalOrders.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">${overallStats.totalRevenue.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
                <p className="text-2xl font-bold text-gray-900">${overallStats.avgOrderValue.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Delivery Rate</p>
                <p className="text-2xl font-bold text-gray-900">{overallStats.deliveryRate.toFixed(1)}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Order Trend Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Trends (Last 30 Days)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyOrderStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value) => new Date(value).toLocaleDateString('en-US')}
                  formatter={(value: any, name: string) => [
                    name === 'orders' ? `${value} orders` : `$${value.toFixed(2)}`,
                    name === 'orders' ? 'Orders' : 'Revenue'
                  ]}
                />
                <Line type="monotone" dataKey="orders" stroke="#8b5cf6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Order Status Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Status Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusStats}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusStats.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Carrier Analysis */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Carrier Order Volume</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={carrierStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value: any) => [`${value} orders`, 'Orders']} />
                <Bar dataKey="orders" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Regional Analysis */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Delivery Regions (Top 10)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={regionStats} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={60} />
                <Tooltip formatter={(value: any) => [`${value} orders`, 'Orders']} />
                <Bar dataKey="orders" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 详细统计表格 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 承运商详细统计 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Truck className="w-5 h-5 mr-2 text-blue-600" />
              承运商详细统计
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 font-medium text-gray-600">承运商</th>
                    <th className="text-right py-2 font-medium text-gray-600">订单数</th>
                    <th className="text-right py-2 font-medium text-gray-600">收入</th>
                    <th className="text-right py-2 font-medium text-gray-600">平均价值</th>
                  </tr>
                </thead>
                <tbody>
                  {carrierStats.slice(0, 8).map((carrier) => (
                    <tr key={carrier.name} className="border-b border-gray-100">
                      <td className="py-2 font-medium text-gray-900">{carrier.name}</td>
                      <td className="text-right py-2 text-gray-600">{carrier.orders}</td>
                      <td className="text-right py-2 text-gray-600">${carrier.revenue.toFixed(2)}</td>
                      <td className="text-right py-2 text-gray-600">
                        ${(carrier.revenue / carrier.orders).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 地区详细统计 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-green-600" />
              地区详细统计
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 font-medium text-gray-600">地区</th>
                    <th className="text-right py-2 font-medium text-gray-600">订单数</th>
                    <th className="text-right py-2 font-medium text-gray-600">收入</th>
                    <th className="text-right py-2 font-medium text-gray-600">占比</th>
                  </tr>
                </thead>
                <tbody>
                  {regionStats.slice(0, 8).map((region) => (
                    <tr key={region.name} className="border-b border-gray-100">
                      <td className="py-2 font-medium text-gray-900">{region.name}</td>
                      <td className="text-right py-2 text-gray-600">{region.orders}</td>
                      <td className="text-right py-2 text-gray-600">${region.revenue.toFixed(2)}</td>
                      <td className="text-right py-2 text-gray-600">
                        {((region.orders / overallStats.totalOrders) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 关键指标总结 */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">关键指标总结</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{overallStats.uniqueCarriers}</div>
              <div className="text-sm text-gray-600">合作承运商数量</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{overallStats.uniqueRegions}</div>
              <div className="text-sm text-gray-600">覆盖地区数量</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600 mb-2">{overallStats.exceptionRate.toFixed(1)}%</div>
              <div className="text-sm text-gray-600">异常订单率</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}