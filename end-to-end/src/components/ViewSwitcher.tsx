import { Map, List, Calendar, BarChart3 } from 'lucide-react'

export type ViewMode = 'map' | 'list' | 'calendar' | 'report'

export interface ViewSwitcherProps {
  currentView: ViewMode
  availableViews: ViewMode[] // List of views supported by this module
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
    <div className={`w-16 bg-gradient-to-b from-white to-gray-50 border-r border-gray-200/50 flex flex-col items-center py-4 gap-3 flex-shrink-0 shadow-sm ${className}`}>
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
              w-12 h-12 rounded-xl flex items-center justify-center
              transition-all duration-300 group
              relative overflow-hidden
              ${isActive
                ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg scale-105'
                : isAvailable
                ? 'text-gray-600 hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 hover:scale-105 hover:shadow-md'
                : 'text-gray-300 cursor-not-allowed opacity-50'
              }
            `}
            title={isAvailable ? config.title : `${config.title} (Not Available)`}
          >
            {isActive && (
              <>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
              </>
            )}
            <Icon className="w-5 h-5 relative z-10" />
            {isActive && (
              <div className="absolute -inset-1 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl opacity-20 animate-pulse" />
            )}
          </button>
        )
      })}
    </div>
  )
}
