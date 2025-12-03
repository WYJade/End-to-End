import React from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Package, ExternalLink, TrendingUp, MapPin, Search, X, Ship, Container } from 'lucide-react'
import type { PO, Shipment } from '@/types'
import { mockShipments } from '@/data/mockData'

interface POListViewProps {
  pos: PO[]
  selectedPOId?: string
  onPOSelect: (id: string | null) => void
  filterStatus: string
  onFilterStatusChange: (status: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  stats: {
    totalPOs: number
    totalValue: number
    totalQuantity: number
    byStatus: Record<string, number>
  }
}

export function POListView({
  pos,
  selectedPOId,
  onPOSelect,
  filterStatus,
  onFilterStatusChange,
  searchQuery,
  onSearchChange,
  stats,
}: POListViewProps) {
  
  // 获取关联的 Shipment 数据
  const getRelatedShipment = (po: PO): Shipment | undefined => {
    if (!po.shipmentId) return undefined
    return mockShipments.find(ship => ship.id === po.shipmentId)
  }
  
  // 获取状态颜色
  const getStatusColor = (status: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      'Draft': { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-300' },
      'Confirmed': { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300' },
      'Ready': { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-300' },
      'Shipped': { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300' },
      'In Transit': { bg: 'bg-cyan-100', text: 'text-cyan-700', border: 'border-cyan-300' },
      'Arrived': { bg: 'bg-lime-100', text: 'text-lime-700', border: 'border-lime-300' },
      'Delivered': { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-300' },
      'Completed': { bg: 'bg-teal-100', text: 'text-teal-700', border: 'border-teal-300' },
      'Cancelled': { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' },
    }
    return colors[status] || { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-300' }
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header with Summary */}
      <div className="flex-shrink-0 bg-white border-b border-gray-200 p-4">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900">Purchase Orders</h2>
          <p className="text-sm text-gray-600 mt-1">
            采购订单管理与跟踪
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Total POs</p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">
                    {stats.totalPOs}
                  </p>
                </div>
                <Package className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Total Value</p>
                  <p className="text-2xl font-bold text-green-600 mt-1">
                    ${(stats.totalValue / 1000).toFixed(0)}K
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Total Quantity</p>
                  <p className="text-2xl font-bold text-purple-600 mt-1">
                    {stats.totalQuantity.toLocaleString()}
                  </p>
                </div>
                <MapPin className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by PO Number or Supplier..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-10 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Status Filter Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => onFilterStatusChange('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              filterStatus === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({stats.totalPOs})
          </button>
          {Object.entries(stats.byStatus).map(([status, count]) => (
            <button
              key={status}
              onClick={() => onFilterStatusChange(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filterStatus === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status} ({count})
            </button>
          ))}
        </div>
      </div>

      {/* PO List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-1 gap-4">
          {pos.map((po) => {
            const statusColors = getStatusColor(po.status)
            const isSelected = po.id === selectedPOId

            return (
              <Card 
                key={po.id} 
                className={`hover:shadow-lg transition-all cursor-pointer ${
                  isSelected ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => onPOSelect(po.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <Link 
                          to={`/pos/${po.id}`}
                          className="text-lg font-semibold text-gray-900 hover:text-blue-600 flex items-center space-x-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>{po.poNumber}</span>
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <p className="text-sm text-gray-600">{po.supplier}</p>
                        {po.location?.destination && (
                          <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {po.location.destination.locationName}
                          </p>
                        )}
                      </div>
                    </div>
                    <span 
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColors.bg} ${statusColors.text}`}
                    >
                      {po.status}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-600">Total Value</p>
                      <p className="text-lg font-semibold text-green-600">
                        ${(po.totalValue / 1000).toFixed(1)}K
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Quantity</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {po.quantity.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Items</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {po.items.length} SKUs
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">ETA</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {new Date(po.eta).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Items Preview */}
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm font-medium text-gray-700 mb-2">Items:</p>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {po.items.slice(0, 3).map((item, index) => (
                        <div key={index} className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded">
                          <div className="flex items-center space-x-3 flex-1 min-w-0">
                            <span className="font-mono text-xs text-gray-500">{item.sku}</span>
                            <span className="text-gray-900 truncate">{item.productName}</span>
                          </div>
                          <div className="flex items-center space-x-3 text-gray-600 flex-shrink-0 ml-2">
                            <span className="text-xs">Qty: {item.quantity.toLocaleString()}</span>
                            <span className="text-xs hidden sm:inline">@ ${item.unitPrice}</span>
                          </div>
                        </div>
                      ))}
                      {po.items.length > 3 && (
                        <p className="text-xs text-gray-500 text-center">
                          +{po.items.length - 3} more items
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Shipment Info */}
                  {(() => {
                    const shipment = getRelatedShipment(po)
                    if (!shipment) return null
                    
                    return (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                            <Ship className="w-4 h-4 text-blue-600" />
                            Shipment Details
                          </p>
                          <Link 
                            to={`/shipments/${po.shipmentId?.replace('ship-', '')}`}
                            className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span>View Full</span>
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          <div className="bg-blue-50 p-3 rounded">
                            <p className="text-xs text-gray-600 mb-1">Shipment #</p>
                            <p className="text-sm font-semibold text-blue-600">{shipment.shipmentNumber}</p>
                          </div>
                          
                          <div className="bg-gray-50 p-3 rounded">
                            <p className="text-xs text-gray-600 mb-1 flex items-center gap-1">
                              <Container className="w-3 h-3" />
                              Container
                            </p>
                            <p className="text-sm font-semibold text-gray-900">{shipment.containerNo}</p>
                          </div>
                          
                          <div className="bg-gray-50 p-3 rounded">
                            <p className="text-xs text-gray-600 mb-1">Status</p>
                            <p className="text-sm font-semibold text-cyan-600">{shipment.currentStatus}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mt-3">
                          <div className="bg-gray-50 p-3 rounded">
                            <p className="text-xs text-gray-600 mb-1">Vessel</p>
                            <p className="text-sm font-medium text-gray-900 truncate" title={shipment.vessel}>
                              {shipment.vessel}
                            </p>
                          </div>
                          <div className="bg-gray-50 p-3 rounded">
                            <p className="text-xs text-gray-600 mb-1">Voyage</p>
                            <p className="text-sm font-medium text-gray-900">{shipment.voyage}</p>
                          </div>
                        </div>

                        <div className="mt-3 bg-gray-50 p-3 rounded">
                          <p className="text-xs text-gray-600 mb-1">Route</p>
                          <p className="text-sm font-medium text-gray-900">
                            {shipment.route.origin} → {shipment.route.destination}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-gray-600">
                            <div>
                              <span className="font-medium">ETD:</span> {new Date(shipment.route.etd).toLocaleDateString()}
                            </div>
                            <div>
                              <span className="font-medium">ETA:</span> {new Date(shipment.route.eta).toLocaleDateString()}
                            </div>
                          </div>
                        </div>

                        {shipment.blNo && (
                          <div className="mt-3 text-xs text-gray-600">
                            <span className="font-medium">B/L No:</span> {shipment.blNo}
                          </div>
                        )}
                      </div>
                    )
                  })()}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {pos.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No purchase orders found for this filter.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

