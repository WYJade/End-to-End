import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Package, 
  ShoppingCart,
  Calendar,
  DollarSign,
  Activity
} from 'lucide-react'
import { ReplenishmentSignal } from '@/components/ReplenishmentSignal'
import { 
  mockReplenishmentItems, 
  getCriticalReplenishment,
  mockKPIMetrics,
  generateSalesTrendData
} from '@/data/mockDataExtended'

export function OMSReplenishment() {
  const [selectedPriority, setSelectedPriority] = React.useState<string>('all')
  const [selectedSupplier, setSelectedSupplier] = React.useState<string>('all')

  const criticalItems = getCriticalReplenishment()
  const kpis = mockKPIMetrics

  // 获取所有供应商
  const suppliers = Array.from(new Set(mockReplenishmentItems.map(item => item.supplier)))

  // 过滤补货项
  const filteredItems = mockReplenishmentItems.filter(item => {
    if (selectedPriority !== 'all' && item.priority !== selectedPriority) return false
    if (selectedSupplier !== 'all' && item.supplier !== selectedSupplier) return false
    return true
  })

  // 统计数据
  const stats = {
    critical: mockReplenishmentItems.filter(i => i.priority === 'Critical').length,
    high: mockReplenishmentItems.filter(i => i.priority === 'High').length,
    totalValue: mockReplenishmentItems.reduce((sum, item) => sum + (item.recommendedQty * 10), 0), // 假设单价 $10
    avgLeadTime: Math.round(
      mockReplenishmentItems.reduce((sum, item) => sum + item.leadTime, 0) / mockReplenishmentItems.length
    ),
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">OMS Replenishment Dashboard</h1>
        <p className="text-gray-500 mt-2">
          Intelligent replenishment recommendations based on sales forecast and inventory levels
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Critical Items</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{stats.critical}</p>
                <p className="text-xs text-gray-500 mt-1">Requires immediate action</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">High Priority</p>
                <p className="text-3xl font-bold text-orange-600 mt-2">{stats.high}</p>
                <p className="text-xs text-gray-500 mt-1">Action needed soon</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total PO Value</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">
                  ${(stats.totalValue / 1000).toFixed(0)}K
                </p>
                <p className="text-xs text-gray-500 mt-1">Recommended orders</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Lead Time</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">{stats.avgLeadTime}</p>
                <p className="text-xs text-gray-500 mt-1">Days to delivery</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Forecast Performance KPIs */}
      <Card>
        <CardHeader>
          <CardTitle>Forecast & Replenishment Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Activity className="w-5 h-5 text-green-600" />
                <p className="text-sm font-medium text-gray-700">Forecast Accuracy</p>
              </div>
              <p className="text-3xl font-bold text-green-600">{kpis.forecastAccuracy}%</p>
              <p className="text-xs text-gray-600 mt-1">Last 90 days</p>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Package className="w-5 h-5 text-blue-600" />
                <p className="text-sm font-medium text-gray-700">Safety Stock Coverage</p>
              </div>
              <p className="text-3xl font-bold text-blue-600">{kpis.safetyStockCoverage}%</p>
              <p className="text-xs text-gray-600 mt-1">Within target range</p>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <TrendingDown className="w-5 h-5 text-orange-600" />
                <p className="text-sm font-medium text-gray-700">Stock Out Probability</p>
              </div>
              <p className="text-3xl font-bold text-orange-600">{kpis.stockOutProbability}%</p>
              <p className="text-xs text-gray-600 mt-1">Next 30 days</p>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Calendar className="w-5 h-5 text-purple-600" />
                <p className="text-sm font-medium text-gray-700">Replenishment Cycle</p>
              </div>
              <p className="text-3xl font-bold text-purple-600">{kpis.replenishmentCycleTime}</p>
              <p className="text-xs text-gray-600 mt-1">Days average</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Priority:</label>
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="all">All</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Supplier:</label>
              <select
                value={selectedSupplier}
                onChange={(e) => setSelectedSupplier(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="all">All Suppliers</option>
                {suppliers.map(supplier => (
                  <option key={supplier} value={supplier}>{supplier}</option>
                ))}
              </select>
            </div>

            <div className="flex-1"></div>

            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium">
              Export Replenishment Plan
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Critical Replenishment Signals */}
      {criticalItems.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <span>🚨 Critical Replenishment Signals</span>
          </h2>
          <ReplenishmentSignal items={criticalItems} maxDisplay={criticalItems.length} />
        </div>
      )}

      {/* All Replenishment Items */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          All Replenishment Recommendations ({filteredItems.length})
        </h2>
        <ReplenishmentSignal items={filteredItems} maxDisplay={filteredItems.length} />
      </div>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-purple-600" />
            <span>AI-Powered Insights</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
              <div className="flex items-start space-x-3">
                <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Seasonal Trend Detected</h4>
                  <p className="text-sm text-blue-800">
                    Historical data shows 15% increase in demand for Electronics category during Q4. 
                    Consider increasing safety stock for SKU-001, SKU-003, and SKU-006.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-orange-50 border-l-4 border-orange-600 rounded">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-1">Lead Time Alert</h4>
                  <p className="text-sm text-orange-800">
                    Supplier "Shenzhen Manufacturing Co." has experienced 3-day delays in the past 2 months. 
                    Recommend placing orders 3 days earlier than usual.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-green-50 border-l-4 border-green-600 rounded">
              <div className="flex items-start space-x-3">
                <ShoppingCart className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">Cost Optimization Opportunity</h4>
                  <p className="text-sm text-green-800">
                    Consolidating orders for SKU-001, SKU-002, and SKU-006 from the same supplier 
                    can save approximately $500 in freight costs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

