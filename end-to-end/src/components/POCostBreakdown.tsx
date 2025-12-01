import React, { useState } from 'react'
import { DollarSign, ChevronDown, ChevronUp, FileText, Package, Ship, Shield, Building2, Warehouse, MoreHorizontal } from 'lucide-react'
import type { POCostBreakdown, POCostItem } from '@/types'
import { formatDate } from '@/lib/utils'

interface POCostBreakdownProps {
  costBreakdown: POCostBreakdown
}

const categoryIcons = {
  Product: Package,
  Freight: Ship,
  Insurance: Shield,
  Customs: FileText,
  Warehouse: Warehouse,
  Other: MoreHorizontal
}

const categoryColors = {
  Product: 'text-blue-600 bg-blue-50',
  Freight: 'text-purple-600 bg-purple-50',
  Insurance: 'text-green-600 bg-green-50',
  Customs: 'text-orange-600 bg-orange-50',
  Warehouse: 'text-indigo-600 bg-indigo-50',
  Other: 'text-gray-600 bg-gray-50'
}

export function POCostBreakdown({ costBreakdown }: POCostBreakdownProps) {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['Product', 'Freight']))

  const toggleCategory = (category: string) => {
    const newExpanded = new Set(expandedCategories)
    if (newExpanded.has(category)) {
      newExpanded.delete(category)
    } else {
      newExpanded.add(category)
    }
    setExpandedCategories(newExpanded)
  }

  const getCategoryItems = (category: string): POCostItem[] => {
    return costBreakdown.costItems.filter(item => item.category === category)
  }

  const getCategoryTotal = (category: string): number => {
    return getCategoryItems(category).reduce((sum, item) => sum + item.amount, 0)
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      Estimated: { color: 'bg-gray-100 text-gray-700', label: 'Estimated' },
      Confirmed: { color: 'bg-blue-100 text-blue-700', label: 'Confirmed' },
      Paid: { color: 'bg-green-100 text-green-700', label: 'Paid' }
    }
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.Estimated
    return (
      <span className={`px-2 py-0.5 text-xs font-medium rounded ${config.color}`}>
        {config.label}
      </span>
    )
  }

  const categories: Array<keyof typeof categoryIcons> = ['Product', 'Freight', 'Insurance', 'Customs', 'Warehouse', 'Other']

  return (
    <div className="space-y-4">
      {/* Cost Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Product Cost</span>
            <Package className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-xl font-bold text-gray-900">
            ${costBreakdown.productCost.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {((costBreakdown.productCost / costBreakdown.totalCost) * 100).toFixed(1)}% of total
          </p>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Logistics Cost</span>
            <Ship className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-xl font-bold text-gray-900">
            ${(costBreakdown.freightCost + costBreakdown.insuranceCost + costBreakdown.customsCost).toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {(((costBreakdown.freightCost + costBreakdown.insuranceCost + costBreakdown.customsCost) / costBreakdown.totalCost) * 100).toFixed(1)}% of total
          </p>
        </div>

        <div className="bg-indigo-50 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Warehouse Cost</span>
            <Warehouse className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-xl font-bold text-gray-900">
            ${costBreakdown.warehouseCost.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {((costBreakdown.warehouseCost / costBreakdown.totalCost) * 100).toFixed(1)}% of total
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Cost</span>
            <DollarSign className="w-4 h-4 text-gray-600" />
          </div>
          <p className="text-xl font-bold text-gray-900">
            ${costBreakdown.totalCost.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Currency: {costBreakdown.currency}
          </p>
        </div>
      </div>

      {/* Cost Details by Category */}
      <div className="space-y-3">
        {categories.map((category) => {
          const items = getCategoryItems(category)
          const categoryTotal = getCategoryTotal(category)
          const isExpanded = expandedCategories.has(category)
          const Icon = categoryIcons[category]
          const colorClass = categoryColors[category]

          if (items.length === 0) return null

          return (
            <div key={category} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleCategory(category)}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded ${colorClass}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-gray-900">{category} Cost</h4>
                    <p className="text-sm text-gray-500">
                      {items.length} item{items.length > 1 ? 's' : ''} • Total: ${categoryTotal.toLocaleString()}
                    </p>
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {isExpanded && (
                <div className="border-t border-gray-200 bg-gray-50">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-2 px-4 text-xs font-medium text-gray-700">Cost Item</th>
                          <th className="text-left py-2 px-4 text-xs font-medium text-gray-700">Description</th>
                          <th className="text-right py-2 px-4 text-xs font-medium text-gray-700">Quantity</th>
                          <th className="text-right py-2 px-4 text-xs font-medium text-gray-700">Unit Price</th>
                          <th className="text-right py-2 px-4 text-xs font-medium text-gray-700">Amount</th>
                          <th className="text-center py-2 px-4 text-xs font-medium text-gray-700">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((item) => (
                          <tr key={item.id} className="border-b border-gray-200 hover:bg-white">
                            <td className="py-3 px-4">
                              <span className="text-sm font-medium text-gray-900">{item.costItem}</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-sm text-gray-600">{item.description || '-'}</span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <span className="text-sm text-gray-900">
                                {item.quantity ? item.quantity.toLocaleString() : '-'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <span className="text-sm text-gray-900">
                                {item.unitPrice ? `$${item.unitPrice.toFixed(2)}` : '-'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <span className="text-sm font-semibold text-gray-900">
                                ${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-center">
                              {getStatusBadge(item.status)}
                            </td>
                          </tr>
                        ))}
                        <tr className="bg-white font-semibold">
                          <td colSpan={4} className="py-3 px-4 text-right text-sm text-gray-700">
                            {category} Subtotal:
                          </td>
                          <td className="py-3 px-4 text-right text-sm text-gray-900">
                            ${categoryTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </td>
                          <td></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Total Cost Summary */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg border-2 border-gray-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <DollarSign className="w-6 h-6 text-gray-600" />
            <div>
              <p className="text-sm text-gray-600">Total Cost</p>
              <p className="text-2xl font-bold text-gray-900">
                ${costBreakdown.totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Currency</p>
            <p className="text-lg font-semibold text-gray-900">{costBreakdown.currency}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

