import React, { useState, useMemo } from 'react'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { InventoryCostMapView } from '@/components/InventoryCostMapView'
import { InventoryCostListView } from '@/components/InventoryCostListView'
import { mockWarehouseInventory, mockInTransitInventory } from '@/data/mockData'

export function InventoryCost() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list']
  
  const [selectedWarehouseId, setSelectedWarehouseId] = useState<string | null>(null)

  // 统计数据
  const stats = useMemo(() => {
    const totalWarehouseValue = mockWarehouseInventory.reduce((sum, wh) => sum + wh.totalInventoryValue, 0)
    const totalInTransitValue = mockInTransitInventory.reduce((sum, it) => sum + it.cargoValue, 0)
    const totalInventoryCapital = totalWarehouseValue + totalInTransitValue
    const totalHoldingCost = mockWarehouseInventory.reduce((sum, wh) => sum + wh.costBreakdown.holdingCost, 0)
    const averageMonthlyHoldingCost = totalHoldingCost / 12
    
    return {
      totalWarehouseValue,
      totalInTransitValue,
      totalInventoryCapital,
      averageMonthlyHoldingCost,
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
          <InventoryCostMapView
            warehouseInventory={mockWarehouseInventory}
            inTransitInventory={mockInTransitInventory}
            selectedWarehouseId={selectedWarehouseId || undefined}
            onWarehouseSelect={setSelectedWarehouseId}
            stats={stats}
          />
        )}
        
        {viewMode === 'list' && (
          <InventoryCostListView
            warehouseInventory={mockWarehouseInventory}
            inTransitInventory={mockInTransitInventory}
            selectedWarehouseId={selectedWarehouseId || undefined}
            onWarehouseSelect={setSelectedWarehouseId}
            stats={stats}
          />
        )}
      </div>
    </div>
  )
}

export default InventoryCost
