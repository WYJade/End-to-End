import React, { useState, useMemo } from 'react'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { CargoReadyDateExceptionMapView } from './CargoReadyDateExceptionMapView'
import { CargoReadyDateExceptionListView } from './CargoReadyDateExceptionListView'
import { CargoReadyDateExceptionReportView } from './CargoReadyDateExceptionReportView'
import { mockCargoReadyDateExceptions } from '@/data/mockCargoReadyDateException'
import type { CargoReadyDateException } from '@/types/cargoReadyDateException'

export function CargoReadyDateExceptionView() {
  const [viewMode, setViewMode] = useState<ViewMode>('map') // 默认 GIS 视图
  const availableViews: ViewMode[] = ['map', 'list', 'report'] // 支持 map, list, report
  
  const [selectedExceptionId, setSelectedExceptionId] = useState<string | null>(null)
  const [filterSeverity, setFilterSeverity] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')

  // 过滤异常
  const filteredExceptions = useMemo(() => {
    let result = [...mockCargoReadyDateExceptions]
    
    if (filterSeverity !== 'all') {
      result = result.filter(exception => exception.severity === filterSeverity)
    }
    
    if (filterStatus !== 'all') {
      result = result.filter(exception => exception.status === filterStatus)
    }
    
    return result
  }, [filterSeverity, filterStatus])

  // 统计数据
  const stats = useMemo(() => {
    const bySeverity = mockCargoReadyDateExceptions.reduce((acc, exception) => {
      acc[exception.severity] = (acc[exception.severity] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const byStatus = mockCargoReadyDateExceptions.reduce((acc, exception) => {
      acc[exception.status] = (acc[exception.status] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return {
      total: mockCargoReadyDateExceptions.length,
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
          <CargoReadyDateExceptionMapView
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
          <CargoReadyDateExceptionListView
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

        {viewMode === 'report' && (
          <CargoReadyDateExceptionReportView
            exceptions={filteredExceptions}
          />
        )}
      </div>
    </div>
  )
}

