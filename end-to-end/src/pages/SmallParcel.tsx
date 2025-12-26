import { useState, useMemo } from 'react'
import { mockSmallParcelDashboardData } from '../data/mockSmallParcel'
import type { SmallParcelOrder, SmallParcelFilters } from '../types/smallParcel'
import { SmallParcelUnifiedMapView } from '../components/SmallParcelUnifiedMapView'
import { SmallParcelUnifiedListView } from '../components/SmallParcelUnifiedListView'
import { SmallParcelUnifiedReportView } from '../components/SmallParcelUnifiedReportView'
import { ViewSwitcher, type ViewMode } from '../components/ViewSwitcher'

export function SmallParcel() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list', 'report']
  
  // Business perspective state
  const [currentPerspective, setCurrentPerspective] = useState<'operations' | 'fulfillment' | 'coverage'>('operations')
  
  const [filters, setFilters] = useState<SmallParcelFilters>({
    dateRange: {
      start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      end: new Date().toISOString().split('T')[0]
    },
    carriers: [],
    statuses: [],
    warehouses: [],
    regions: [],
    serviceTypes: []
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedOrder, setSelectedOrder] = useState<SmallParcelOrder | null>(null)

  const dashboardData = mockSmallParcelDashboardData

  // Get all unique carriers list
  const availableCarriers = useMemo(() => {
    const carriers = new Set<string>()
    dashboardData.fulfillmentData.orders.forEach(order => {
      carriers.add(order.carrier)
    })
    return Array.from(carriers).sort()
  }, [dashboardData.fulfillmentData.orders])

  // Get all unique warehouses list
  const availableWarehouses = useMemo(() => {
    const warehouses = new Set<string>()
    dashboardData.fulfillmentData.orders.forEach(order => {
      warehouses.add(order.origin.warehouseId)
    })
    return Array.from(warehouses).sort()
  }, [dashboardData.fulfillmentData.orders])

  // Filtered orders list
  const filteredOrders = useMemo(() => {
    let result = [...dashboardData.fulfillmentData.orders]

    // Carrier filtering
    if (filters.carriers.length > 0) {
      result = result.filter(order => filters.carriers.includes(order.carrier))
    }

    // Status filtering
    if (filters.statuses.length > 0) {
      result = result.filter(order => filters.statuses.includes(order.status))
    }

    // Warehouse filtering
    if (filters.warehouses.length > 0) {
      result = result.filter(order => filters.warehouses.includes(order.origin.warehouseId))
    }

    // Service type filtering
    if (filters.serviceTypes.length > 0) {
      result = result.filter(order => filters.serviceTypes.includes(order.serviceType))
    }

    // Search filtering
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(order => {
        return (
          order.trackingNumber.toLowerCase().includes(query) ||
          order.orderId.toLowerCase().includes(query) ||
          order.customerName.toLowerCase().includes(query) ||
          order.destination.city.toLowerCase().includes(query) ||
          order.destination.state.toLowerCase().includes(query) ||
          order.destination.zipCode.toLowerCase().includes(query)
        )
      })
    }

    return result
  }, [dashboardData.fulfillmentData.orders, filters, searchQuery])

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
          <SmallParcelUnifiedMapView
            orders={filteredOrders}
            selectedOrder={selectedOrder}
            onOrderSelect={setSelectedOrder}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filters={filters}
            onFiltersChange={setFilters}
            availableCarriers={availableCarriers}
            availableWarehouses={availableWarehouses}
            dashboardData={dashboardData}
            currentPerspective={currentPerspective}
            onPerspectiveChange={setCurrentPerspective}
          />
        )}
        
        {viewMode === 'list' && (
          <SmallParcelUnifiedListView
            orders={filteredOrders}
            selectedOrder={selectedOrder}
            onOrderSelect={setSelectedOrder}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filters={filters}
            onFiltersChange={setFilters}
            availableCarriers={availableCarriers}
            availableWarehouses={availableWarehouses}
            dashboardData={dashboardData}
          />
        )}

        {viewMode === 'report' && (
          <SmallParcelUnifiedReportView
            orders={filteredOrders}
            dashboardData={dashboardData}
          />
        )}
      </div>
    </div>
  )
}

export default SmallParcel