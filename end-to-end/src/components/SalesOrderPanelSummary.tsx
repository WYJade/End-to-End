import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Package, DollarSign, X, MapPin, Truck, CheckCircle2, Clock, Search, ChevronDown, ChevronUp, ExternalLink, Store } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { mockSalesOrders } from '@/data/mockDataExtended'
import type { SalesOrder, SalesOrderStatus } from '@/types/scope1'
import { formatDate } from '@/lib/utils'

interface SalesOrderPanelSummaryProps {
  onClose?: () => void
  onSalesOrderSelect?: (orderId: string) => void
}

type StatusFilter = 'all' | 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled'
type PlatformFilter = 'all' | 'Amazon US' | 'Amazon EU' | 'Shopify' | 'eBay' | 'Walmart'
type FulfillmentFilter = 'all' | 'FBA' | 'FBM' | 'Dropship'
type SortBy = 'date' | 'amount' | 'quantity' | 'status' | 'platform'
type SortOrder = 'asc' | 'desc'

const platformColors = {
  'Amazon US': 'bg-orange-50 border-orange-500',
  'Amazon EU': 'bg-orange-50 border-orange-500',
  'Shopify': 'bg-green-50 border-green-500',
  'eBay': 'bg-blue-50 border-blue-500',
  'Walmart': 'bg-blue-50 border-blue-500',
}

const platformIcons = {
  'Amazon US': Store,
  'Amazon EU': Store,
  'Shopify': ShoppingCart,
  'eBay': ShoppingCart,
  'Walmart': Store,
}

