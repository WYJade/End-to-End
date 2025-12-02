import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Truck, X, Search, ChevronDown, ChevronUp, ExternalLink, Clock, CheckCircle2, Package } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { mockLastMileDeliveries } from '@/data/mockOutbound'
import { getSalesOrdersByIds } from '@/data/mockDataExtended'
import type { LastMileDelivery, OutboundShipmentStatus } from '@/types/outbound'
import { formatDate } from '@/lib/utils'
import { ShoppingCart } from 'lucide-react'

interface LastMilePanelSummaryProps {
  onClose?: () => void
  onDeliverySelect?: (deliveryId: string) => void
}

type StatusFilter = 'all' | OutboundShipmentStatus
type SortBy = 'date' | 'progress' | 'status' | 'carrier'
type SortOrder = 'asc' | 'desc'

export function LastMilePanelSummary({ onClose, onDeliverySelect }: LastMilePanelSummaryProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [sortBy, setSortBy] = useState<SortBy>('date')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [expanded, setExpanded] = useState(false)

  const allDeliveries = mockLastMileDeliveries

  const filteredAndSortedDeliveries = useMemo(() => {
    let filtered = allDeliveries

    // 搜索过滤
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(delivery => {
        const matchesDelivery = 
          delivery.deliveryNumber.toLowerCase().includes(query) ||
          delivery.trackingNumber?.toLowerCase().includes(query) ||
          delivery.carrier.toLowerCase().includes(query) ||
          delivery.destination.name.toLowerCase().includes(query) ||
          delivery.destination.city.toLowerCase().includes(query)
        
        // 搜索关联的 Sales Orders
        if (delivery.salesOrderIds && delivery.salesOrderIds.length > 0) {
          const salesOrders = getSalesOrdersByIds(delivery.salesOrderIds)
          const matchesSalesOrder = salesOrders.some(order => 
            order.orderNumber.toLowerCase().includes(query)
          )
          return matchesDelivery || matchesSalesOrder
        }
        
        return matchesDelivery
      })
    }

    // 状态过滤
    if (statusFilter !== 'all') {
      filtered = filtered.filter(delivery => delivery.status === statusFilter)
    }

    // 排序
    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.estimatedDelivery || '').getTime() - new Date(b.estimatedDelivery || '').getTime()
          break
        case 'progress':
          comparison = (a.progress || 0) - (b.progress || 0)
          break
        case 'status':
          comparison = a.status.localeCompare(b.status)
          break
        case 'carrier':
          comparison = a.carrier.localeCompare(b.carrier)
          break
      }
      return sortOrder === 'asc' ? comparison : -comparison
    })

    return sorted
  }, [allDeliveries, searchQuery, statusFilter, sortBy, sortOrder])

  const displayedDeliveries = expanded ? filteredAndSortedDeliveries : filteredAndSortedDeliveries.slice(0, 5)

  // 计算汇总数据
  const totalDeliveries = filteredAndSortedDeliveries.length
  
  const statusCounts = {
    Pending: allDeliveries.filter(d => d.status === 'Pending').length,
    'In Transit': allDeliveries.filter(d => d.status === 'In Transit').length,
    'Out for Delivery': allDeliveries.filter(d => d.status === 'Out for Delivery').length,
    Delivered: allDeliveries.filter(d => d.status === 'Delivered').length,
    Exception: allDeliveries.filter(d => d.status === 'Exception').length,
  }

  const carrierCounts = allDeliveries.reduce((acc, delivery) => {
    acc[delivery.carrier] = (acc[delivery.carrier] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const handleDeliveryClick = (deliveryId: string) => {
    if (onDeliverySelect) {
      onDeliverySelect(deliveryId)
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
  }

  const hasActiveFilters = statusFilter !== 'all' || searchQuery

  return (
    <Card className="shadow-xl border-2 border-green-100 w-96 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col">
      <CardContent className="p-4 flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-green-600" />
            <h3 className="text-sm font-bold text-gray-900">Last Mile Deliveries</h3>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/warehouse"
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
              placeholder="Search delivery number, tracking..."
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
          {/* Total Count */}
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-600">Total Deliveries</span>
              <MapPin className="w-4 h-4 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{totalDeliveries}</p>
            <p className="text-xs text-gray-500 mt-1">
              US Domestic Last Mile
            </p>
          </div>

          {/* Status Breakdown */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleStatusCardClick('Out for Delivery')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'Out for Delivery' 
                  ? 'bg-yellow-100 border-2 border-yellow-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Out for Delivery</span>
                <Truck className="w-3 h-3 text-yellow-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{statusCounts['Out for Delivery']}</p>
            </button>
            <button
              onClick={() => handleStatusCardClick('In Transit')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'In Transit' 
                  ? 'bg-blue-100 border-2 border-blue-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">In Transit</span>
                <Truck className="w-3 h-3 text-blue-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{statusCounts['In Transit']}</p>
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
            <button
              onClick={() => handleStatusCardClick('Pending')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'Pending' 
                  ? 'bg-gray-100 border-2 border-gray-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Pending</span>
                <Clock className="w-3 h-3 text-gray-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{statusCounts.Pending}</p>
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
              onClick={() => handleSortChange('progress')}
              className={`px-2 py-1 rounded ${
                sortBy === 'progress' 
                  ? 'bg-green-100 text-green-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Progress {sortBy === 'progress' && (sortOrder === 'asc' ? '↑' : '↓')}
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

        {/* Delivery List */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold text-gray-700">
              {hasActiveFilters ? 'Filtered Deliveries' : 'Recent Deliveries'}
            </h4>
            <span className="text-xs text-gray-500">
              Showing {displayedDeliveries.length} of {filteredAndSortedDeliveries.length}
            </span>
          </div>
          {displayedDeliveries.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <MapPin className="w-8 h-8 mx-auto mb-2 text-gray-400" />
              <p className="text-xs">No deliveries found</p>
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
              {displayedDeliveries.map((delivery) => {
                const associatedSalesOrders = delivery.salesOrderIds 
                  ? getSalesOrdersByIds(delivery.salesOrderIds)
                  : []
                
                return (
                  <div
                    key={delivery.id}
                    className="group p-2 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 cursor-pointer transition-all"
                    onClick={() => handleDeliveryClick(delivery.id)}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex items-center space-x-2 flex-1">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-green-600" />
                        <span className="text-xs font-semibold text-gray-900 flex-1 line-clamp-1">
                          {delivery.deliveryNumber}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <StatusBadge status={delivery.status} />
                        <Link
                          to={`/warehouse/${delivery.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-green-200 rounded"
                          title="View Details"
                        >
                          <ExternalLink className="w-3 h-3 text-green-600" />
                        </Link>
                      </div>
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          <span className="text-xs text-gray-700">
                            {delivery.originHub.city} → {delivery.destination.city}
                          </span>
                        </div>
                        {delivery.progress !== undefined && (
                          <span className="text-xs font-medium text-green-600">{delivery.progress}%</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-gray-500">{delivery.carrier}</span>
                        {delivery.trackingNumber && (
                          <span className="text-[10px] text-gray-500 font-mono">{delivery.trackingNumber}</span>
                        )}
                      </div>
                      {delivery.currentLocation && (
                        <div className="mt-1 text-[10px] text-yellow-600 flex items-center space-x-1">
                          <Truck className="w-3 h-3" />
                          <span>Current: {delivery.currentLocation.city}, {delivery.currentLocation.state}</span>
                        </div>
                      )}
                      {delivery.driverName && (
                        <div className="mt-1 text-[10px] text-gray-500">
                          Driver: {delivery.driverName} • Vehicle: {delivery.vehicleNumber}
                        </div>
                      )}
                      {/* Sales Orders 关联信息 */}
                      {associatedSalesOrders.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-gray-200">
                          <div className="flex items-center space-x-1 mb-1">
                            <ShoppingCart className="w-3 h-3 text-green-600" />
                            <span className="text-[10px] font-medium text-gray-700">
                              {delivery.salesOrderCount || associatedSalesOrders.length} Sales Order{associatedSalesOrders.length > 1 ? 's' : ''}
                            </span>
                            {delivery.ltlftlShipmentId && (
                              <span className="text-[10px] text-gray-500 ml-2">
                                • LTL/FTL: {delivery.ltlftlShipmentId}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {associatedSalesOrders.slice(0, 3).map((order) => (
                              <Link
                                key={order.id}
                                to={`/sales-orders/${order.id}`}
                                onClick={(e) => e.stopPropagation()}
                                className="text-[10px] px-1.5 py-0.5 bg-green-50 text-green-700 rounded hover:bg-green-100 transition-colors"
                              >
                                {order.orderNumber}
                              </Link>
                            ))}
                            {associatedSalesOrders.length > 3 && (
                              <span className="text-[10px] text-gray-500 px-1.5 py-0.5">
                                +{associatedSalesOrders.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
          
          {/* Show More/Less Button */}
          {filteredAndSortedDeliveries.length > 5 && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <button
                onClick={() => setExpanded(!expanded)}
                className="w-full text-center text-xs text-green-600 hover:text-green-800 font-medium flex items-center justify-center space-x-1"
              >
                <span>{expanded ? 'Show Less' : `Show More (${filteredAndSortedDeliveries.length - 5} more)`}</span>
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
            to="/warehouse"
            className="block w-full text-center px-3 py-2 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors"
          >
            View All Last Mile Deliveries
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

