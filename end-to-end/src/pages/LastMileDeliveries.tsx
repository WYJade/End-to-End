import React, { useState, useMemo } from 'react'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { LastMileMapView } from '@/components/LastMileMapView'
import { LastMileListView } from '@/components/LastMileListView'
import { mockLastMileDeliveries } from '@/data/mockOutbound'
import type { LastMileDelivery, OutboundShipmentStatus } from '@/types/outbound'

export function LastMileDeliveries() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list']
  
  const [selectedDelivery, setSelectedDelivery] = useState<LastMileDelivery | null>(null)
  const [filterStatus, setFilterStatus] = useState<'all' | OutboundShipmentStatus>('all')
  const [filterCarrier, setFilterCarrier] = useState<'all' | string>('all')

  // 筛选配送单
  const filteredDeliveries = useMemo(() => {
    let result = [...mockLastMileDeliveries]
    
    if (filterStatus !== 'all') {
      result = result.filter(delivery => delivery.status === filterStatus)
    }
    
    if (filterCarrier !== 'all') {
      result = result.filter(delivery => delivery.carrier === filterCarrier)
    }
    
    return result
  }, [filterStatus, filterCarrier])

  // 获取所有唯一的承运商
  const carriers = useMemo(() => {
    const uniqueCarriers = new Set(mockLastMileDeliveries.map(d => d.carrier))
    return Array.from(uniqueCarriers).sort()
  }, [])

  // 统计数据
  const stats = {
    total: mockLastMileDeliveries.length,
    pending: mockLastMileDeliveries.filter(d => d.status === 'Pending').length,
    inTransit: mockLastMileDeliveries.filter(d => d.status === 'In Transit').length,
    outForDelivery: mockLastMileDeliveries.filter(d => d.status === 'Out for Delivery').length,
    delivered: mockLastMileDeliveries.filter(d => d.status === 'Delivered').length,
    // 按承运商统计
    carrierStats: carriers.reduce((acc, carrier) => {
      acc[carrier] = mockLastMileDeliveries.filter(d => d.carrier === carrier).length
      return acc
    }, {} as Record<string, number>)
  }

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
            selectedDelivery={selectedDelivery}
            onDeliverySelect={setSelectedDelivery}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            filterCarrier={filterCarrier}
            onFilterCarrierChange={setFilterCarrier}
            carriers={carriers}
            stats={stats}
          />
        )}
        
        {viewMode === 'list' && (
          <LastMileListView
            deliveries={filteredDeliveries}
            selectedDelivery={selectedDelivery}
            onDeliverySelect={setSelectedDelivery}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            filterCarrier={filterCarrier}
            onFilterCarrierChange={setFilterCarrier}
            carriers={carriers}
            stats={stats}
          />
        )}
      </div>
    </div>
  )
}

export default LastMileDeliveries
