import { useState, useMemo } from 'react'
import { 
  Search, ChevronLeft, ChevronRight, MapPin,
  Package, Clock, Target, Eye, ExternalLink,
  Calendar, DollarSign, Activity, TrendingUp
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import type { SmallParcelOrder, SmallParcelFilters, SmallParcelDashboardData } from '../types/smallParcel'

interface SmallParcelCoverageListViewProps {
  orders: SmallParcelOrder[]
  selectedOrder: SmallParcelOrder | null
  onOrderSelect: (order: SmallParcelOrder | null) => void
  searchQuery?: string
  onSearchChange?: (query: string) => void
  filters?: SmallParcelFilters
  onFiltersChange?: (filters: SmallParcelFilters) => void
  availableCarriers?: string[]
  availableWarehouses?: string[]
  dashboardData: SmallParcelDashboardData
}

export function SmallParcelCoverageListView({
  orders,
  selectedOrder,
  onOrderSelect,
  searchQuery = '',
  onSearchChange,
  filters,
  onFiltersChange,
  availableCarriers = [],
  availableWarehouses = [],
  dashboardData,
}: SmallParcelCoverageListViewProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(50)

  // 仓库覆盖分析数据
  const warehouseCoverageData = useMemo(() => {
    return dashboardData.fulfillmentData.warehouses.map(warehouse => {
      const warehouseOrders = orders.filter(order => order.origin.warehouseId === warehouse.id)
      const totalRevenue = warehouseOrders.reduce((sum, order) => sum + order.shippingCost, 0)
      const avgCost = totalRevenue / warehouseOrders.length || 0
      const utilizationRate = (warehouse.currentVolume / warehouse.capacity) * 100
      
      return {
        ...warehouse,
        totalOrders: warehouseOrders.length,
        totalRevenue: Math.round(totalRevenue),
        avgCost: Math.round(avgCost * 100) / 100,
        utilizationRate: Math.round(utilizationRate),
        serviceStates: new Set(warehouseOrders.map(o => o.destination.state)).size,
        serviceCities: new Set(warehouseOrders.map(o => o.destination.city)).size
      }
    }).sort((a, b) => b.totalOrders - a.totalOrders)
  }, [dashboardData.fulfillmentData.warehouses, orders])

  // 分页数据
  const paginatedWarehouses = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize
    return warehouseCoverageData.slice(startIndex, startIndex + pageSize)
  }, [warehouseCoverageData, currentPage, pageSize])

  const totalPages = Math.ceil(warehouseCoverageData.length / pageSize)

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">仓库覆盖 - 列表视图</h1>
              <p className="text-sm text-gray-600">覆盖范围分析、最优发货推荐</p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <MapPin className="w-4 h-4 text-green-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-green-900">{warehouseCoverageData.length}</div>
                <div className="text-xs text-green-600">总仓库数</div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-blue-900">
                  {new Set(orders.map(o => o.destination.state)).size}
                </div>
                <div className="text-xs text-blue-600">覆盖州数</div>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <Activity className="w-4 h-4 text-purple-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-purple-900">
                  {Math.round(warehouseCoverageData.reduce((sum, w) => sum + w.utilizationRate, 0) / warehouseCoverageData.length)}%
                </div>
                <div className="text-xs text-purple-600">平均利用率</div>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-yellow-600" />
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-yellow-900">
                  ${Math.round(warehouseCoverageData.reduce((sum, w) => sum + w.avgCost, 0) / warehouseCoverageData.length)}
                </div>
                <div className="text-xs text-yellow-600">平均成本</div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          {onSearchChange && (
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search warehouse, city, state..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm bg-gray-50 transition-all hover:bg-white"
              />
            </div>
          )}
          
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value))
              setCurrentPage(1)
            }}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value={10}>10条/页</option>
            <option value={25}>25条/页</option>
            <option value={50}>50条/页</option>
          </select>
        </div>
      </div>

      {/* Warehouses List */}
      <div className="flex-1 overflow-auto p-4">
        <div className="space-y-3">
          {paginatedWarehouses.map((warehouse) => (
            <Card
              key={warehouse.id}
              className="cursor-pointer transition-all hover:shadow-md"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-green-600" />
                      </div>
                      <h3 className="font-semibold text-gray-900">{warehouse.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        warehouse.utilizationRate > 80 ? 'bg-red-100 text-red-800' :
                        warehouse.utilizationRate > 60 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {warehouse.utilizationRate}% 利用率
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm mb-2">
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">订单量</p>
                          <p className="font-medium text-gray-900">{warehouse.totalOrders.toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">总收入</p>
                          <p className="font-medium text-gray-900">${warehouse.totalRevenue.toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">覆盖州数</p>
                          <p className="font-medium text-gray-900">{warehouse.serviceStates}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">覆盖城市</p>
                          <p className="font-medium text-gray-900">{warehouse.serviceCities}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">平均成本</p>
                          <p className="font-medium text-gray-900">${warehouse.avgCost}</p>
                        </div>
                      </div>
                    </div>

                    {/* Additional Info */}
                    <div className="flex items-center gap-4 text-xs text-gray-600 mt-2">
                      <div className="flex items-center gap-1">
                        <span>容量: {warehouse.capacity.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>当前量: {warehouse.currentVolume.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>运营成本: ${warehouse.operatingCost.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>地址: {warehouse.city}, {warehouse.state}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                      title="查看详情"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                      title="优化分析"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            显示第 {((currentPage - 1) * pageSize) + 1} - {Math.min(currentPage * pageSize, warehouseCoverageData.length)} 条，
            共 {warehouseCoverageData.length} 条记录
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 border border-gray-300 rounded-lg text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum
                if (totalPages <= 5) {
                  pageNum = i + 1
                } else if (currentPage <= 3) {
                  pageNum = i + 1
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i
                } else {
                  pageNum = currentPage - 2 + i
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1 rounded-lg text-sm ${
                      currentPage === pageNum
                        ? 'bg-green-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              })}
            </div>
            
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border border-gray-300 rounded-lg text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}