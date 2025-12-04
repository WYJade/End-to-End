import React, { useState, useMemo } from 'react'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { ShipmentExceptionMapView } from '@/components/ShipmentExceptionMapView'
import { ShipmentExceptionListView } from '@/components/ShipmentExceptionListView'
import { mockShipmentExceptions } from '@/data/mockExceptions'

export function ShipmentException() {
  const [viewMode, setViewMode] = useState<ViewMode>('map') // 默认 GIS 视图
  const availableViews: ViewMode[] = ['map', 'list']
  
  const [filterSeverity, setFilterSeverity] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [selectedExceptionId, setSelectedExceptionId] = useState<string | null>(null)

  // 过滤后的异常（严重程度 + 状态）
  const filteredExceptions = useMemo(() => {
    let result = mockShipmentExceptions

    // 严重程度过滤
    if (filterSeverity !== 'all') {
      result = result.filter(ex => ex.severity === filterSeverity)
    }

    // 状态过滤
    if (filterStatus !== 'all') {
      result = result.filter(ex => ex.status === filterStatus)
    }

    return result
  }, [filterSeverity, filterStatus])

  // 统计数据
  const stats = useMemo(() => {
    const bySeverity = mockShipmentExceptions.reduce((acc, ex) => {
      if (!acc[ex.severity]) acc[ex.severity] = 0
      acc[ex.severity]++
      return acc
    }, {} as Record<string, number>)

    const byStatus = mockShipmentExceptions.reduce((acc, ex) => {
      if (!acc[ex.status]) acc[ex.status] = 0
      acc[ex.status]++
      return acc
    }, {} as Record<string, number>)

    return {
      total: mockShipmentExceptions.length,
      bySeverity,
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
          <ShipmentExceptionMapView
            exceptions={filteredExceptions}
            selectedExceptionId={selectedExceptionId || undefined}
            onExceptionSelect={setSelectedExceptionId}
            filterSeverity={filterSeverity}
            onFilterSeverityChange={setFilterSeverity}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            stats={stats}
          />
        )}
        
        {viewMode === 'list' && (
          <ShipmentExceptionListView
            exceptions={filteredExceptions}
            selectedExceptionId={selectedExceptionId || undefined}
            onExceptionSelect={setSelectedExceptionId}
            filterSeverity={filterSeverity}
            onFilterSeverityChange={setFilterSeverity}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            stats={stats}
          />
        )}
      </div>
    </div>
  )
}

export default ShipmentException


