import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { FileCheck, Package, DollarSign, TrendingUp, AlertTriangle, X, MapPin, Ship, CheckCircle2, Clock, Search, Filter, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { mockPOs } from '@/data/mockData'
import { getAllPOsExtended } from '@/data/mockPOExtended'
import type { PO } from '@/types'

interface POPanelSummaryProps {
  onClose?: () => void
  onPOSelect?: (poId: string) => void
}

type StatusFilter = 'all' | 'active' | 'pending' | 'withShipments' | 'exceptions' | 'Draft' | 'Confirmed' | 'Ready' | 'Shipped' | 'In Transit' | 'Arrived' | 'Delivered' | 'Completed'
type SortBy = 'date' | 'value' | 'quantity' | 'status'
type SortOrder = 'asc' | 'desc'

export function POPanelSummary({ onClose, onPOSelect }: POPanelSummaryProps) {
  // 状态管理
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [sortBy, setSortBy] = useState<SortBy>('date')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [expanded, setExpanded] = useState(false)

  // 使用扩展数据，如果没有则使用基础数据
  const allPOsExtended = getAllPOsExtended()
  const allPOs = allPOsExtended.length > 0 ? allPOsExtended : mockPOs

  // 过滤和排序PO列表
  const filteredAndSortedPOs = useMemo(() => {
    let filtered = allPOs

    // 搜索过滤
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(po => 
        po.poNumber.toLowerCase().includes(query) ||
        po.supplier.toLowerCase().includes(query)
      )
    }

    // 状态过滤
    if (statusFilter !== 'all') {
      switch (statusFilter) {
        case 'active':
          filtered = filtered.filter(po => 
            po.status === 'In Transit' || po.status === 'Shipped' || po.status === 'Ready'
          )
          break
        case 'pending':
          filtered = filtered.filter(po => 
            po.status === 'Draft' || po.status === 'Confirmed'
          )
          break
        case 'withShipments':
          filtered = filtered.filter(po => 
            po.shipmentId || (po.shipmentIds && po.shipmentIds.length > 0)
          )
          break
        case 'exceptions':
          filtered = filtered.filter(po => 
            po.exceptionIds && po.exceptionIds.length > 0
          )
          break
        default:
          filtered = filtered.filter(po => po.status === statusFilter)
      }
    }

    // 排序
    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          break
        case 'value':
          comparison = a.totalValue - b.totalValue
          break
        case 'quantity':
          comparison = a.quantity - b.quantity
          break
        case 'status':
          comparison = a.status.localeCompare(b.status)
          break
      }
      return sortOrder === 'asc' ? comparison : -comparison
    })

    return sorted
  }, [allPOs, searchQuery, statusFilter, sortBy, sortOrder])

  // 显示的PO列表（考虑展开/收起）
  const displayedPOs = expanded ? filteredAndSortedPOs : filteredAndSortedPOs.slice(0, 3)

  // 计算汇总数据（基于过滤后的数据）
  const totalPOs = filteredAndSortedPOs.length
  const totalValue = filteredAndSortedPOs.reduce((sum, po) => sum + po.totalValue, 0)
  const totalQuantity = filteredAndSortedPOs.reduce((sum, po) => sum + po.quantity, 0)
  
  // 按状态分组（基于所有数据）
  const statusCounts = {
    Draft: allPOs.filter(po => po.status === 'Draft').length,
    Confirmed: allPOs.filter(po => po.status === 'Confirmed').length,
    Ready: allPOs.filter(po => po.status === 'Ready').length,
    Shipped: allPOs.filter(po => po.status === 'Shipped').length,
    'In Transit': allPOs.filter(po => po.status === 'In Transit').length,
    Arrived: allPOs.filter(po => po.status === 'Arrived').length,
    Delivered: allPOs.filter(po => po.status === 'Delivered').length,
    Completed: allPOs.filter(po => po.status === 'Completed').length,
  }

  // 有异常的PO数量
  const poWithExceptions = allPOs.filter(po => po.exceptionIds && po.exceptionIds.length > 0).length

  // 有Shipment关联的PO数量
  const poWithShipments = allPOs.filter(po => po.shipmentId || (po.shipmentIds && po.shipmentIds.length > 0)).length

  const handlePOClick = (poId: string) => {
    if (onPOSelect) {
      onPOSelect(poId)
    }
  }

  const handleStatusCardClick = (filter: StatusFilter) => {
    if (statusFilter === filter) {
      setStatusFilter('all') // 如果已选中，则取消筛选
    } else {
      setStatusFilter(filter)
    }
  }

  const handleSortChange = (newSortBy: SortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc') // 切换排序方向
    } else {
      setSortBy(newSortBy)
      setSortOrder('desc') // 默认降序
    }
  }

  const clearFilters = () => {
    setSearchQuery('')
    setStatusFilter('all')
  }

  return (
    <Card className="shadow-xl border-2 border-blue-100 w-96 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col">
      <CardContent className="p-4 flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-blue-600" />
            <h3 className="text-sm font-bold text-gray-900">Purchase Orders</h3>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/pos"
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
              placeholder="Search PO Number or Supplier..."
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
          {/* Total Value */}
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-600">Total Value</span>
              <DollarSign className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              ${(totalValue / 1000).toFixed(0)}K
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {totalPOs} orders • {totalQuantity.toLocaleString()} units
            </p>
          </div>

          {/* Status Breakdown - Clickable Cards */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleStatusCardClick('active')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'active' 
                  ? 'bg-blue-100 border-2 border-blue-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Active</span>
                <CheckCircle2 className="w-3 h-3 text-green-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">
                {statusCounts['In Transit'] + statusCounts.Shipped + statusCounts.Ready}
              </p>
            </button>
            <button
              onClick={() => handleStatusCardClick('pending')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'pending' 
                  ? 'bg-blue-100 border-2 border-blue-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Pending</span>
                <Clock className="w-3 h-3 text-yellow-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">
                {statusCounts.Draft + statusCounts.Confirmed}
              </p>
            </button>
            <button
              onClick={() => handleStatusCardClick('withShipments')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'withShipments' 
                  ? 'bg-blue-100 border-2 border-blue-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">With Shipments</span>
                <Ship className="w-3 h-3 text-purple-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{poWithShipments}</p>
            </button>
            <button
              onClick={() => handleStatusCardClick('exceptions')}
              className={`p-2 rounded transition-all ${
                statusFilter === 'exceptions' 
                  ? 'bg-blue-100 border-2 border-blue-500 shadow-md' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Exceptions</span>
                <AlertTriangle className="w-3 h-3 text-red-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{poWithExceptions}</p>
            </button>
          </div>
        </div>

        {/* Filter & Sort Controls */}
        {(statusFilter !== 'all' || searchQuery) && (
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center space-x-2 flex-wrap gap-1">
              {statusFilter !== 'all' && (
                <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded flex items-center space-x-1">
                  <span>Filter: {statusFilter}</span>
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
            {(statusFilter !== 'all' || searchQuery) && (
              <button
                onClick={clearFilters}
                className="text-xs text-blue-600 hover:text-blue-800 font-medium"
              >
                Clear All
              </button>
            )}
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
              onClick={() => handleSortChange('value')}
              className={`px-2 py-1 rounded ${
                sortBy === 'value' 
                  ? 'bg-blue-100 text-blue-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Value {sortBy === 'value' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              onClick={() => handleSortChange('quantity')}
              className={`px-2 py-1 rounded ${
                sortBy === 'quantity' 
                  ? 'bg-blue-100 text-blue-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Qty {sortBy === 'quantity' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
          </div>
        </div>

        {/* PO List */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold text-gray-700">
              {searchQuery || statusFilter !== 'all' ? 'Filtered Orders' : 'Recent Orders'}
            </h4>
            <span className="text-xs text-gray-500">
              Showing {displayedPOs.length} of {filteredAndSortedPOs.length}
            </span>
          </div>
          {displayedPOs.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Package className="w-8 h-8 mx-auto mb-2 text-gray-400" />
              <p className="text-xs">No orders found</p>
              {(searchQuery || statusFilter !== 'all') && (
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
              {displayedPOs.map((po) => (
                <div
                  key={po.id}
                  className="group p-2 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-all"
                >
                  <div className="flex items-start justify-between mb-1">
                    <div 
                      className="flex items-center space-x-2 flex-1"
                      onClick={() => handlePOClick(po.id)}
                    >
                      <Package className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                      <span className="text-xs font-semibold text-gray-900">{po.poNumber}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <StatusBadge status={po.status} />
                      <Link
                        to={`/pos/${po.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-200 rounded"
                        title="View Details"
                      >
                        <ExternalLink className="w-3 h-3 text-blue-600" />
                      </Link>
                    </div>
                  </div>
                  <div 
                    className="text-xs text-gray-600 mt-1"
                    onClick={() => handlePOClick(po.id)}
                  >
                    <div className="flex items-center justify-between">
                      <span>{po.supplier}</span>
                      <span className="font-medium text-gray-900">${po.totalValue.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span>{po.quantity.toLocaleString()} units</span>
                      {po.supplierLocation && (
                        <div className="flex items-center space-x-1 text-gray-500">
                          <MapPin className="w-3 h-3" />
                          <span>{po.supplierLocation.city}</span>
                        </div>
                      )}
                    </div>
                    {po.exceptionIds && po.exceptionIds.length > 0 && (
                      <div className="flex items-center space-x-1 text-red-600 mt-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span className="text-xs">{po.exceptionIds.length} exception{po.exceptionIds.length > 1 ? 's' : ''}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* Show More/Less Button */}
          {filteredAndSortedPOs.length > 3 && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <button
                onClick={() => setExpanded(!expanded)}
                className="w-full text-center text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center justify-center space-x-1"
              >
                <span>{expanded ? 'Show Less' : `Show More (${filteredAndSortedPOs.length - 3} more)`}</span>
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
            to="/pos"
            className="block w-full text-center px-3 py-2 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            View All Purchase Orders
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

