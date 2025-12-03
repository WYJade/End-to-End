import React from 'react'
import { Map, List, Calendar, BarChart3 } from 'lucide-react'

export type ViewMode = 'map' | 'list' | 'calendar' | 'report'

export interface ViewSwitcherProps {
  currentView: ViewMode
  availableViews: ViewMode[] // 该模块支持的视图列表
  onViewChange: (view: ViewMode) => void
  className?: string
}

const viewConfig = {
  map: {
    icon: Map,
    label: 'Map View',
    title: 'Map View',
  },
  list: {
    icon: List,
    label: 'List View',
    title: 'List View',
  },
  calendar: {
    icon: Calendar,
    label: 'Calendar View',
    title: 'Calendar View',
  },
  report: {
    icon: BarChart3,
    label: 'Report View',
    title: 'Report View',
  },
}

export function ViewSwitcher({
  currentView,
  availableViews,
  onViewChange,
  className = '',
}: ViewSwitcherProps) {
  const handleViewClick = (view: ViewMode) => {
    if (availableViews.includes(view)) {
      onViewChange(view)
    }
  }

  return (
    <div className={`w-14 bg-white border-r border-gray-200 flex flex-col items-center py-3 gap-2 flex-shrink-0 ${className}`}>
      {(Object.keys(viewConfig) as ViewMode[]).map((view) => {
        const config = viewConfig[view]
        const Icon = config.icon
        const isAvailable = availableViews.includes(view)
        const isActive = currentView === view && isAvailable

        return (
          <button
            key={view}
            onClick={() => handleViewClick(view)}
            disabled={!isAvailable}
            className={`
              w-11 h-11 rounded-lg flex items-center justify-center
              transition-all duration-200
              relative
              ${isActive
                ? 'bg-blue-50 text-blue-600'
                : isAvailable
                ? 'text-gray-600 hover:bg-gray-100'
                : 'text-gray-300 cursor-not-allowed opacity-50'
              }
            `}
            title={isAvailable ? config.title : `${config.title} (Not Available)`}
          >
            {isActive && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-blue-600 rounded-r" />
            )}
            <Icon className="w-5 h-5" />
          </button>
        )
      })}
    </div>
  )
}
