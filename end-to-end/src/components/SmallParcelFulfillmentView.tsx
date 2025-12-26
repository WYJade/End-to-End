import { useState } from 'react'
import { ViewSwitcher, type ViewMode } from './ViewSwitcher'
import { SmallParcelFulfillmentMapView } from './SmallParcelFulfillmentMapView'
import { SmallParcelFulfillmentListView } from './SmallParcelFulfillmentListView'
import { SmallParcelFulfillmentReportView } from './SmallParcelFulfillmentReportView'
import type { SmallParcelOrder, SmallParcelFilters, SmallParcelDashboardData } from '../types/smallParcel'

interface SmallParcelFulfillmentViewProps {
  orders: SmallParcelOrder[]
  selectedOrder: SmallParcelOrder | null
  onOrderSelect: (order: SmallParcelOrder | null) => void
  searchQuery?: string
  onSearchChange?: (query: string) => void
  filters?: SmallParcelFilters
  onFiltersChange?: (filters: SmallParcelFilters) => void
  availableCarriers?: string[]
  availableWarehouses?: string[]
  dashboardData: SmallParcelDashboardData
}

export function SmallParcelFulfillmentView({
  orders,
  selectedOrder,
  onOrderSelect,
  searchQuery,
  onSearchChange,
  filters,
  onFiltersChange,
  availableCarriers,
  availableWarehouses,
  dashboardData,
}: SmallParcelFulfillmentViewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list', 'report']

  return (
    <div className="h-full w-full flex">
      {/* View Switcher */}
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      {/* Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {viewMode === 'map' && (
          <SmallParcelFulfillmentMapView
            orders={orders}
            selectedOrder={selectedOrder}
            onOrderSelect={onOrderSelect}
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            filters={filters}
            onFiltersChange={onFiltersChange}
            availableCarriers={availableCarriers}
            availableWarehouses={availableWarehouses}
            dashboardData={dashboardData}
          />
        )}
        
        {viewMode === 'list' && (
          <SmallParcelFulfillmentListView
            orders={orders}
            selectedOrder={selectedOrder}
            onOrderSelect={onOrderSelect}
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            filters={filters}
            onFiltersChange={onFiltersChange}
            availableCarriers={availableCarriers}
            availableWarehouses={availableWarehouses}
          />
        )}

        {viewMode === 'report' && (
          <SmallParcelFulfillmentReportView
            orders={orders}
            dashboardData={dashboardData}
          />
        )}
      </div>
    </div>
  )
}