import { useState, useMemo } from 'react'
import { 
  Search, ChevronLeft, ChevronRight, Truck,
  Package, Clock, MapPin, AlertTriangle, Eye, ExternalLink,
  Calendar, DollarSign, Activity, CheckCircle2
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from './StatusBadge'
import type { SmallParcelOrder, SmallParcelFilters } from '../types/smallParcel'

interface SmallParcelFulfillmentListViewProps {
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

export function SmallParcelFulfillmentListView({
  orders,
  selectedOrder,
  onOrderSelect,
  searchQuery = '',
  onSearchChange,
  filters,
  onFiltersChange,
  availableCarriers = [],
  availableWarehouses = [],
}: SmallParcelFulfillmentListViewProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(50)
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'urgent' | 'exception' | 'delayed'>('all')

  // 过滤数据并按履约优先级排序
  const filteredAndSortedOrders = useMemo(() => {
    let result = [...orders]

    // 优先级筛选
    if (priorityFilter === 'urgent') {
      result = result.filter(order => {
        if (order.estimatedDelivery) {
          const eta = new Date(order.estimatedDelivery)
          const now = new Date()
          const hoursUntilDelivery = (eta.getTime() - now.getTime()) / (1000 * 60 * 60)
          return hoursUntilDelivery <= 24 && hoursUntilDelivery > 0
        }
        return false
      })
    } else if (priorityFilter === 'exception') {
      result = result.filter(order => order.status === 'exception')
    } else if (priorityFilter === 'delayed') {
      result = result.filter(order => {
        if (order.estimatedDelivery && !order.actualDelivery) {
          const eta = new Date(order.estimatedDelivery)
          const now = new Date()
          return eta < now
        }
        return false
      })
    }

    // 按履约紧急程度排序
    return result.sort((a, b) => {
      // 异常订单优先
      if (a.status === 'exception' && b.status !== 'exception') return -1
      if (b.status === 'exception' && a.status !== 'exception') return 1

      // 延迟订单次优先
      const aDelayed = a.estimatedDelivery && !a.actualDelivery && new Date(a.estimatedDelivery) < new Date()
      const bDelayed = b.estimatedDelivery && !b.actualDelivery && new Date(b.estimatedDelivery) < new Date()
      if (aDelayed && !bDelayed) return -1
      if (bDelayed && !aDelayed) return 1

      // 按预计送达时间排序
      if (a.estimatedDelivery && b.estimatedDelivery) {
        return new Date(a.estimatedDelivery).getTime() - new Date(b.estimatedDelivery).getTime()
      }

      // 最后按订单日期排序
      return new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
    })
  }, [orders, priorityFilter])

  // 履约统计数据
  const fulfillmentStats = useMemo(() => {
    const totalOrders = filteredAndSortedOrders.length
    const statusCounts = filteredAndSortedOrders.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const delivered = statusCounts.delivered || 0
    const inTransit = statusCounts.in_transit || 0
    const outForDelivery = statusCounts.out_for_delivery || 0
    const exceptions = statusCounts.exception || 0

    // 计算紧急订单数量
    const urgentOrders = filteredAndSortedOrders.filter(order => {
      if (order.estimatedDelivery) {
        const eta = new Date(order.estimatedDelivery)
        const now = new Date()
        const hoursUntilDelivery = (eta.getTime() - now.getTime()) / (1000 * 60 * 60)
        return hoursUntilDelivery <= 24 && hoursUntilDelivery > 0
      }
      return false
    }).length

    // 计算延迟订单数量
    const delayedOrders = filteredAndSortedOrders.filter(order => {
      if (order.estimatedDelivery && !order.actualDelivery) {
        const eta = new Date(order.estimatedDelivery)
        const now = new Date()
        return eta < now
      }
      return false
    }).length

    const onTimeRate = totalOrders > 0 ? Math.round((delivered / totalOrders) * 100) : 0

    return {
      totalOrders,
      delivered,
      inTransit,
      outForDelivery,
      exceptions,
      urgentOrders,
      delayedOrders,
      onTimeRate
    }
  }, [filteredAndSortedOrders])

  // 分页数据
  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize
    return filteredAndSortedOrders.slice(startIndex, startIndex + pageSize)
  }, [filteredAndSortedOrders, currentPage, pageSize])

  const totalPages = Math.ceil(filteredAndSortedOrders.length / pageSize)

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

  const getOrderPriority = (order: SmallParcelOrder) => {
    if (order.status === 'exception') return { level: 'critical', label: '异常', color: 'bg-red-100 text-red-800' }
    
    if (order.estimatedDelivery && !order.actualDelivery) {
      const eta = new Date(order.estimatedDelivery)
      const now = new Date()
      const hoursUntilDelivery = (eta.getTime() - now.getTime()) / (1000 * 60 * 60)
      
      if (eta < now) return { level: 'high', label: '延迟', color: 'bg-orange-100 text-orange-800' }
      if (hoursUntilDelivery <= 24) return { level: 'medium', label: '紧急', color: 'bg-yellow-100 text-yellow-800' }
    }
    
    return { level: 'normal', label: '正常', color: 'bg-green-100 text-green-800' }
  }

  const calculateFulfillmentTime = (order: SmallParcelOrder) => {
    if (order.pickupDate && order.actualDelivery) {
      const pickup = new Date(order.pickupDate).getTime()
      const delivery = new Date(order.actualDelivery).getTime()
      const days = Math.round((delivery - pickup) / (1000 * 60 * 60 * 24) * 10) / 10
      return `${days}天`
    }
    return 'N/A'
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Truck className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">履约进度 - 列表视图</h1>
              <p className="text-sm text-gray-600">实时状态跟踪、异常监控、时效分析</p>
            </div>
          </div>
        </div>

        {/* Fulfillment Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Activity className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-blue-900">{fulfillmentStats.totalOrders.toLocaleString()}</div>
                <div className="text-xs text-blue-600">总订单量</div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-green-900">{fulfillmentStats.onTimeRate}%</div>
                <div className="text-xs text-green-600">准时率</div>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-4 h-4 text-yellow-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-yellow-900">{fulfillmentStats.urgentOrders}</div>
                <div className="text-xs text-yellow-600">紧急订单</div>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-orange-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-orange-900">{fulfillmentStats.delayedOrders}</div>
                <div className="text-xs text-orange-600">延迟订单</div>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-red-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-red-900">{fulfillmentStats.exceptions}</div>
                <div className="text-xs text-red-600">异常订单</div>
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
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-gray-50 transition-all hover:bg-white"
              />
            </div>
          )}
          
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-gray-50 hover:bg-white transition-all cursor-pointer"
          >
            <option value="all">所有订单</option>
            <option value="urgent">紧急订单</option>
            <option value="exception">异常订单</option>
            <option value="delayed">延迟订单</option>
          </select>

          {onFiltersChange && filters && (
            <>
              <select
                value={filters.statuses.length === 1 ? filters.statuses[0] : 'all'}
                onChange={(e) => onFiltersChange({ 
                  ...filters, 
                  statuses: e.target.value === 'all' ? [] : [e.target.value] 
                })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-gray-50 hover:bg-white transition-all cursor-pointer"
              >
                <option value="all">All Status</option>
                {Object.entries(statusLabels).map(([status, label]) => (
                  <option key={status} value={status}>{label}</option>
                ))}
              </select>
              <select
                value={filters.carriers.length === 1 ? filters.carriers[0] : 'all'}
                onChange={(e) => onFiltersChange({ 
                  ...filters, 
                  carriers: e.target.value === 'all' ? [] : [e.target.value] 
                })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-gray-50 hover:bg-white transition-all cursor-pointer"
              >
                <option value="all">All Carriers</option>
                {availableCarriers.map(carrier => (
                  <option key={carrier} value={carrier}>{carrier}</option>
                ))}
              </select>
            </>
          )}
          
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value))
              setCurrentPage(1)
            }}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={25}>25条/页</option>
            <option value={50}>50条/页</option>
            <option value={100}>100条/页</option>
          </select>
        </div>
      </div>

      {/* Orders List */}
      <div className="flex-1 overflow-auto p-4">
        <div className="space-y-3">
          {filteredAndSortedOrders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No orders found</p>
            </div>
          ) : (
            paginatedOrders.map((order) => {
              const isSelected = selectedOrder?.id === order.id
              const priority = getOrderPriority(order)
              const fulfillmentTime = calculateFulfillmentTime(order)

              return (
                <Card
                  key={order.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    isSelected ? 'ring-2 ring-blue-500' : ''
                  } ${priority.level === 'critical' ? 'border-red-200 bg-red-50/30' : 
                      priority.level === 'high' ? 'border-orange-200 bg-orange-50/30' : 
                      priority.level === 'medium' ? 'border-yellow-200 bg-yellow-50/30' : ''}`}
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
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${priority.color}`}>
                            {priority.label}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm mb-2">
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
                            <Clock className="w-4 h-4 text-gray-400" />
                            <div>
                              <p className="text-gray-600">ETA</p>
                              <p className="font-medium text-gray-900">
                                {order.estimatedDelivery ? formatDate(order.estimatedDelivery) : 'N/A'}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Activity className="w-4 h-4 text-gray-400" />
                            <div>
                              <p className="text-gray-600">Fulfillment Time</p>
                              <p className="font-medium text-gray-900">{fulfillmentTime}</p>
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
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />
                            <span>Cost: ${order.shippingCost}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span>Zone: {order.zone}</span>
                          </div>
                        </div>

                        {/* Exception Info */}
                        {order.exception && (
                          <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg">
                            <div className="flex items-center gap-1 text-red-800">
                              <AlertTriangle className="w-3 h-3" />
                              <span className="text-xs font-medium">{order.exception.type}</span>
                            </div>
                            <div className="text-xs text-red-600 mt-1">{order.exception.description}</div>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center space-x-2 ml-4">
                        <button
                          className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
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

      {/* Pagination */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            显示第 {((currentPage - 1) * pageSize) + 1} - {Math.min(currentPage * pageSize, filteredAndSortedOrders.length)} 条，
            共 {filteredAndSortedOrders.length} 条记录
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
                        ? 'bg-blue-600 text-white'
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
    </div>
  )
}