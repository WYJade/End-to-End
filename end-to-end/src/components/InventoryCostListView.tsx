import React from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { DollarSign, Package, Ship, TrendingUp, AlertTriangle } from 'lucide-react'
import type { WarehouseInventory, InTransitInventory } from '@/types'

interface InventoryCostListViewProps {
  warehouseInventory: WarehouseInventory[]
  inTransitInventory: InTransitInventory[]
  selectedWarehouseId?: string
  onWarehouseSelect: (id: string | null) => void
  stats: {
    totalWarehouseValue: number
    totalInTransitValue: number
    totalInventoryCapital: number
    averageMonthlyHoldingCost: number
  }
}

export function InventoryCostListView({
  warehouseInventory,
  inTransitInventory,
  selectedWarehouseId,
  onWarehouseSelect,
  stats,
}: InventoryCostListViewProps) {
  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header with Summary */}
      <div className="flex-shrink-0 bg-white border-b border-gray-200 p-4">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900">Inventory Cost Management</h2>
          <p className="text-sm text-gray-600 mt-1">
            Track inventory capital and holding costs across warehouses
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Total Capital</p>
                  <p className="text-2xl font-bold text-purple-600 mt-1">
                    ${(stats.totalInventoryCapital / 1000).toFixed(0)}K
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Warehouse Value</p>
                  <p className="text-2xl font-bold text-green-600 mt-1">
                    ${(stats.totalWarehouseValue / 1000).toFixed(0)}K
                  </p>
                </div>
                <Package className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">In Transit Value</p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">
                    ${(stats.totalInTransitValue / 1000).toFixed(0)}K
                  </p>
                </div>
                <Ship className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Monthly Cost</p>
                  <p className="text-2xl font-bold text-orange-600 mt-1">
                    ${(stats.averageMonthlyHoldingCost / 1000).toFixed(1)}K
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Warehouse List */}
      <div className="flex-1 overflow-y-auto p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Warehouse Inventory</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {warehouseInventory.map((warehouse) => {
            const costLevel = warehouse.totalInventoryValue < 150000 ? 'low' :
                             warehouse.totalInventoryValue < 300000 ? 'medium' :
                             warehouse.totalInventoryValue < 500000 ? 'high' : 'critical'
            const costColor = costLevel === 'low' ? 'text-green-600' :
                             costLevel === 'medium' ? 'text-yellow-600' :
                             costLevel === 'high' ? 'text-orange-600' : 'text-red-600'
            const bgColor = costLevel === 'low' ? 'bg-green-50' :
                           costLevel === 'medium' ? 'bg-yellow-50' :
                           costLevel === 'high' ? 'bg-orange-50' : 'bg-red-50'
            const borderColor = costLevel === 'low' ? 'border-green-200' :
                               costLevel === 'medium' ? 'border-yellow-200' :
                               costLevel === 'high' ? 'border-orange-200' : 'border-red-200'

            return (
              <Card 
                key={warehouse.warehouseId} 
                className={`${bgColor} border-2 ${borderColor} ${
                  selectedWarehouseId === warehouse.warehouseId ? 'ring-2 ring-purple-500' : ''
                } cursor-pointer hover:shadow-lg transition-all`}
                onClick={() => onWarehouseSelect(warehouse.warehouseId)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-900">{warehouse.warehouseName}</h4>
                      <p className="text-sm text-gray-600">{warehouse.warehouseId}</p>
                      {warehouse.location && (
                        <p className="text-xs text-gray-500 mt-1">📍 {warehouse.location.locationName}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-bold ${costColor}`}>
                        ${(warehouse.totalInventoryValue / 1000).toFixed(0)}K
                      </p>
                      <p className="text-xs text-gray-600">Total Value</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-white p-3 rounded">
                      <p className="text-xs text-gray-600">Holding Cost</p>
                      <p className="text-sm font-semibold text-gray-900">
                        ${(warehouse.costBreakdown.holdingCost / 1000).toFixed(1)}K
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded">
                      <p className="text-xs text-gray-600">Storage Cost</p>
                      <p className="text-sm font-semibold text-gray-900">
                        ${(warehouse.costBreakdown.storageCost / 1000).toFixed(1)}K
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded">
                      <p className="text-xs text-gray-600">Handling Cost</p>
                      <p className="text-sm font-semibold text-gray-900">
                        ${(warehouse.costBreakdown.handlingCost / 1000).toFixed(1)}K
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded">
                      <p className="text-xs text-gray-600">Insurance</p>
                      <p className="text-sm font-semibold text-gray-900">
                        ${(warehouse.costBreakdown.insuranceCost / 1000).toFixed(1)}K
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-xs text-gray-600">FBA Stock</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {warehouse.stockDetails.fbaStock.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">FBM Stock</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {warehouse.stockDetails.fbmStock.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Days Supply</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {warehouse.riskMetrics.daysOfSupply}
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

        {/* In Transit Inventory Section */}
        <div className="mt-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">In Transit Inventory</h3>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Ship className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total In Transit Value</p>
                    <p className="text-2xl font-bold text-blue-600 mt-1">
                      ${(stats.totalInTransitValue / 1000).toFixed(0)}K
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Shipments</p>
                  <p className="text-lg font-semibold text-gray-900">{inTransitInventory.length}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {inTransitInventory.map((transit) => (
                  <div key={transit.shipmentId} className="bg-gray-50 p-3 rounded border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-900">{transit.shipmentId}</span>
                      <span className="text-sm font-bold text-blue-600">
                        ${(transit.cargoValue / 1000).toFixed(0)}K
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 space-y-1">
                      <div className="flex justify-between">
                        <span>ETA:</span>
                        <span className="font-medium text-gray-900">
                          {transit.eta ? new Date(transit.eta).toLocaleDateString() : 'N/A'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Days in Transit:</span>
                        <span className="font-medium text-gray-900">{transit.daysInTransit || 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}


