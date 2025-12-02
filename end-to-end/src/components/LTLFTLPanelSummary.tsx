import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Truck, Package, X, MapPin, Search, ChevronDown, ChevronUp, ExternalLink, Clock, CheckCircle2, AlertCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { mockLTLFTLShipments } from '@/data/mockOutbound'
import { getSalesOrdersByIds } from '@/data/mockDataExtended'
import type { LTLFTLShipment, OutboundShipmentType, OutboundShipmentStatus } from '@/types/outbound'
import { formatDate } from '@/lib/utils'
import { ShoppingCart } from 'lucide-react'

interface LTLFTLPanelSummaryProps {
  onClose?: () => void
  onShipmentSelect?: (shipmentId: string) => void
}

type TypeFilter = 'all' | 'LTL' | 'FTL'
type StatusFilter = 'all' | OutboundShipmentStatus
type SortBy = 'date' | 'progress' | 'type' | 'status'
type SortOrder = 'asc' | 'desc'

export function LTLFTLPanelSummary({ onClose, onShipmentSelect }: LTLFTLPanelSummaryProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [sortBy, setSortBy] = useState<SortBy>('date')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [expanded, setExpanded] = useState(false)

  const allShipments = mockLTLFTLShipments

  const filteredAndSortedShipments = useMemo(() => {
    let filtered = allShipments

    // 搜索过滤
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(shipment => {
        const matchesShipment = 
          shipment.shipmentNumber.toLowerCase().includes(query) ||
          shipment.proNumber?.toLowerCase().includes(query) ||
          shipment.carrier.toLowerCase().includes(query) ||
          shipment.originWarehouse.name.toLowerCase().includes(query) ||
          shipment.destinationHub?.name.toLowerCase().includes(query)
        
        // 搜索关联的 Sales Orders
        if (shipment.salesOrderIds && shipment.salesOrderIds.length > 0) {
          const salesOrders = getSalesOrdersByIds(shipment.salesOrderIds)
          const matchesSalesOrder = salesOrders.some(order => 
            order.orderNumber.toLowerCase().includes(query)
          )
          return matchesShipment || matchesSalesOrder
        }
        
        return matchesShipment
      })
    }

    // 类型过滤
    if (typeFilter !== 'all') {
      filtered = filtered.filter(shipment => shipment.type === typeFilter)
    }

    // 状态过滤
    if (statusFilter !== 'all') {
      filtered = filtered.filter(shipment => shipment.status === statusFilter)
    }

    // 排序
    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.estimatedArrival || '').getTime() - new Date(b.estimatedArrival || '').getTime()
          break
        case 'progress':
          comparison = (a.progress || 0) - (b.progress || 0)
          break
        case 'type':
          comparison = a.type.localeCompare(b.type)
          break
        case 'status':
          comparison = a.status.localeCompare(b.status)
          break
      }
      return sortOrder === 'asc' ? comparison : -comparison
    })

    return sorted
  }, [allShipments, searchQuery, typeFilter, statusFilter, sortBy, sortOrder])

  const displayedShipments = expanded ? filteredAndSortedShipments : filteredAndSortedShipments.slice(0, 5)

  // 计算汇总数据
  const totalShipments = filteredAndSortedShipments.length
  const ltlCount = allShipments.filter(s => s.type === 'LTL').length
  const ftlCount = allShipments.filter(s => s.type === 'FTL').length
  
  const statusCounts = {
    Pending: allShipments.filter(s => s.status === 'Pending').length,
    'In Transit': allShipments.filter(s => s.status === 'In Transit').length,
    'At Hub': allShipments.filter(s => s.status === 'At Hub').length,
    'Out for Delivery': allShipments.filter(s => s.status === 'Out for Delivery').length,
    Delivered: allShipments.filter(s => s.status === 'Delivered').length,
    Exception: allShipments.filter(s => s.status === 'Exception').length,
  }

  const handleShipmentClick = (shipmentId: string) => {
    if (onShipmentSelect) {
      onShipmentSelect(shipmentId)
    }
  }

  const handleTypeCardClick = (type: TypeFilter) => {
    if (typeFilter === type) {
      setTypeFilter('all')
    } else {
      setTypeFilter(type)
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
    setTypeFilter('all')
    setStatusFilter('all')
  }

  const hasActiveFilters = typeFilter !== 'all' || statusFilter !== 'all' || searchQuery

  return (
    <Card className="shadow-xl border-2 border-blue-100 w-96 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col">
      <CardContent className="p-4 flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-blue-600" />
            <h3 className="text-sm font-bold text-gray-900">LTL/FTL Shipments</h3>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/warehouse"
              className="text-xs text-blue-600 hover:text-blue-800 font-medium"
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
              placeholder="Search shipment number, PRO..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-600">Total Shipments</span>
              <Truck className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{totalShipments}</p>
            <p className="text-xs text-gray-500 mt-1">
              {ltlCount} LTL • {ftlCount} FTL
            </p>
          </div>

          {/* Type Breakdown */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleTypeCardClick('LTL')}
              className={`p-2 rounded transition-all ${
                typeFilter === 'LTL' 
                  ? 'bg-blue-100 border-2 border-blue-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">LTL</span>
                <Truck className="w-3 h-3 text-blue-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{ltlCount}</p>
            </button>
            <button
              onClick={() => handleTypeCardClick('FTL')}
              className={`p-2 rounded transition-all ${
                typeFilter === 'FTL' 
                  ? 'bg-blue-100 border-2 border-blue-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">FTL</span>
                <Truck className="w-3 h-3 text-blue-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{ftlCount}</p>
            </button>
          </div>

          {/* Status Breakdown */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setStatusFilter(statusFilter === 'In Transit' ? 'all' : 'In Transit')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'In Transit' 
                  ? 'bg-orange-100 border-2 border-orange-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">In Transit</span>
                <Truck className="w-3 h-3 text-orange-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{statusCounts['In Transit']}</p>
            </button>
            <button
              onClick={() => setStatusFilter(statusFilter === 'At Hub' ? 'all' : 'At Hub')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'At Hub' 
                  ? 'bg-purple-100 border-2 border-purple-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">At Hub</span>
                <Package className="w-3 h-3 text-purple-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{statusCounts['At Hub']}</p>
            </button>
            <button
              onClick={() => setStatusFilter(statusFilter === 'Delivered' ? 'all' : 'Delivered')}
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
              {typeFilter !== 'all' && (
                <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded flex items-center space-x-1">
                  <span>{typeFilter}</span>
                  <button onClick={() => setTypeFilter('all')} className="hover:text-blue-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {statusFilter !== 'all' && (
                <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded flex items-center space-x-1">
                  <span>{statusFilter}</span>
                  <button onClick={() => setStatusFilter('all')} className="hover:text-blue-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {searchQuery && (
                <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded flex items-center space-x-1">
                  <span>Search: {searchQuery}</span>
                  <button onClick={() => setSearchQuery('')} className="hover:text-blue-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
            <button
              onClick={clearFilters}
              className="text-xs text-blue-600 hover:text-blue-800 font-medium"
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
                  ? 'bg-blue-100 text-blue-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Date {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              onClick={() => handleSortChange('progress')}
              className={`px-2 py-1 rounded ${
                sortBy === 'progress' 
                  ? 'bg-blue-100 text-blue-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Progress {sortBy === 'progress' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              onClick={() => handleSortChange('type')}
              className={`px-2 py-1 rounded ${
                sortBy === 'type' 
                  ? 'bg-blue-100 text-blue-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Type {sortBy === 'type' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
          </div>
        </div>

        {/* Shipment List */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold text-gray-700">
              {hasActiveFilters ? 'Filtered Shipments' : 'Recent Shipments'}
            </h4>
            <span className="text-xs text-gray-500">
              Showing {displayedShipments.length} of {filteredAndSortedShipments.length}
            </span>
          </div>
          {displayedShipments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Truck className="w-8 h-8 mx-auto mb-2 text-gray-400" />
              <p className="text-xs">No shipments found</p>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-blue-600 hover:text-blue-800 mt-2"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              {displayedShipments.map((shipment) => {
                const associatedSalesOrders = shipment.salesOrderIds 
                  ? getSalesOrdersByIds(shipment.salesOrderIds)
                  : []
                
                return (
                  <div
                    key={shipment.id}
                    className="group p-2 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-all"
                    onClick={() => handleShipmentClick(shipment.id)}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex items-center space-x-2 flex-1">
                        <Truck className={`w-3.5 h-3.5 flex-shrink-0 ${
                          shipment.type === 'LTL' ? 'text-blue-600' : 'text-blue-800'
                        }`} />
                        <span className="text-xs font-semibold text-gray-900 flex-1 line-clamp-1">
                          {shipment.shipmentNumber}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${
                          shipment.type === 'LTL' 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-blue-200 text-blue-800'
                        }`}>
                          {shipment.type}
                        </span>
                        <StatusBadge status={shipment.status} />
                        <Link
                          to={`/warehouse/${shipment.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-200 rounded"
                          title="View Details"
                        >
                          <ExternalLink className="w-3 h-3 text-blue-600" />
                        </Link>
                      </div>
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          <span className="text-xs text-gray-700">
                            {shipment.originWarehouse.city} → {shipment.destinationHub?.city || 'TBD'}
                          </span>
                        </div>
                        {shipment.progress !== undefined && (
                          <span className="text-xs font-medium text-blue-600">{shipment.progress}%</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-gray-500">{shipment.carrier}</span>
                        {shipment.proNumber && (
                          <span className="text-[10px] text-gray-500 font-mono">PRO: {shipment.proNumber}</span>
                        )}
                      </div>
                      {shipment.currentLocation && (
                        <div className="mt-1 text-[10px] text-orange-600 flex items-center space-x-1">
                          <Truck className="w-3 h-3" />
                          <span>Current: {shipment.currentLocation.city}, {shipment.currentLocation.state}</span>
                        </div>
                      )}
                      {/* Sales Orders 关联信息 */}
                      {associatedSalesOrders.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-gray-200">
                          <div className="flex items-center space-x-1 mb-1">
                            <ShoppingCart className="w-3 h-3 text-blue-600" />
                            <span className="text-[10px] font-medium text-gray-700">
                              {shipment.salesOrderCount || associatedSalesOrders.length} Sales Order{associatedSalesOrders.length > 1 ? 's' : ''}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {associatedSalesOrders.slice(0, 3).map((order) => (
                              <Link
                                key={order.id}
                                to={`/sales-orders/${order.id}`}
                                onClick={(e) => e.stopPropagation()}
                                className="text-[10px] px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded hover:bg-blue-100 transition-colors"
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
          {filteredAndSortedShipments.length > 5 && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <button
                onClick={() => setExpanded(!expanded)}
                className="w-full text-center text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center justify-center space-x-1"
              >
                <span>{expanded ? 'Show Less' : `Show More (${filteredAndSortedShipments.length - 5} more)`}</span>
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
            className="block w-full text-center px-3 py-2 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            View All LTL/FTL Shipments
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

