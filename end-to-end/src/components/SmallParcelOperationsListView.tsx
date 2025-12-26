import { useState, useMemo } from 'react'
import { 
  Search, ChevronLeft, ChevronRight, BarChart3,
  Package, Clock, MapPin, Truck, Eye, ExternalLink,
  Calendar, DollarSign, TrendingUp, Users
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from './StatusBadge'
import type { SmallParcelOrder, SmallParcelFilters } from '../types/smallParcel'

interface SmallParcelOperationsListViewProps {
  orders: SmallParcelOrder[]
  selectedOrder: SmallParcelOrder | null
  onOrderSelect: (order: SmallParcelOrder | null) => void
  searchQuery?: string
  onSearchChange?: (query: string) => void
  filters?: SmallParcelFilters
  onFiltersChange?: (filters: SmallParcelFilters) => void
  availableCarriers?: string[]
  availableWarehouses?: string[]
}

const statusLabels = {
  'picked_up': '已揽收',
  'in_transit': '运输中',
  'out_for_delivery': '派送中',
  'delivered': '已送达',
  'exception': '异常',
  'pending': '待处理'
}

const carrierIcons = {
  'UPS': '🚚',
  'FedEx': '📦',
  'USPS': '📮',
  'DHL': '✈️'
}

export function SmallParcelOperationsListView({
  orders,
  selectedOrder,
  onOrderSelect,
  searchQuery = '',
  onSearchChange,
  filters,
  onFiltersChange,
  availableCarriers = [],
  availableWarehouses = [],
}: SmallParcelOperationsListViewProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(50)
  const [groupBy, setGroupBy] = useState<'none' | 'carrier' | 'region' | 'date'>('none')

  // 过滤数据
  const filteredOrders = useMemo(() => {
    return [...orders].sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime())
  }, [orders])

  // 运营统计数据
  const operationsStats = useMemo(() => {
    const totalOrders = filteredOrders.length
    const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.shippingCost, 0)
    
    // 按承运商分组
    const carrierGroups = filteredOrders.reduce((acc, order) => {
      if (!acc[order.carrier]) {
        acc[order.carrier] = { orders: [], revenue: 0 }
      }
      acc[order.carrier].orders.push(order)
      acc[order.carrier].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { orders: SmallParcelOrder[], revenue: number }>)

    // 按区域分组
    const regionGroups = filteredOrders.reduce((acc, order) => {
      const region = order.destination.state
      if (!acc[region]) {
        acc[region] = { orders: [], revenue: 0 }
      }
      acc[region].orders.push(order)
      acc[region].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { orders: SmallParcelOrder[], revenue: number }>)

    // 按日期分组
    const dateGroups = filteredOrders.reduce((acc, order) => {
      const date = new Date(order.orderDate).toISOString().split('T')[0]
      if (!acc[date]) {
        acc[date] = { orders: [], revenue: 0 }
      }
      acc[date].orders.push(order)
      acc[date].revenue += order.shippingCost
      return acc
    }, {} as Record<string, { orders: SmallParcelOrder[], revenue: number }>)

    return {
      totalOrders,
      totalRevenue: Math.round(totalRevenue),
      avgOrderValue: Math.round((totalRevenue / totalOrders) * 100) / 100,
      carrierGroups,
      regionGroups,
      dateGroups,
      topCarrier: Object.entries(carrierGroups).sort((a, b) => b[1].orders.length - a[1].orders.length)[0],
      topRegion: Object.entries(regionGroups).sort((a, b) => b[1].orders.length - a[1].orders.length)[0]
    }
  }, [filteredOrders])

  // 分组数据
  const groupedData = useMemo(() => {
    switch (groupBy) {
      case 'carrier':
        return Object.entries(operationsStats.carrierGroups).map(([carrier, data]) => ({
          key: carrier,
          label: `${carrier} (${data.orders.length} orders, $${Math.round(data.revenue)})`,
          orders: data.orders,
          stats: { orders: data.orders.length, revenue: data.revenue }
        }))
      case 'region':
        return Object.entries(operationsStats.regionGroups).map(([region, data]) => ({
          key: region,
          label: `${region} (${data.orders.length} orders, $${Math.round(data.revenue)})`,
          orders: data.orders,
          stats: { orders: data.orders.length, revenue: data.revenue }
        }))
      case 'date':
        return Object.entries(operationsStats.dateGroups)
          .sort((a, b) => b[0].localeCompare(a[0]))
          .map(([date, data]) => ({
            key: date,
            label: `${new Date(date).toLocaleDateString('zh-CN')} (${data.orders.length} orders, $${Math.round(data.revenue)})`,
            orders: data.orders,
            stats: { orders: data.orders.length, revenue: data.revenue }
          }))
      default:
        return [{ key: 'all', label: 'All Orders', orders: filteredOrders, stats: { orders: filteredOrders.length, revenue: operationsStats.totalRevenue } }]
    }
  }, [groupBy, operationsStats, filteredOrders])

  // 分页数据
  const paginatedData = useMemo(() => {
    if (groupBy === 'none') {
      const startIndex = (currentPage - 1) * pageSize
      return [{
        key: 'all',
        label: 'All Orders',
        orders: filteredOrders.slice(startIndex, startIndex + pageSize),
        stats: { orders: filteredOrders.length, revenue: operationsStats.totalRevenue }
      }]
    }
    return groupedData
  }, [groupedData, currentPage, pageSize, groupBy, filteredOrders, operationsStats.totalRevenue])

  const totalPages = Math.ceil(filteredOrders.length / pageSize)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getOrderStatusIcon = (status: string) => {
    switch (status) {
      case 'picked_up': return '📦'
      case 'in_transit': return '🚛'
      case 'out_for_delivery': return '🚚'
      case 'delivered': return '✅'
      case 'exception': return '⚠️'
      case 'pending': return '⏳'
      default: return '📋'
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">运营总览 - 列表视图</h1>
              <p className="text-sm text-gray-600">订单密度分析、区域趋势、承运商分布</p>
            </div>
          </div>
        </div>

        {/* Operations Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <Package className="w-4 h-4 text-purple-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-purple-900">{operationsStats.totalOrders.toLocaleString()}</div>
                <div className="text-xs text-purple-600">总订单量</div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-green-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-green-900">${operationsStats.totalRevenue.toLocaleString()}</div>
                <div className="text-xs text-green-600">总收入</div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-blue-900">${operationsStats.avgOrderValue}</div>
                <div className="text-xs text-blue-600">平均订单价值</div>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 text-orange-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-orange-900">{operationsStats.topCarrier?.[0] || 'N/A'}</div>
                <div className="text-xs text-orange-600">主要承运商</div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          {onSearchChange && (
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tracking#, order#, customer..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm bg-gray-50 transition-all hover:bg-white"
              />
            </div>
          )}
          
          <select
            value={groupBy}
            onChange={(e) => setGroupBy(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm bg-gray-50 hover:bg-white transition-all cursor-pointer"
          >
            <option value="none">不分组</option>
            <option value="carrier">按承运商分组</option>
            <option value="region">按区域分组</option>
            <option value="date">按日期分组</option>
          </select>

          {onFiltersChange && filters && (
            <>
              <select
                value={filters.carriers.length === 1 ? filters.carriers[0] : 'all'}
                onChange={(e) => onFiltersChange({ 
                  ...filters, 
                  carriers: e.target.value === 'all' ? [] : [e.target.value] 
                })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm bg-gray-50 hover:bg-white transition-all cursor-pointer"
              >
                <option value="all">All Carriers</option>
                {availableCarriers.map(carrier => (
                  <option key={carrier} value={carrier}>{carrier}</option>
                ))}
              </select>
              {availableWarehouses.length > 0 && (
                <select
                  value={filters.warehouses.length === 1 ? filters.warehouses[0] : 'all'}
                  onChange={(e) => onFiltersChange({ 
                    ...filters, 
                    warehouses: e.target.value === 'all' ? [] : [e.target.value] 
                  })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm bg-gray-50 hover:bg-white transition-all cursor-pointer"
                >
                  <option value="all">All Warehouses</option>
                  {availableWarehouses.map(warehouse => (
                    <option key={warehouse} value={warehouse}>{warehouse}</option>
                  ))}
                </select>
              )}
            </>
          )}
          
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value))
              setCurrentPage(1)
            }}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value={25}>25条/页</option>
            <option value={50}>50条/页</option>
            <option value={100}>100条/页</option>
          </select>
        </div>
      </div>

      {/* Orders List */}
      <div className="flex-1 overflow-auto p-4">
        <div className="space-y-4">
          {paginatedData.map((group) => (
            <div key={group.key}>
              {/* Group Header */}
              {groupBy !== 'none' && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">{group.label}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>订单: {group.stats.orders}</span>
                      <span>收入: ${group.stats.revenue.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Orders in Group */}
              <div className="space-y-3">
                {group.orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No orders found</p>
                  </div>
                ) : (
                  group.orders.map((order) => {
                    const isSelected = selectedOrder?.id === order.id

                    return (
                      <Card
                        key={order.id}
                        className={`cursor-pointer transition-all hover:shadow-md ${
                          isSelected ? 'ring-2 ring-purple-500' : ''
                        }`}
                        onClick={() => onOrderSelect(isSelected ? null : order)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl">{getOrderStatusIcon(order.status)}</span>
                                <span className="text-lg">{carrierIcons[order.carrier]}</span>
                                <h3 className="font-semibold text-gray-900">{order.trackingNumber}</h3>
                                <StatusBadge status={order.status} />
                              </div>

                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-2">
                                <div className="flex items-center gap-2">
                                  <Package className="w-4 h-4 text-gray-400" />
                                  <div>
                                    <p className="text-gray-600">Order ID</p>
                                    <p className="font-medium text-gray-900">{order.orderId}</p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <Calendar className="w-4 h-4 text-gray-400" />
                                  <div>
                                    <p className="text-gray-600">Order Date</p>
                                    <p className="font-medium text-gray-900">{formatDate(order.orderDate)}</p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <DollarSign className="w-4 h-4 text-gray-400" />
                                  <div>
                                    <p className="text-gray-600">Shipping Cost</p>
                                    <p className="font-medium text-gray-900">${order.shippingCost}</p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4 text-gray-400" />
                                  <div>
                                    <p className="text-gray-600">Destination</p>
                                    <p className="font-medium text-gray-900">
                                      {order.destination.city}, {order.destination.state}
                                    </p>
                                  </div>
                                </div>
                              </div>

                              {/* Additional Info */}
                              <div className="flex items-center gap-4 text-xs text-gray-600 mt-2">
                                <div className="flex items-center gap-1">
                                  <span>Customer: {order.customerName}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Truck className="w-3 h-3" />
                                  <span>Carrier: {order.carrier}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <span>Service: {order.serviceType}</span>
                                </div>
                                {order.estimatedDelivery && (
                                  <div className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    <span>ETA: {formatDate(order.estimatedDelivery)}</span>
                                  </div>
                                )}
                                <div className="flex items-center gap-1">
                                  <span>Zone: {order.zone}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center space-x-2 ml-4">
                              <button
                                className="p-1 text-gray-400 hover:text-purple-600 transition-colors"
                                title="查看详情"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                                title="跟踪包裹"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination - only show for non-grouped view */}
      {groupBy === 'none' && (
        <div className="bg-white border-t border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              显示第 {((currentPage - 1) * pageSize) + 1} - {Math.min(currentPage * pageSize, filteredOrders.length)} 条，
              共 {filteredOrders.length} 条记录
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 border border-gray-300 rounded-lg text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <div className="flex items-center space-x-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum
                  if (totalPages <= 5) {
                    pageNum = i + 1
                  } else if (currentPage <= 3) {
                    pageNum = i + 1
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i
                  } else {
                    pageNum = currentPage - 2 + i
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-3 py-1 rounded-lg text-sm ${
                        currentPage === pageNum
                          ? 'bg-purple-600 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  )
                })}
              </div>
              
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 border border-gray-300 rounded-lg text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}