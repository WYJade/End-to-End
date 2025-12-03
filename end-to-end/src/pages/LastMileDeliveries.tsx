import React, { useState, useMemo } from 'react'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { LastMileMapView } from '@/components/LastMileMapView'
import { LastMileListView } from '@/components/LastMileListView'
import { LastMileReportView } from '@/components/LastMileReportView'
import { mockLastMileDeliveries } from '@/data/mockOutbound'

export function LastMileDeliveries() {
  const [viewMode, setViewMode] = useState<ViewMode>('map') // 默认 GIS 视图
  const availableViews: ViewMode[] = ['map', 'list', 'report']
  
  const [filterCarrier, setFilterCarrier] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [selectedDeliveryId, setSelectedDeliveryId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')

  // 过滤后的配送单（承运商 + 状态 + 搜索）
  const filteredDeliveries = useMemo(() => {
    let result = mockLastMileDeliveries

    // 承运商过滤
    if (filterCarrier !== 'all') {
      result = result.filter(delivery => delivery.carrier === filterCarrier)
    }

    // 状态过滤
    if (filterStatus !== 'all') {
      result = result.filter(delivery => delivery.status === filterStatus)
    }

    // 搜索过滤
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(delivery => 
        delivery.deliveryNumber.toLowerCase().includes(query) ||
        delivery.trackingNumber.toLowerCase().includes(query) ||
        delivery.carrier.toLowerCase().includes(query) ||
        delivery.destination.name.toLowerCase().includes(query) ||
        delivery.destination.city.toLowerCase().includes(query)
      )
    }

    return result
  }, [filterCarrier, filterStatus, searchQuery])

  // 统计数据
  const stats = useMemo(() => {
    const byCarrier = mockLastMileDeliveries.reduce((acc, d) => {
      if (!acc[d.carrier]) acc[d.carrier] = 0
      acc[d.carrier]++
      return acc
    }, {} as Record<string, number>)

    const byStatus = mockLastMileDeliveries.reduce((acc, d) => {
      if (!acc[d.status]) acc[d.status] = 0
      acc[d.status]++
      return acc
    }, {} as Record<string, number>)

    return {
      total: mockLastMileDeliveries.length,
      byCarrier,
      byStatus,
    }
  }, [])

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
          <LastMileMapView
            deliveries={filteredDeliveries}
            selectedDeliveryId={selectedDeliveryId || undefined}
            onDeliverySelect={setSelectedDeliveryId}
            filterCarrier={filterCarrier}
            onFilterCarrierChange={setFilterCarrier}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            stats={stats}
          />
        )}
        
        {viewMode === 'list' && (
          <LastMileListView
            deliveries={filteredDeliveries}
            selectedDeliveryId={selectedDeliveryId || undefined}
            onDeliverySelect={setSelectedDeliveryId}
            filterCarrier={filterCarrier}
            onFilterCarrierChange={setFilterCarrier}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            stats={stats}
          />
        )}
        
        {viewMode === 'report' && (
          <LastMileReportView
            deliveries={mockLastMileDeliveries}
            stats={stats}
          />
        )}
      </div>
    </div>
  )
}

export default LastMileDeliveries
