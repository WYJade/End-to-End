import React from 'react'
import { ShoppingCart, MapPin, Clock, CheckCircle2, XCircle, AlertCircle, Package, DollarSign, Calendar, Truck, Search } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from './StatusBadge'
import type { SalesOrder } from '@/types/scope1'
import { formatDate } from '@/lib/utils'
import type { SalesOrderFilters } from '@/pages/SalesOrders'

interface SalesOrderListViewProps {
  orders: SalesOrder[]
  selectedOrder: SalesOrder | null
  onOrderSelect: (order: SalesOrder | null) => void
  searchQuery?: string
  onSearchChange?: (query: string) => void
  filters?: SalesOrderFilters
  onFiltersChange?: (filters: SalesOrderFilters) => void
  availablePlatforms?: string[]
}

const platformIcons = {
  'Amazon US': ShoppingCart,
  'Amazon EU': ShoppingCart,
  'Shopify': ShoppingCart,
  'eBay': ShoppingCart,
  'Walmart': ShoppingCart,
}

const platformColors = {
  'Amazon US': 'bg-orange-100 text-orange-700',
  'Amazon EU': 'bg-orange-100 text-orange-700',
  'Shopify': 'bg-green-100 text-green-700',
  'eBay': 'bg-blue-100 text-blue-700',
  'Walmart': 'bg-blue-100 text-blue-700',
}

export function SalesOrderListView({
  orders,
  selectedOrder,
  onOrderSelect,
  searchQuery = '',
  onSearchChange,
  filters,
  onFiltersChange,
  availablePlatforms = [],
}: SalesOrderListViewProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Delivered':
        return <CheckCircle2 className="w-4 h-4 text-green-600" />
      case 'Cancelled':
        return <XCircle className="w-4 h-4 text-red-600" />
      case 'In Transit':
      case 'Out for Delivery':
        return <AlertCircle className="w-4 h-4 text-orange-600" />
      case 'Shipped':
        return <Truck className="w-4 h-4 text-blue-600" />
      default:
        return <Clock className="w-4 h-4 text-gray-600" />
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Search and Filters Bar */}
      {(onSearchChange || onFiltersChange) && (
        <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-3 flex-wrap">
            {onSearchChange && (
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search orders, customer, tracking#..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-gray-50 transition-all hover:bg-white"
                />
              </div>
            )}
            {onFiltersChange && filters && (
              <>
                <select
                  value={filters.platform}
                  onChange={(e) => onFiltersChange({ ...filters, platform: e.target.value as any })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-gray-50 hover:bg-white transition-all cursor-pointer"
                >
                  <option value="all">All Platforms</option>
                  {availablePlatforms.map(platform => (
                    <option key={platform} value={platform}>{platform}</option>
                  ))}
                </select>
                <select
                  value={filters.status}
                  onChange={(e) => onFiltersChange({ ...filters, status: e.target.value as any })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-gray-50 hover:bg-white transition-all cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="In Transit">In Transit</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </>
            )}
          </div>
        </div>
      )}

      {/* Orders List */}
      <div className="flex-1 overflow-auto p-4">
        <div className="space-y-3">
          {orders.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No orders found</p>
        </div>
      ) : (
        orders.map((order) => {
          const isSelected = selectedOrder?.id === order.id
          const PlatformIcon = platformIcons[order.platform] || ShoppingCart

          return (
            <Card
              key={order.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                isSelected ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => onOrderSelect(isSelected ? null : order)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <PlatformIcon className={`w-4 h-4 ${
                        order.platform.includes('Amazon') ? 'text-orange-600' :
                        order.platform === 'Shopify' ? 'text-green-600' :
                        order.platform === 'eBay' ? 'text-blue-600' :
                        'text-gray-600'
                      }`} />
                      {getStatusIcon(order.status)}
                      <h3 className="font-semibold text-gray-900">{order.orderNumber}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${platformColors[order.platform] || 'bg-gray-100 text-gray-700'}`}>
                        {order.platform}
                      </span>
                      <StatusBadge status={order.status} />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-2">
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">Product</p>
                          <p className="font-medium text-gray-900">{order.productName}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">Order Date</p>
                          <p className="font-medium text-gray-900">{formatDate(order.orderDate)}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">Amount</p>
                          <p className="font-medium text-gray-900">${order.totalAmount.toFixed(2)}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">Destination</p>
                          <p className="font-medium text-gray-900">
                            {order.destinationLocation 
                              ? `${order.destinationLocation.city}, ${order.destinationLocation.state || order.destinationLocation.country}`
                              : order.customer?.address || 'N/A'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Additional Info */}
                    <div className="flex items-center gap-4 text-xs text-gray-600 mt-2">
                      <div className="flex items-center gap-1">
                        <span>Qty: {order.quantity}</span>
                      </div>
                      {order.trackingNumber && (
                        <div className="flex items-center gap-1">
                          <Truck className="w-3 h-3" />
                          <span>Tracking: {order.trackingNumber}</span>
                        </div>
                      )}
                      {order.eta && (
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>ETA: {formatDate(order.eta)}</span>
                        </div>
                      )}
                      {order.carrier && (
                        <div className="flex items-center gap-1">
                          <Truck className="w-3 h-3" />
                          <span>Carrier: {order.carrier}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })
      )}
        </div>
      </div>
    </div>
  )
}

