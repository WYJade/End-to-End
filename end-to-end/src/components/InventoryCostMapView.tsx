import React from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { DollarSign, Package, TrendingUp, AlertTriangle, Warehouse as WarehouseIcon } from 'lucide-react'
import type { WarehouseInventory, InTransitInventory } from '@/types'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

interface InventoryCostMapViewProps {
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

export function InventoryCostMapView({
  warehouseInventory,
  inTransitInventory,
  selectedWarehouseId,
  onWarehouseSelect,
  stats,
}: InventoryCostMapViewProps) {
  const selectedWarehouse = warehouseInventory.find(wh => wh.warehouseId === selectedWarehouseId)

  // 获取成本级别
  const getCostLevel = (value: number) => {
    if (value < 150000) return { level: 'low', color: '#10b981' }
    if (value < 300000) return { level: 'medium', color: '#f59e0b' }
    if (value < 500000) return { level: 'high', color: '#f97316' }
    return { level: 'critical', color: '#ef4444' }
  }

  return (
    <div className="relative h-full w-full">
      {/* Map Component */}
      <ComposableMap
        projection="geoMercator"
        className="w-full h-full"
        projectionConfig={{
          scale: 180,
          center: [0, 20]
        }}
      >
        <ZoomableGroup>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#E5E7EB"
                  stroke="#9CA3AF"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: 'none' },
                    hover: { outline: 'none', fill: '#D1D5DB' },
                    pressed: { outline: 'none' },
                  }}
                />
              ))
            }
          </Geographies>

          {/* Warehouse Markers */}
          {warehouseInventory.map((warehouse) => {
            if (!warehouse.location) return null
            
            const costInfo = getCostLevel(warehouse.totalInventoryValue)
            const isSelected = warehouse.warehouseId === selectedWarehouseId
            
            return (
              <Marker
                key={warehouse.warehouseId}
                coordinates={warehouse.location.coordinates}
                onClick={() => onWarehouseSelect(warehouse.warehouseId)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  r={isSelected ? 12 : 8}
                  fill={costInfo.color}
                  stroke="#fff"
                  strokeWidth={isSelected ? 3 : 2}
                  opacity={0.9}
                  className="transition-all duration-200"
                />
                {isSelected && (
                  <circle
                    r={16}
                    fill="none"
                    stroke={costInfo.color}
                    strokeWidth={2}
                    opacity={0.4}
                    className="animate-ping"
                  />
                )}
              </Marker>
            )
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* Statistics Overlay - Top Right */}
      <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 w-80">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Inventory Cost Summary</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-gray-600">Total Capital</span>
            </div>
            <span className="text-sm font-bold text-purple-600">
              ${(stats.totalInventoryCapital / 1000).toFixed(0)}K
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-green-600" />
              <span className="text-xs text-gray-600">Warehouse Value</span>
            </div>
            <span className="text-sm font-bold text-green-600">
              ${(stats.totalWarehouseValue / 1000).toFixed(0)}K
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-orange-600" />
              <span className="text-xs text-gray-600">Monthly Cost</span>
            </div>
            <span className="text-sm font-bold text-orange-600">
              ${(stats.averageMonthlyHoldingCost / 1000).toFixed(1)}K
            </span>
          </div>

          <div className="pt-2 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Warehouses</span>
              <span className="text-sm font-semibold text-gray-900">
                {warehouseInventory.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Legend - Bottom Right */}
      <div className="absolute bottom-4 right-4 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4">
        <h3 className="text-xs font-semibold text-gray-900 mb-2">Cost Level</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-xs text-gray-600">Low (&lt; $150K)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-xs text-gray-600">Medium ($150K - $300K)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span className="text-xs text-gray-600">High ($300K - $500K)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-xs text-gray-600">Critical (&gt; $500K)</span>
          </div>
        </div>
      </div>

      {/* Selected Warehouse Detail Panel - Left Side */}
      {selectedWarehouse && (
        <div className="absolute top-4 left-4 z-10 w-96">
          <Card className="bg-white/95 backdrop-blur-sm shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{selectedWarehouse.warehouseName}</h3>
                  <p className="text-xs text-gray-600">{selectedWarehouse.warehouseId}</p>
                  {selectedWarehouse.location && (
                    <p className="text-xs text-gray-500 mt-1">{selectedWarehouse.location.locationName}</p>
                  )}
                </div>
                <button
                  onClick={() => onWarehouseSelect(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">Total Inventory Value</span>
                  <span className="text-xl font-bold text-purple-600">
                    ${(selectedWarehouse.totalInventoryValue / 1000).toFixed(0)}K
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-600">Holding Cost</p>
                  <p className="text-sm font-semibold text-gray-900">
                    ${(selectedWarehouse.costBreakdown.holdingCost / 1000).toFixed(1)}K
                  </p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-600">Storage Cost</p>
                  <p className="text-sm font-semibold text-gray-900">
                    ${(selectedWarehouse.costBreakdown.storageCost / 1000).toFixed(1)}K
                  </p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-600">Handling Cost</p>
                  <p className="text-sm font-semibold text-gray-900">
                    ${(selectedWarehouse.costBreakdown.handlingCost / 1000).toFixed(1)}K
                  </p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs text-gray-600">Insurance</p>
                  <p className="text-sm font-semibold text-gray-900">
                    ${(selectedWarehouse.costBreakdown.insuranceCost / 1000).toFixed(1)}K
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
                <div>
                  <p className="text-gray-600">FBA Stock</p>
                  <p className="font-semibold text-gray-900">
                    {selectedWarehouse.stockDetails.fbaStock.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">FBM Stock</p>
                  <p className="font-semibold text-gray-900">
                    {selectedWarehouse.stockDetails.fbmStock.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Days Supply</p>
                  <p className="font-semibold text-gray-900">
                    {selectedWarehouse.riskMetrics.daysOfSupply}
                  </p>
                </div>
              </div>

              {selectedWarehouse.riskMetrics.overstockRisk === 'High' && (
                <div className="flex items-center gap-2 p-2 bg-red-50 rounded border border-red-200">
                  <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0" />
                  <p className="text-xs text-red-600 font-medium">
                    High Overstock Risk - {selectedWarehouse.riskMetrics.slowMovingSKUs} slow-moving SKUs
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}


