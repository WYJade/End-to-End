import React, { useState, useMemo } from 'react'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { LTLFTLMapView } from '@/components/LTLFTLMapView'
import { LTLFTLListView } from '@/components/LTLFTLListView'
import { LTLFTLReportView } from '@/components/LTLFTLReportView'
import { mockLTLFTLShipments } from '@/data/mockOutbound'
import type { LTLFTLShipment, OutboundShipmentStatus } from '@/types/outbound'

export function LTLFTLShipments() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list', 'report']
  
  const [selectedShipment, setSelectedShipment] = useState<LTLFTLShipment | null>(null)
  const [filterType, setFilterType] = useState<'all' | 'LTL' | 'FTL'>('all')
  const [filterStatus, setFilterStatus] = useState<'all' | OutboundShipmentStatus>('all')

  // 筛选运输单
  const filteredShipments = useMemo(() => {
    let result = [...mockLTLFTLShipments]
    
    if (filterType !== 'all') {
      result = result.filter(shipment => shipment.type === filterType)
    }
    
    if (filterStatus !== 'all') {
      result = result.filter(shipment => shipment.status === filterStatus)
    }
    
    return result
  }, [filterType, filterStatus])

  // 统计数据（用于 Map/List 视图）
  const stats = {
    total: mockLTLFTLShipments.length,
    ltl: mockLTLFTLShipments.filter(s => s.type === 'LTL').length,
    ftl: mockLTLFTLShipments.filter(s => s.type === 'FTL').length,
    inTransit: mockLTLFTLShipments.filter(s => s.status === 'In Transit').length,
    atHub: mockLTLFTLShipments.filter(s => s.status === 'At Hub').length,
    delivered: mockLTLFTLShipments.filter(s => s.status === 'Delivered').length,
  }

  // Report 统计数据
  const reportStats = useMemo(() => {
    const byStatus = mockLTLFTLShipments.reduce((acc, s) => {
      if (!acc[s.status]) acc[s.status] = 0
      acc[s.status]++
      return acc
    }, {} as Record<string, number>)

    const byType = mockLTLFTLShipments.reduce((acc, s) => {
      if (!acc[s.type]) acc[s.type] = 0
      acc[s.type]++
      return acc
    }, {} as Record<string, number>)

    return {
      total: mockLTLFTLShipments.length,
      byStatus,
      byType,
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
          <LTLFTLMapView
            shipments={filteredShipments}
            selectedShipment={selectedShipment}
            onShipmentSelect={setSelectedShipment}
            filterType={filterType}
            onFilterTypeChange={setFilterType}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            stats={stats}
          />
        )}
        
        {viewMode === 'list' && (
          <LTLFTLListView
            shipments={filteredShipments}
            selectedShipment={selectedShipment}
            onShipmentSelect={setSelectedShipment}
            filterType={filterType}
            onFilterTypeChange={setFilterType}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            stats={stats}
          />
        )}
        
        {viewMode === 'report' && (
          <LTLFTLReportView
            shipments={mockLTLFTLShipments}
            stats={reportStats}
          />
        )}
      </div>
    </div>
  )
}

export default LTLFTLShipments
