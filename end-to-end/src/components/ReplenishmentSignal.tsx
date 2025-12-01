import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card'
import { Badge } from './ui/Badge'
import { AlertTriangle, TrendingDown, Clock, Package } from 'lucide-react'
import { ReplenishmentItem } from '../types/scope1'

interface ReplenishmentSignalProps {
  items: ReplenishmentItem[]
  maxDisplay?: number
}

export function ReplenishmentSignal({ items, maxDisplay = 5 }: ReplenishmentSignalProps) {
  // 按优先级和覆盖天数排序
  const sortedItems = [...items]
    .sort((a, b) => {
      // 优先级排序
      const priorityOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 }
      const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority]
      if (priorityDiff !== 0) return priorityDiff
      
      // 覆盖天数排序
      return a.daysOfCoverage - b.daysOfCoverage
    })
    .slice(0, maxDisplay)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'text-red-600 bg-red-100'
      case 'High':
        return 'text-orange-600 bg-orange-100'
      case 'Medium':
        return 'text-yellow-600 bg-yellow-100'
      case 'Low':
        return 'text-blue-600 bg-blue-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getRiskColor = (riskScore: number) => {
    if (riskScore >= 90) return 'text-red-600'
    if (riskScore >= 70) return 'text-orange-600'
    if (riskScore >= 50) return 'text-yellow-600'
    return 'text-green-600'
  }

  const getDaysColor = (days: number) => {
    if (days < 7) return 'text-red-600 font-bold'
    if (days < 14) return 'text-orange-600 font-semibold'
    if (days < 30) return 'text-yellow-600'
    return 'text-green-600'
  }

  const calculateDeadlineDays = (deadline: string) => {
    const deadlineDate = new Date(deadline)
    const today = new Date()
    const diffTime = deadlineDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            <span>Replenishment Signals</span>
          </CardTitle>
          <Badge variant="warning" className="text-xs">
            {items.length} SKUs Need Action
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedItems.map((item) => {
            const deadlineDays = calculateDeadlineDays(item.replenishmentDeadline)
            
            return (
              <div
                key={item.id}
                className={`p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                  item.priority === 'Critical'
                    ? 'border-red-200 bg-red-50'
                    : item.priority === 'High'
                    ? 'border-orange-200 bg-orange-50'
                    : 'border-yellow-200 bg-yellow-50'
                }`}
              >
                {/* Header Row */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{item.productName}</h4>
                      <Badge className={`text-xs ${getPriorityColor(item.priority)}`}>
                        {item.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{item.sku}</p>
                  </div>
                  
                  {/* Risk Score */}
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getRiskColor(item.riskScore)}`}>
                      {item.riskScore}
                    </div>
                    <div className="text-xs text-gray-500">Risk Score</div>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                  {/* Current Stock */}
                  <div className="text-center p-2 bg-white rounded border border-gray-200">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <Package className="w-3 h-3 text-gray-500" />
                      <div className="text-xs text-gray-500">Stock</div>
                    </div>
                    <div className="text-sm font-semibold text-gray-900">
                      {item.currentStock.toLocaleString()}
                    </div>
                  </div>

                  {/* Days of Coverage */}
                  <div className="text-center p-2 bg-white rounded border border-gray-200">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <TrendingDown className="w-3 h-3 text-gray-500" />
                      <div className="text-xs text-gray-500">Coverage</div>
                    </div>
                    <div className={`text-sm font-semibold ${getDaysColor(item.daysOfCoverage)}`}>
                      {item.daysOfCoverage} days
                    </div>
                  </div>

                  {/* Daily Sales */}
                  <div className="text-center p-2 bg-white rounded border border-gray-200">
                    <div className="text-xs text-gray-500 mb-1">Avg Daily</div>
                    <div className="text-sm font-semibold text-gray-900">
                      {item.avgDailySales}/day
                    </div>
                  </div>

                  {/* Lead Time */}
                  <div className="text-center p-2 bg-white rounded border border-gray-200">
                    <div className="text-xs text-gray-500 mb-1">Lead Time</div>
                    <div className="text-sm font-semibold text-gray-900">
                      {item.leadTime} days
                    </div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <div className="flex items-center space-x-4">
                    {/* Recommended Qty */}
                    <div>
                      <div className="text-xs text-gray-500">Recommended</div>
                      <div className="text-sm font-bold text-purple-600">
                        {item.recommendedQty.toLocaleString()} units
                      </div>
                    </div>
                    
                    {/* Supplier */}
                    <div>
                      <div className="text-xs text-gray-500">Supplier</div>
                      <div className="text-sm font-medium text-gray-900">
                        {item.supplier}
                      </div>
                    </div>
                  </div>

                  {/* Deadline */}
                  <div className="text-right">
                    <div className="flex items-center justify-end space-x-1">
                      <Clock className={`w-4 h-4 ${deadlineDays <= 7 ? 'text-red-600' : 'text-orange-600'}`} />
                      <div className="text-xs text-gray-500">Buy Before</div>
                    </div>
                    <div className={`text-sm font-bold ${deadlineDays <= 7 ? 'text-red-600' : 'text-orange-600'}`}>
                      {deadlineDays} days left
                    </div>
                    <div className="text-xs text-gray-500">{item.replenishmentDeadline}</div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-3">
                  <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium">
                    Create PO for {item.recommendedQty.toLocaleString()} units
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {items.length > maxDisplay && (
          <div className="mt-4 text-center">
            <button className="text-sm text-purple-600 hover:text-purple-800 font-medium">
              View All {items.length} Replenishment Signals →
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

