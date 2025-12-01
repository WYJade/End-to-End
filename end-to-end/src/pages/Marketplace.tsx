import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ShoppingCart, TrendingUp, Package, AlertTriangle, BarChart3 } from 'lucide-react'
import { mockMarketplaceStock } from '@/data/mockData'
import { generateSalesTrendData } from '@/data/mockDataExtended'
import { SalesTrendChart } from '@/components/SalesTrendChart'

export function Marketplace() {
  const [selectedSKU, setSelectedSKU] = React.useState<string | null>(null)
  
  const totalStock = mockMarketplaceStock.reduce((sum, item) => sum + item.fbaStock + item.fbmStock, 0)
  const needsReplenishment = mockMarketplaceStock.filter(item => item.needsReplenishment).length
  const avgSalesVelocity = Math.round(
    mockMarketplaceStock.reduce((sum, item) => sum + item.salesVelocity, 0) / mockMarketplaceStock.length
  )

  // 选中的 SKU 销量趋势数据
  const selectedItem = selectedSKU ? mockMarketplaceStock.find(item => item.sku === selectedSKU) : null
  const trendData = selectedItem ? generateSalesTrendData(selectedItem.sku, selectedItem.salesVelocity) : null

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Marketplace Overview</h1>
          <p className="text-gray-500 mt-2">Real-time inventory visibility across Amazon, Walmart, Shopify</p>
          <div className="mt-4 flex items-center space-x-4">
            <Badge variant="default" className="bg-blue-100 text-blue-800">Read-Only View</Badge>
            <span className="text-sm text-gray-600">Data syncs from marketplace APIs</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Stock</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{totalStock.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Daily Sales</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{avgSalesVelocity}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Needs Replenishment</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{needsReplenishment}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sales Trend Chart */}
      {selectedSKU && trendData && selectedItem && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                <span>Sales Trend Analysis (90 Days)</span>
              </CardTitle>
              <button 
                onClick={() => setSelectedSKU(null)}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Close
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <SalesTrendChart 
              data={trendData} 
              sku={selectedItem.sku}
              productName={selectedItem.productName}
            />
          </CardContent>
        </Card>
      )}

      {/* Stock Table */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Marketplace</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">SKU</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Product</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">FBA Stock</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">FBM Stock</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Daily Sales</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Days of Stock</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-900">Status</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockMarketplaceStock.map((item, index) => (
                  <tr 
                    key={index} 
                    className={`border-b hover:bg-gray-50 ${selectedSKU === item.sku ? 'bg-purple-50' : ''}`}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <ShoppingCart className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900">{item.marketplace}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-mono text-gray-600">{item.sku}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-900">{item.productName}</span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-sm font-medium text-gray-900">{item.fbaStock}</span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-sm font-medium text-gray-900">{item.fbmStock}</span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-sm font-medium text-gray-900">{item.salesVelocity}</span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span 
                        className={`text-sm font-medium ${
                          item.daysOfStock < 7 
                            ? 'text-red-600' 
                            : item.daysOfStock < 14 
                            ? 'text-yellow-600' 
                            : 'text-green-600'
                        }`}
                      >
                        {item.daysOfStock}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      {item.needsReplenishment ? (
                        <Badge variant="warning">Restock Needed</Badge>
                      ) : (
                        <Badge variant="success">Sufficient Stock</Badge>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <button
                        onClick={() => setSelectedSKU(item.sku)}
                        className="text-sm text-purple-600 hover:text-purple-800 font-medium flex items-center space-x-1 mx-auto"
                      >
                        <BarChart3 className="w-4 h-4" />
                        <span>Trend</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


