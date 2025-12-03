import React, { useState, useMemo } from 'react'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { ExceptionMapView } from '@/components/ExceptionMapView'
import { ExceptionListView } from '@/components/ExceptionListView'
import { mockExceptions } from '@/data/mockDataExtended'
import type { ExceptionRecord, ExceptionSeverity, ExceptionStatus } from '@/types/scope1'

export function ExceptionDashboard() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list']
  
  const [selectedExceptionId, setSelectedExceptionId] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState<'all' | ExceptionStatus>('all')
  const [filterSeverity, setFilterSeverity] = useState<'all' | ExceptionSeverity>('all')

  // 筛选异常
  const filteredExceptions = useMemo(() => {
    let result = [...mockExceptions]
    
    if (filterStatus !== 'all') {
      result = result.filter(exception => exception.status === filterStatus)
    }
    
    if (filterSeverity !== 'all') {
      result = result.filter(exception => exception.severity === filterSeverity)
    }
    
    return result
  }, [filterStatus, filterSeverity])

  // 统计数据
  const stats = useMemo(() => {
    const statusStats: Record<ExceptionStatus, number> = {
      'Open': 0,
      'In_Progress': 0,
      'Resolved': 0,
      'Closed': 0
    }
    
    const severityStats: Record<ExceptionSeverity, number> = {
      'Critical': 0,
      'High': 0,
      'Medium': 0,
      'Low': 0
    }
    
    mockExceptions.forEach(exception => {
      statusStats[exception.status] = (statusStats[exception.status] || 0) + 1
      severityStats[exception.severity] = (severityStats[exception.severity] || 0) + 1
    })
    
    return {
      total: mockExceptions.length,
      open: statusStats.Open,
      inProgress: statusStats.In_Progress,
      critical: severityStats.Critical,
      high: severityStats.High,
      statusStats,
      severityStats,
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
          <ExceptionMapView
            exceptions={filteredExceptions}
            selectedExceptionId={selectedExceptionId || undefined}
            onSelectException={setSelectedExceptionId}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            filterSeverity={filterSeverity}
            onFilterSeverityChange={setFilterSeverity}
            stats={stats}
          />
        )}
        
        {viewMode === 'list' && (
          <ExceptionListView
            exceptions={filteredExceptions}
            selectedExceptionId={selectedExceptionId || undefined}
            onSelectException={setSelectedExceptionId}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            filterSeverity={filterSeverity}
            onFilterSeverityChange={setFilterSeverity}
            stats={stats}
          />
        )}
      </div>
    </div>
  )
}

