import React, { useState, useMemo } from 'react'
import { mockSalesOrders } from '@/data/mockDataExtended'
import type { SalesOrder, SalesOrderStatus } from '@/types/scope1'
import { SalesOrderMapView } from '@/components/SalesOrderMapView'
import { SalesOrderListView } from '@/components/SalesOrderListView'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'

export type SalesOrderViewMode = ViewMode

export interface SalesOrderFilters {
  platform: 'all' | 'Amazon US' | 'Amazon EU' | 'Shopify' | 'eBay' | 'Walmart'
  status: 'all' | SalesOrderStatus
  dateRange?: {
    start: Date
    end: Date
  }
  searchQuery?: string
  itemSearch?: string // Item/SKU 搜索
}

interface SalesOrdersProps {
  embedded?: boolean // 是否嵌入模式（在 Dashboard 中显示）
  onClose?: () => void // 关闭回调（仅在嵌入模式时使用）
}

export function SalesOrders({ embedded = false, onClose }: SalesOrdersProps = { embedded: false }) {
  const [viewMode, setViewMode] = useState<SalesOrderViewMode>('map') // 默认 map 模式
  const availableViews: ViewMode[] = ['map', 'list'] // Sales Orders 支持 map 和 list
  const [filters, setFilters] = useState<SalesOrderFilters>({
    platform: 'all',
    status: 'all',
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedOrder, setSelectedOrder] = useState<SalesOrder | null>(null)

  // 获取所有唯一的平台列表
  const availablePlatforms = useMemo(() => {
    const platforms = new Set<string>()
    mockSalesOrders.forEach(order => {
      platforms.add(order.platform)
    })
    return Array.from(platforms).sort()
  }, [])

  // 获取所有唯一的 SKU/Item 列表
  const availableItems = useMemo(() => {
    const items = new Set<string>()
    mockSalesOrders.forEach(order => {
      items.add(order.sku)
    })
    return Array.from(items).sort()
  }, [])

  // 筛选后的订单列表
  const filteredOrders = useMemo(() => {
    let result = [...mockSalesOrders]

    // 平台筛选
    if (filters.platform !== 'all') {
      result = result.filter(order => order.platform === filters.platform)
    }

    // 状态筛选
    if (filters.status !== 'all') {
      result = result.filter(order => order.status === filters.status)
    }

    // 日期范围筛选
    if (filters.dateRange) {
      result = result.filter(order => {
        const orderDate = new Date(order.orderDate)
        return orderDate >= filters.dateRange!.start && orderDate <= filters.dateRange!.end
      })
    }

    // Item/SKU 搜索筛选
    if (filters.itemSearch && filters.itemSearch !== 'all') {
      result = result.filter(order => order.sku === filters.itemSearch)
    }

    // 搜索筛选
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(order => {
        return (
          order.orderNumber.toLowerCase().includes(query) ||
          order.productName.toLowerCase().includes(query) ||
          order.sku.toLowerCase().includes(query) ||
          (order.trackingNumber && order.trackingNumber.toLowerCase().includes(query)) ||
          (order.customer && order.customer.name.toLowerCase().includes(query)) ||
          (order.customer && order.customer.address.toLowerCase().includes(query))
        )
      })
    }

    return result
  }, [filters, searchQuery])

  return (
    <div className="h-full w-full flex">
      {/* Left Sidebar - View Switcher */}
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {viewMode === 'map' && (
          <SalesOrderMapView
            orders={filteredOrders}
            selectedOrder={selectedOrder}
            onOrderSelect={setSelectedOrder}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filters={filters}
            onFiltersChange={setFilters}
            availablePlatforms={availablePlatforms}
            availableItems={availableItems}
          />
        )}
        
        {viewMode === 'list' && (
          <SalesOrderListView
            orders={filteredOrders}
            selectedOrder={selectedOrder}
            onOrderSelect={setSelectedOrder}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filters={filters}
            onFiltersChange={setFilters}
            availablePlatforms={availablePlatforms}
          />
        )}
      </div>
    </div>
  )
}

export default SalesOrders

