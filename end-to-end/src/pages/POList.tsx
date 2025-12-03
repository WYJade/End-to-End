import React, { useState, useMemo } from 'react'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { POMapView } from '@/components/POMapView'
import { POListView } from '@/components/POListView'
import { POReportView } from '@/components/POReportView'
import { mockPOs } from '@/data/mockData'

export function POList() {
  const [viewMode, setViewMode] = useState<ViewMode>('map') // 默认 GIS 视图
  const availableViews: ViewMode[] = ['map', 'list', 'report']
  
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [selectedPOId, setSelectedPOId] = useState<string | null>(null)

  // 过滤后的 POs
  const filteredPOs = useMemo(() => {
    if (filterStatus === 'all') return mockPOs
    return mockPOs.filter(po => po.status === filterStatus)
  }, [filterStatus])

  // 统计数据
  const stats = useMemo(() => {
    const byStatus = mockPOs.reduce((acc, po) => {
      if (!acc[po.status]) acc[po.status] = 0
      acc[po.status]++
      return acc
    }, {} as Record<string, number>)

    const totalValue = mockPOs.reduce((sum, po) => sum + po.totalValue, 0)
    const totalQuantity = mockPOs.reduce((sum, po) => sum + po.quantity, 0)

    return {
      totalPOs: mockPOs.length,
      totalValue,
      totalQuantity,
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
          <POMapView
            pos={filteredPOs}
            selectedPOId={selectedPOId || undefined}
            onPOSelect={setSelectedPOId}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            stats={stats}
          />
        )}
        
        {viewMode === 'list' && (
          <POListView
            pos={filteredPOs}
            selectedPOId={selectedPOId || undefined}
            onPOSelect={setSelectedPOId}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            stats={stats}
          />
        )}
        
        {viewMode === 'report' && (
          <POReportView
            pos={mockPOs}
            stats={stats}
          />
        )}
      </div>
    </div>
  )
}
