import React, { useState, useMemo } from 'react'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { LTLFTLMapView } from '@/components/LTLFTLMapView'
import { LTLFTLListView } from '@/components/LTLFTLListView'
import { LTLFTLReportView } from '@/components/LTLFTLReportView'
import { mockLTLFTLShipments } from '@/data/mockOutbound'

export function LTLFTLShipments() {
  const [viewMode, setViewMode] = useState<ViewMode>('map') // 默认 GIS 视图
  const availableViews: ViewMode[] = ['map', 'list', 'report']
  
  const [filterType, setFilterType] = useState<'all' | 'LTL' | 'FTL'>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [selectedShipmentId, setSelectedShipmentId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')

  // 过滤后的运输单（类型 + 状态 + 搜索）
  const filteredShipments = useMemo(() => {
    let result = mockLTLFTLShipments

    // 类型过滤
    if (filterType !== 'all') {
      result = result.filter(shipment => shipment.type === filterType)
    }

    // 状态过滤
    if (filterStatus !== 'all') {
      result = result.filter(shipment => shipment.status === filterStatus)
    }

    // 搜索过滤
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(shipment => 
        shipment.shipmentNumber.toLowerCase().includes(query) ||
        shipment.proNumber?.toLowerCase().includes(query) ||
        shipment.carrier.toLowerCase().includes(query) ||
        shipment.originWarehouse.name.toLowerCase().includes(query) ||
        shipment.destinationHub?.name.toLowerCase().includes(query)
      )
    }

    return result
  }, [filterType, filterStatus, searchQuery])

  // 统计数据（Map/List 视图使用）
  const stats = useMemo(() => {
    const byType = mockLTLFTLShipments.reduce((acc, s) => {
      if (!acc[s.type]) acc[s.type] = 0
      acc[s.type]++
      return acc
    }, {} as Record<string, number>)

    const byStatus = mockLTLFTLShipments.reduce((acc, s) => {
      if (!acc[s.status]) acc[s.status] = 0
      acc[s.status]++
      return acc
    }, {} as Record<string, number>)

    return {
      total: mockLTLFTLShipments.length,
      byType,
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
          <LTLFTLMapView
            shipments={filteredShipments}
            selectedShipmentId={selectedShipmentId || undefined}
            onShipmentSelect={setSelectedShipmentId}
            filterType={filterType}
            onFilterTypeChange={setFilterType}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            stats={stats}
          />
        )}
        
        {viewMode === 'list' && (
          <LTLFTLListView
            shipments={filteredShipments}
            selectedShipmentId={selectedShipmentId || undefined}
            onShipmentSelect={setSelectedShipmentId}
            filterType={filterType}
            onFilterTypeChange={setFilterType}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            stats={stats}
          />
        )}
        
        {viewMode === 'report' && (
          <LTLFTLReportView
            shipments={mockLTLFTLShipments}
            stats={stats}
          />
        )}
      </div>
    </div>
  )
}

export default LTLFTLShipments
