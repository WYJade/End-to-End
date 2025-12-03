import React, { useState, useMemo } from 'react'
import { ExceptionMap } from '@/components/ExceptionMap'
import type { ExceptionRecord, ExceptionSeverity, ExceptionStatus } from '@/types/scope1'

interface ExceptionMapViewProps {
  exceptions: ExceptionRecord[]
  selectedExceptionId?: string
  onSelectException: (id: string | null) => void
  filterStatus: 'all' | ExceptionStatus
  onFilterStatusChange: (status: 'all' | ExceptionStatus) => void
  filterSeverity: 'all' | ExceptionSeverity
  onFilterSeverityChange: (severity: 'all' | ExceptionSeverity) => void
  stats: {
    total: number
    open: number
    inProgress: number
    critical: number
    high: number
    statusStats: Record<ExceptionStatus, number>
    severityStats: Record<ExceptionSeverity, number>
  }
}

export function ExceptionMapView({
  exceptions,
  selectedExceptionId,
  onSelectException,
  filterStatus,
  onFilterStatusChange,
  filterSeverity,
  onFilterSeverityChange,
  stats,
}: ExceptionMapViewProps) {
  const getStatusColor = (status: ExceptionStatus) => {
    switch (status) {
      case 'Open':
        return 'bg-orange-500 hover:bg-orange-600'
      case 'In_Progress':
        return 'bg-blue-500 hover:bg-blue-600'
      case 'Resolved':
        return 'bg-green-500 hover:bg-green-600'
      case 'Closed':
        return 'bg-gray-500 hover:bg-gray-600'
      default:
        return 'bg-gray-500 hover:bg-gray-600'
    }
  }

  const getSeverityColor = (severity: ExceptionSeverity) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-600 hover:bg-red-700'
      case 'High':
        return 'bg-orange-600 hover:bg-orange-700'
      case 'Medium':
        return 'bg-yellow-600 hover:bg-yellow-700'
      case 'Low':
        return 'bg-blue-600 hover:bg-blue-700'
      default:
        return 'bg-gray-600 hover:bg-gray-700'
    }
  }

  const formatStatusLabel = (status: ExceptionStatus) => {
    return status === 'In_Progress' ? 'In Progress' : status
  }

  return (
    <div className="relative h-full w-full">
      {/* Map Component */}
      <ExceptionMap
        exceptions={exceptions}
        selectedExceptionId={selectedExceptionId}
        onSelectException={onSelectException}
      />

      {/* Filter Overlay - Top Left */}
      <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 max-w-md">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Filters</h3>
        
        {/* Status Filter */}
        <div className="mb-4">
          <div className="text-xs text-gray-600 mb-2 font-medium">Status</div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onFilterStatusChange('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filterStatus === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({stats.total})
            </button>
            {(['Open', 'In_Progress', 'Resolved', 'Closed'] as ExceptionStatus[]).map((status) => (
              <button
                key={status}
                onClick={() => onFilterStatusChange(status)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  filterStatus === status
                    ? getStatusColor(status).replace('hover:', '')
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {formatStatusLabel(status)} ({stats.statusStats[status] || 0})
              </button>
            ))}
          </div>
        </div>

        {/* Severity Filter */}
        <div>
          <div className="text-xs text-gray-600 mb-2 font-medium">Severity</div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onFilterSeverityChange('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filterSeverity === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({stats.total})
            </button>
            {(['Critical', 'High', 'Medium', 'Low'] as ExceptionSeverity[]).map((severity) => (
              <button
                key={severity}
                onClick={() => onFilterSeverityChange(severity)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium text-white transition-colors ${
                  filterSeverity === severity
                    ? getSeverityColor(severity).replace('hover:', '')
                    : getSeverityColor(severity)
                }`}
              >
                {severity} ({stats.severityStats[severity] || 0})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Legend - Bottom Right */}
      <div className="absolute bottom-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4">
        <h3 className="text-xs font-semibold text-gray-900 mb-2">Legend</h3>
        <div className="space-y-2">
          <div className="text-xs">
            <div className="font-medium text-gray-700 mb-1">Status</div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-gray-600">Open</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-gray-600">In Progress</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-gray-600">Resolved</span>
              </div>
            </div>
          </div>
          <div className="text-xs pt-2 border-t border-gray-200">
            <div className="font-medium text-gray-700 mb-1">Severity</div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-red-600"></div>
                <span className="text-gray-600">Critical</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-orange-600"></div>
                <span className="text-gray-600">High</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-yellow-600"></div>
                <span className="text-gray-600">Medium</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-blue-600"></div>
                <span className="text-gray-600">Low</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

