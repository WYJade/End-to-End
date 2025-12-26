import React, { useState } from 'react'
import { X, Package, TrendingUp, AlertTriangle, Clock, MapPin, Filter, Eye } from 'lucide-react'
import { mockSmallParcelDashboardData } from '../data/mockSmallParcel'
import { SmallParcelOrder } from '../types/smallParcel'

interface SmallParcelPanelSummaryProps {
  onClose: () => void
  onOrderSelect?: (orderId: string) => void
}

export function SmallParcelPanelSummary({ onClose, onOrderSelect }: SmallParcelPanelSummaryProps) {
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [selectedCarrier, setSelectedCarrier] = useState<string>('all')
  
  const data = mockSmallParcelDashboardData
  const orders = data.fulfillmentData.orders

  // 过滤订单
  const filteredOrders = orders.filter(order => {
    if (selectedStatus !== 'all' && order.status !== selectedStatus) return false
    if (selectedCarrier !== 'all' && order.carrier !== selectedCarrier) return false
    return true
  })

  // 计算统计数据
  const stats = {
    total: filteredOrders.length,
    delivered: filteredOrders.filter(o => o.status === 'delivered').length,
    inTransit: filteredOrders.filter(o => o.status === 'in_transit').length,
    exception: filteredOrders.filter(o => o.status === 'exception').length,
    pending: filteredOrders.filter(o => o.status === 'pending').length
  }

  const statusLabels = {
    'picked_up': '已揽收',
    'in_transit': '运输中',
    'out_for_delivery': '派送中',
    'delivered': '已送达',
    'exception': '异常',
    'pending': '待处理'
  }

  const statusColors = {
    'picked_up': 'text-green-600 bg-green-50',
    'in_transit': 'text-blue-600 bg-blue-50',
    'out_for_delivery': 'text-yellow-600 bg-yellow-50',
    'delivered': 'text-green-700 bg-green-100',
    'exception': 'text-red-600 bg-red-50',
    'pending': 'text-gray-600 bg-gray-50'
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'picked_up': return '📦'
      case 'in_transit': return '🚛'
      case 'out_for_delivery': return '🚚'
      case 'delivered': return '✅'
      case 'exception': return '⚠️'
      case 'pending': return '⏳'
      default: return '📋'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-xl border border-gray-200 w-96 max-h-[600px] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Package className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">Small Parcel</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Stats Summary */}
      <div className="p-4 border-b border-gray-200">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-sm text-gray-600">总订单</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{stats.delivered}</div>
            <div className="text-sm text-gray-600">已送达</div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-2 mt-3">
          <div className="text-center">
            <div className="text-lg font-semibold text-blue-600">{stats.inTransit}</div>
            <div className="text-xs text-gray-600">运输中</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-red-600">{stats.exception}</div>
            <div className="text-xs text-gray-600">异常</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-600">{stats.pending}</div>
            <div className="text-xs text-gray-600">待处理</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2 mb-3">
          <Filter className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">筛选</span>
        </div>
        
        <div className="space-y-2">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">所有状态</option>
            {Object.entries(statusLabels).map(([status, label]) => (
              <option key={status} value={status}>{label}</option>
            ))}
          </select>
          
          <select
            value={selectedCarrier}
            onChange={(e) => setSelectedCarrier(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">所有承运商</option>
            <option value="UPS">UPS</option>
            <option value="FedEx">FedEx</option>
            <option value="USPS">USPS</option>
            <option value="DHL">DHL</option>
          </select>
        </div>
      </div>

      {/* Orders List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <div className="space-y-3">
            {filteredOrders.slice(0, 10).map((order) => (
              <div
                key={order.id}
                className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => onOrderSelect?.(order.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{getStatusIcon(order.status)}</span>
                    <span className="font-medium text-gray-900 text-sm">
                      {order.trackingNumber.slice(-8)}
                    </span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    statusColors[order.status]
                  }`}>
                    {statusLabels[order.status]}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                  <div>
                    <div className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {order.origin.city}, {order.origin.state}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {order.destination.city}, {order.destination.state}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">{order.carrier}</span>
                  </div>
                  <div>
                    <span className="font-medium">${order.shippingCost}</span>
                  </div>
                </div>

                {order.exception && (
                  <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs">
                    <div className="flex items-center text-red-600">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      <span className="font-medium">{order.exception.type}</span>
                    </div>
                    <div className="text-red-700 mt-1">{order.exception.description}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {filteredOrders.length > 10 && (
            <div className="mt-4 text-center">
              <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                查看更多 ({filteredOrders.length - 10} 个订单)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>实时更新</span>
          </div>
          <div className="flex items-center space-x-1">
            <Eye className="w-4 h-4" />
            <span>显示 {Math.min(10, filteredOrders.length)} / {filteredOrders.length}</span>
          </div>
        </div>
      </div>
    </div>
  )
}