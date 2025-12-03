import React, { useState } from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { mockWarehouseInventory, mockInTransitInventory } from '@/data/mockData'
import { InventoryCostPanel } from '@/components/InventoryCostPanel'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { ShipmentMap } from '@/components/ShipmentMap'
import { DollarSign, Package, Ship, TrendingUp, AlertTriangle } from 'lucide-react'

export function InventoryCost() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list', 'report'] // Inventory Cost 支持 map, list 和 report

  // 计算总库存资金
  const totalWarehouseValue = mockWarehouseInventory.reduce((sum, wh) => sum + wh.totalInventoryValue, 0)
  const totalInTransitValue = mockInTransitInventory.reduce((sum, it) => sum + it.cargoValue, 0)
  const totalInventoryCapital = totalWarehouseValue + totalInTransitValue

  // 计算平均持有成本 (月度)
  const totalHoldingCost = mockWarehouseInventory.reduce((sum, wh) => sum + wh.costBreakdown.holdingCost, 0)
  const averageMonthlyHoldingCost = totalHoldingCost / 12

  return (
    <div className="h-full flex">
      {/* Left Sidebar - View Switcher */}
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {viewMode === 'map' && (
          <div className="h-full relative">
            <ShipmentMap 
              showCostView={true}
              onCostViewChange={() => {}}
            />
          </div>
        )}
        
        {viewMode === 'list' && (
          <div className="h-full overflow-auto p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Inventory Cost Management</h1>
              <p className="text-sm text-gray-600">Track inventory capital and holding costs across warehouses</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Inventory Capital</p>
                      <p className="text-3xl font-bold text-purple-600 mt-2">
                        ${(totalInventoryCapital / 1000).toFixed(0)}K
                      </p>
                    </div>
                    <DollarSign className="w-8 h-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Avg. Monthly Holding Cost</p>
                      <p className="text-3xl font-bold text-orange-600 mt-2">
                        ${(averageMonthlyHoldingCost / 1000).toFixed(1)}K
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Warehouses</p>
                      <p className="text-3xl font-bold text-gray-900 mt-2">
                        {mockWarehouseInventory.length}
                      </p>
                    </div>
                    <Package className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Warehouse Inventory List */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900">Warehouse Inventory</h2>
              {mockWarehouseInventory.map((warehouse) => {
                const costLevel = warehouse.totalInventoryValue < 150000 ? 'low' :
                                 warehouse.totalInventoryValue < 300000 ? 'medium' :
                                 warehouse.totalInventoryValue < 500000 ? 'high' : 'critical'
                const costColor = costLevel === 'low' ? 'text-green-600' :
                                 costLevel === 'medium' ? 'text-yellow-600' :
                                 costLevel === 'high' ? 'text-orange-600' : 'text-red-600'
                const bgColor = costLevel === 'low' ? 'bg-green-50' :
                               costLevel === 'medium' ? 'bg-yellow-50' :
                               costLevel === 'high' ? 'bg-orange-50' : 'bg-red-50'

                return (
                  <Card key={warehouse.warehouseId} className={`${bgColor} border-2`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{warehouse.warehouseName}</h3>
                          <p className="text-sm text-gray-600">{warehouse.warehouseId}</p>
                        </div>
                        <div className="text-right">
                          <p className={`text-2xl font-bold ${costColor}`}>
                            ${(warehouse.totalInventoryValue / 1000).toFixed(0)}K
                          </p>
                          <p className="text-xs text-gray-600">Total Value</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-gray-600">Holding Cost</p>
                          <p className="text-sm font-semibold text-gray-900">
                            ${(warehouse.costBreakdown.holdingCost / 1000).toFixed(1)}K
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Storage Cost</p>
                          <p className="text-sm font-semibold text-gray-900">
                            ${(warehouse.costBreakdown.storageCost / 1000).toFixed(1)}K
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Handling Cost</p>
                          <p className="text-sm font-semibold text-gray-900">
                            ${(warehouse.costBreakdown.handlingCost / 1000).toFixed(1)}K
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Insurance</p>
                          <p className="text-sm font-semibold text-gray-900">
                            ${(warehouse.costBreakdown.insuranceCost / 1000).toFixed(1)}K
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                        <div>
                          <p className="text-xs text-gray-600">FBA Stock</p>
                          <p className="text-sm font-semibold text-gray-900">
                            {warehouse.stockDetails.fbaStock.toLocaleString()} units
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">FBM Stock</p>
                          <p className="text-sm font-semibold text-gray-900">
                            {warehouse.stockDetails.fbmStock.toLocaleString()} units
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Days of Supply</p>
                          <p className="text-sm font-semibold text-gray-900">
                            {warehouse.riskMetrics.daysOfSupply} days
                          </p>
                        </div>
                      </div>

                      {warehouse.riskMetrics.overstockRisk === 'High' && (
                        <div className="mt-4 pt-4 border-t border-red-200 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-red-600" />
                          <p className="text-sm text-red-600 font-medium">
                            High Overstock Risk - {warehouse.riskMetrics.slowMovingSKUs} slow-moving SKUs
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* In Transit Inventory */}
            <div className="mt-8 space-y-4">
              <h2 className="text-xl font-bold text-gray-900">In Transit Inventory</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Ship className="w-6 h-6 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total In Transit Value</p>
                        <p className="text-2xl font-bold text-blue-600 mt-1">
                          ${(totalInTransitValue / 1000).toFixed(0)}K
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Shipments</p>
                      <p className="text-lg font-semibold text-gray-900">{mockInTransitInventory.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
        
        {viewMode === 'report' && (
          <div className="h-full overflow-auto p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Inventory Cost Report</h1>
              <p className="text-sm text-gray-600">Comprehensive inventory cost analysis and trends</p>
            </div>

            {/* Summary Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Capital</p>
                      <p className="text-2xl font-bold text-purple-600 mt-1">
                        ${(totalInventoryCapital / 1000).toFixed(0)}K
                      </p>
                    </div>
                    <DollarSign className="w-8 h-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Warehouse Value</p>
                      <p className="text-2xl font-bold text-green-600 mt-1">
                        ${(totalWarehouseValue / 1000).toFixed(0)}K
                      </p>
                    </div>
                    <Package className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">In Transit Value</p>
                      <p className="text-2xl font-bold text-blue-600 mt-1">
                        ${(totalInTransitValue / 1000).toFixed(0)}K
                      </p>
                    </div>
                    <Ship className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Monthly Cost</p>
                      <p className="text-2xl font-bold text-orange-600 mt-1">
                        ${(averageMonthlyHoldingCost / 1000).toFixed(1)}K
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Cost Breakdown Chart */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Cost Breakdown by Warehouse</h2>
                <div className="space-y-4">
                  {mockWarehouseInventory.map((warehouse) => {
                    const totalCost = warehouse.costBreakdown.holdingCost + 
                                     warehouse.costBreakdown.storageCost + 
                                     warehouse.costBreakdown.handlingCost + 
                                     warehouse.costBreakdown.insuranceCost
                    const maxCost = Math.max(...mockWarehouseInventory.map(wh => 
                      wh.costBreakdown.holdingCost + 
                      wh.costBreakdown.storageCost + 
                      wh.costBreakdown.handlingCost + 
                      wh.costBreakdown.insuranceCost
                    ))
                    const percentage = (totalCost / maxCost) * 100

                    return (
                      <div key={warehouse.warehouseId} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-900">{warehouse.warehouseName}</span>
                          <span className="text-sm font-semibold text-gray-700">
                            ${(totalCost / 1000).toFixed(1)}K
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-purple-500 to-purple-600 h-3 rounded-full transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <div className="grid grid-cols-4 gap-2 text-xs text-gray-600">
                          <div>Holding: ${(warehouse.costBreakdown.holdingCost / 1000).toFixed(1)}K</div>
                          <div>Storage: ${(warehouse.costBreakdown.storageCost / 1000).toFixed(1)}K</div>
                          <div>Handling: ${(warehouse.costBreakdown.handlingCost / 1000).toFixed(1)}K</div>
                          <div>Insurance: ${(warehouse.costBreakdown.insuranceCost / 1000).toFixed(1)}K</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Risk Analysis */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Risk Analysis</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {mockWarehouseInventory.map((warehouse) => {
                    const riskLevel = warehouse.riskMetrics.overstockRisk
                    const riskColor = riskLevel === 'High' ? 'text-red-600' :
                                     riskLevel === 'Medium' ? 'text-orange-600' : 'text-green-600'
                    const riskBg = riskLevel === 'High' ? 'bg-red-50' :
                                  riskLevel === 'Medium' ? 'bg-orange-50' : 'bg-green-50'

                    return (
                      <div key={warehouse.warehouseId} className={`${riskBg} p-4 rounded-lg`}>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-sm font-semibold text-gray-900">{warehouse.warehouseName}</h3>
                          <AlertTriangle className={`w-4 h-4 ${riskColor}`} />
                        </div>
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Risk Level:</span>
                            <span className={`font-semibold ${riskColor}`}>{riskLevel}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Days of Supply:</span>
                            <span className="font-medium text-gray-900">{warehouse.riskMetrics.daysOfSupply} days</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Slow-moving SKUs:</span>
                            <span className="font-medium text-gray-900">{warehouse.riskMetrics.slowMovingSKUs}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

export default InventoryCost

