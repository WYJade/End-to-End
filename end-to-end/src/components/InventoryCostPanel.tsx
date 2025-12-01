import React from 'react'
import { DollarSign, Package, TrendingUp, AlertTriangle, Ship, X } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import type { WarehouseInventory, InTransitInventory } from '@/types'

interface InventoryCostPanelProps {
  warehouseInventory: WarehouseInventory[]
  inTransitInventory: InTransitInventory[]
  onClose?: () => void
}

export function InventoryCostPanel({ warehouseInventory, inTransitInventory, onClose }: InventoryCostPanelProps) {
  // 计算总库存资金
  const totalWarehouseValue = warehouseInventory.reduce((sum, wh) => sum + wh.totalInventoryValue, 0)
  const totalInTransitValue = inTransitInventory.reduce((sum, it) => sum + it.cargoValue, 0)
  const totalInventoryCapital = totalWarehouseValue + totalInTransitValue

  // 计算平均持有成本 (月度)
  const totalHoldingCost = warehouseInventory.reduce((sum, wh) => sum + wh.costBreakdown.holdingCost, 0)
  const averageMonthlyHoldingCost = totalHoldingCost / 12 // 年化转月度

  // 计算百分比
  const inTransitPercentage = (totalInTransitValue / totalInventoryCapital * 100).toFixed(1)
  const atWarehousePercentage = (totalWarehouseValue / totalInventoryCapital * 100).toFixed(1)

  // 计算总的高风险库存
  const highRiskCount = warehouseInventory.filter(wh => wh.riskMetrics.overstockRisk === 'High' || wh.riskMetrics.overstockRisk === 'Medium').length

  return (
    <Card className="shadow-xl border-2 border-purple-100">
      <CardContent className="p-4">
        {/* 标题 */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-purple-600" />
            <h3 className="text-sm font-bold text-gray-900">Inventory Capital</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs text-gray-500">Real-time</div>
            {onClose && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                title="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 总资金 */}
        <div className="mb-4">
          <div className="text-2xl font-bold text-purple-600">
            ${(totalInventoryCapital / 1000).toFixed(0)}K
          </div>
          <div className="text-xs text-gray-600 mt-0.5">Total Inventory Value</div>
        </div>

        {/* 资金分布 */}
        <div className="space-y-2 mb-4">
          {/* 在途资金 */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Ship className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-gray-700">In Transit</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900">${(totalInTransitValue / 1000).toFixed(0)}K</span>
              <span className="text-gray-500">({inTransitPercentage}%)</span>
            </div>
          </div>

          {/* 仓库库存 */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Package className="w-3.5 h-3.5 text-green-600" />
              <span className="text-gray-700">At Warehouse</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900">${(totalWarehouseValue / 1000).toFixed(0)}K</span>
              <span className="text-gray-500">({atWarehousePercentage}%)</span>
            </div>
          </div>

          {/* 进度条 */}
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div className="h-full flex">
              <div 
                className="bg-blue-500 transition-all duration-500" 
                style={{ width: `${inTransitPercentage}%` }}
                title={`In Transit: ${inTransitPercentage}%`}
              />
              <div 
                className="bg-green-500 transition-all duration-500" 
                style={{ width: `${atWarehousePercentage}%` }}
                title={`At Warehouse: ${atWarehousePercentage}%`}
              />
            </div>
          </div>
        </div>

        {/* 月度成本 */}
        <div className="pt-3 border-t border-gray-200 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5 text-orange-600" />
              <span className="text-gray-700">Avg. Holding Cost</span>
            </div>
            <span className="font-semibold text-orange-600">${(averageMonthlyHoldingCost / 1000).toFixed(1)}K/mo</span>
          </div>

          {/* 风险指标 */}
          {highRiskCount > 0 && (
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                <span className="text-gray-700">High Risk Locations</span>
              </div>
              <span className="font-semibold text-red-600">{highRiskCount}</span>
            </div>
          )}
        </div>

        {/* 图例 */}
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="text-xs font-medium text-gray-600 mb-2">Warehouse Cost Level</div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-600">&lt;$150K</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-gray-600">$150K-$300K</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-gray-600">$300K-$500K</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-gray-600">&gt;$500K</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