export function SalesOrderPanelSummary({ onClose, onSalesOrderSelect }: SalesOrderPanelSummaryProps) {
  // 状态管理
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('all')
  const [fulfillmentFilter, setFulfillmentFilter] = useState<FulfillmentFilter>('all')
  const [sortBy, setSortBy] = useState<SortBy>('date')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [expanded, setExpanded] = useState(false)

  // 获取所有Sales Order数据
  const allSalesOrders = mockSalesOrders

  // 过滤和排序Sales Order列表
  const filteredAndSortedOrders = useMemo(() => {
    let filtered = allSalesOrders

    // 搜索过滤
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(order => 
        order.orderNumber.toLowerCase().includes(query) ||
        order.productName.toLowerCase().includes(query) ||
        order.sku.toLowerCase().includes(query) ||
        order.platform.toLowerCase().includes(query) ||
        (order.customer?.name.toLowerCase().includes(query))
      )
    }

    // 状态过滤
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter)
    }

    // 平台过滤
    if (platformFilter !== 'all') {
      filtered = filtered.filter(order => order.platform === platformFilter)
    }

    // 履约方式过滤
    if (fulfillmentFilter !== 'all') {
      filtered = filtered.filter(order => order.fulfillmentMethod === fulfillmentFilter)
    }

    // 排序
    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime()
          break
        case 'amount':
          comparison = a.totalAmount - b.totalAmount
          break
        case 'quantity':
          comparison = a.quantity - b.quantity
          break
        case 'status':
          comparison = a.status.localeCompare(b.status)
          break
        case 'platform':
          comparison = a.platform.localeCompare(b.platform)
          break
      }
      return sortOrder === 'asc' ? comparison : -comparison
    })

    return sorted
  }, [allSalesOrders, searchQuery, statusFilter, platformFilter, fulfillmentFilter, sortBy, sortOrder])

  // 显示的订单列表（考虑展开/收起）
  const displayedOrders = expanded ? filteredAndSortedOrders : filteredAndSortedOrders.slice(0, 5)

  // 计算汇总数据
  const totalOrders = filteredAndSortedOrders.length
  const totalRevenue = filteredAndSortedOrders.reduce((sum, order) => sum + order.totalAmount, 0)
  const totalQuantity = filteredAndSortedOrders.reduce((sum, order) => sum + order.quantity, 0)
  
  // 按状态分组
  const statusCounts = {
    Pending: allSalesOrders.filter(o => o.status === 'Pending').length,
    Processing: allSalesOrders.filter(o => o.status === 'Processing').length,
    Shipped: allSalesOrders.filter(o => o.status === 'Shipped').length,
    Delivered: allSalesOrders.filter(o => o.status === 'Delivered').length,
    Cancelled: allSalesOrders.filter(o => o.status === 'Cancelled').length,
  }

  // 按平台分组
  const platformCounts = allSalesOrders.reduce((acc, order) => {
    acc[order.platform] = (acc[order.platform] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // 按履约方式分组
  const fulfillmentCounts = {
    FBA: allSalesOrders.filter(o => o.fulfillmentMethod === 'FBA').length,
    FBM: allSalesOrders.filter(o => o.fulfillmentMethod === 'FBM').length,
    Dropship: allSalesOrders.filter(o => o.fulfillmentMethod === 'Dropship').length,
  }

  const handleOrderClick = (orderId: string) => {
    if (onSalesOrderSelect) {
      onSalesOrderSelect(orderId)
    }
  }

  const handleStatusCardClick = (status: StatusFilter) => {
    if (statusFilter === status) {
      setStatusFilter('all')
    } else {
      setStatusFilter(status)
    }
  }

  const handleSortChange = (newSortBy: SortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(newSortBy)
      setSortOrder('desc')
    }
  }

  const clearFilters = () => {
    setSearchQuery('')
    setStatusFilter('all')
    setPlatformFilter('all')
    setFulfillmentFilter('all')
  }

  const hasActiveFilters = statusFilter !== 'all' || platformFilter !== 'all' || fulfillmentFilter !== 'all' || searchQuery

  return (
    <Card className="shadow-xl border-2 border-green-100 w-96 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col">
      <CardContent className="p-4 flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-green-600" />
            <h3 className="text-sm font-bold text-gray-900">Sales Orders</h3>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/marketplace"
              className="text-xs text-green-600 hover:text-green-800 font-medium"
            >
              View All
            </Link>
            {onClose && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                title="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-3">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search order number, product..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="space-y-3 mb-4 flex-shrink-0">
          {/* Total Revenue */}
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-600">Total Revenue</span>
              <DollarSign className="w-4 h-4 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              ${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {totalOrders} orders • {totalQuantity.toLocaleString()} units
            </p>
          </div>

          {/* Status Breakdown - Clickable Cards */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleStatusCardClick('Pending')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'Pending' 
                  ? 'bg-yellow-100 border-2 border-yellow-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Pending</span>
                <Clock className="w-3 h-3 text-yellow-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{statusCounts.Pending}</p>
            </button>
            <button
              onClick={() => handleStatusCardClick('Processing')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'Processing' 
                  ? 'bg-blue-100 border-2 border-blue-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Processing</span>
                <CheckCircle2 className="w-3 h-3 text-blue-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{statusCounts.Processing}</p>
            </button>
            <button
              onClick={() => handleStatusCardClick('Shipped')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'Shipped' 
                  ? 'bg-purple-100 border-2 border-purple-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Shipped</span>
                <Truck className="w-3 h-3 text-purple-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{statusCounts.Shipped}</p>
            </button>
            <button
              onClick={() => handleStatusCardClick('Delivered')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'Delivered' 
                  ? 'bg-green-100 border-2 border-green-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Delivered</span>
                <CheckCircle2 className="w-3 h-3 text-green-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{statusCounts.Delivered}</p>
            </button>
          </div>
        </div>

        {/* Filter & Sort Controls */}
        {hasActiveFilters && (
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center space-x-2 flex-wrap gap-1">
              {statusFilter !== 'all' && (
                <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded flex items-center space-x-1">
                  <span>{statusFilter}</span>
                  <button onClick={() => setStatusFilter('all')} className="hover:text-green-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {platformFilter !== 'all' && (
                <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded flex items-center space-x-1">
                  <span>{platformFilter}</span>
                  <button onClick={() => setPlatformFilter('all')} className="hover:text-green-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {fulfillmentFilter !== 'all' && (
                <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded flex items-center space-x-1">
                  <span>{fulfillmentFilter}</span>
                  <button onClick={() => setFulfillmentFilter('all')} className="hover:text-green-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {searchQuery && (
                <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded flex items-center space-x-1">
                  <span>Search: {searchQuery}</span>
                  <button onClick={() => setSearchQuery('')} className="hover:text-green-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
            <button
              onClick={clearFilters}
              className="text-xs text-green-600 hover:text-green-800 font-medium"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Sort Controls */}
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="text-gray-600">Sort by:</span>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => handleSortChange('date')}
              className={`px-2 py-1 rounded ${
                sortBy === 'date' 
                  ? 'bg-green-100 text-green-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Date {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              onClick={() => handleSortChange('amount')}
              className={`px-2 py-1 rounded ${
                sortBy === 'amount' 
                  ? 'bg-green-100 text-green-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Amount {sortBy === 'amount' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              onClick={() => handleSortChange('status')}
              className={`px-2 py-1 rounded ${
                sortBy === 'status' 
                  ? 'bg-green-100 text-green-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Status {sortBy === 'status' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
          </div>
        </div>

        {/* Order List */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold text-gray-700">
              {hasActiveFilters ? 'Filtered Orders' : 'Recent Orders'}
            </h4>
            <span className="text-xs text-gray-500">
              Showing {displayedOrders.length} of {filteredAndSortedOrders.length}
            </span>
          </div>
          {displayedOrders.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <ShoppingCart className="w-8 h-8 mx-auto mb-2 text-gray-400" />
              <p className="text-xs">No orders found</p>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-green-600 hover:text-green-800 mt-2"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              {displayedOrders.map((order) => {
                const PlatformIcon = platformIcons[order.platform] || ShoppingCart
                return (
                  <div
                    key={order.id}
                    className="group p-2 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 cursor-pointer transition-all"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <div 
                        className="flex items-center space-x-2 flex-1"
                        onClick={() => handleOrderClick(order.id)}
                      >
                        <PlatformIcon className={`w-3.5 h-3.5 flex-shrink-0 ${
                          order.platform.includes('Amazon') ? 'text-orange-600' :
                          order.platform === 'Shopify' ? 'text-green-600' :
                          order.platform === 'eBay' ? 'text-blue-600' :
                          'text-gray-600'
                        }`} />
                        <span className="text-xs font-semibold text-gray-900 flex-1 line-clamp-1">
                          {order.orderNumber}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <StatusBadge status={order.status} />
                        <Link
                          to={`/marketplace/${order.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-green-200 rounded"
                          title="View Details"
                        >
                          <ExternalLink className="w-3 h-3 text-green-600" />
                        </Link>
                      </div>
                    </div>
                    <div 
                      className="text-xs text-gray-600 mt-1"
                      onClick={() => handleOrderClick(order.id)}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-gray-900">{order.productName}</span>
                        <span className="text-xs font-semibold text-gray-900">
                          ${order.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] text-gray-500">{order.platform}</span>
                          <span className="text-[10px] text-gray-500">Qty: {order.quantity}</span>
                        </div>
                        {order.destinationLocation && (
                          <div className="flex items-center space-x-1 text-gray-500">
                            <MapPin className="w-3 h-3" />
                            <span className="text-[10px]">{order.destinationLocation.city}</span>
                          </div>
                        )}
                      </div>
                      {order.customer && (
                        <div className="mt-1 text-[10px] text-gray-500">
                          Customer: {order.customer.name}
                        </div>
                      )}
                      {order.trackingNumber && (
                        <div className="mt-1 text-[10px] text-blue-600">
                          Tracking: {order.trackingNumber}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
          
          {/* Show More/Less Button */}
          {filteredAndSortedOrders.length > 5 && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <button
                onClick={() => setExpanded(!expanded)}
                className="w-full text-center text-xs text-green-600 hover:text-green-800 font-medium flex items-center justify-center space-x-1"
              >
                <span>{expanded ? 'Show Less' : `Show More (${filteredAndSortedOrders.length - 5} more)`}</span>
                {expanded ? (
                  <ChevronUp className="w-3 h-3" />
                ) : (
                  <ChevronDown className="w-3 h-3" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-3 pt-3 border-t border-gray-200 flex-shrink-0">
          <Link
            to="/marketplace"
            className="block w-full text-center px-3 py-2 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors"
          >
            View All Sales Orders
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

