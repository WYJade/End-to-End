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
  const [searchQuery, setSearchQuery] = useState<string>('')

  // 过滤后的 POs（状态 + 搜索）
  const filteredPOs = useMemo(() => {
    let result = mockPOs

    // 状态过滤
    if (filterStatus !== 'all') {
      result = result.filter(po => po.status === filterStatus)
    }

    // 搜索过滤
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(po => 
        po.poNumber.toLowerCase().includes(query) ||
        po.supplier.toLowerCase().includes(query)
      )
    }

    return result
  }, [filterStatus, searchQuery])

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
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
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
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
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
