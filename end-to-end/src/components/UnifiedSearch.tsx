import React, { useState, useEffect } from 'react'
import { Search, X, Ship, Package, ShoppingCart, ExternalLink, MapPin, ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Link, useNavigate } from 'react-router-dom'
import { mockShipments, mockPOs } from '@/data/mockData'
import { mockSalesOrders } from '@/data/mockDataExtended'
import type { Shipment, PO } from '@/types'
import type { SalesOrder } from '@/types/scope1'

type TabType = 'shipment' | 'po' | 'sales'

interface UnifiedSearchProps {
  onShipmentSelect?: (shipmentId: string) => void
  onPOSelect?: (poId: string) => void
  onSalesOrderSelect?: (orderId: string) => void
}

export function UnifiedSearch({ onShipmentSelect, onPOSelect, onSalesOrderSelect }: UnifiedSearchProps) {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<TabType>('shipment')
  const [searchQuery, setSearchQuery] = useState('')

  // 搜索并过滤数据
  const searchInShipments = (query: string) => {
    const q = query.toLowerCase()
    return mockShipments
      .filter(s => !s.isCompleted)
      .filter(s => {
        if (!q) return true
        // 搜索 Shipment Number, Container, Vessel, MBL, HBL, PO Numbers
        const pos = s.poNumbers?.join(' ').toLowerCase() || ''
        return (
          s.shipmentNumber.toLowerCase().includes(q) ||
          s.containerNo.toLowerCase().includes(q) ||
          s.vessel.toLowerCase().includes(q) ||
          s.route.origin.toLowerCase().includes(q) ||
          s.route.destination.toLowerCase().includes(q) ||
          pos.includes(q) ||
          s.mbl?.toLowerCase().includes(q) ||
          s.hbl?.toLowerCase().includes(q)
        )
      })
  }

  const searchInPOs = (query: string) => {
    const q = query.toLowerCase()
    return mockPOs
      .filter(po => po.status === 'Confirmed' || po.status === 'Shipped' || po.status === 'Ready')
      .filter(po => {
        if (!q) return true
        return (
          po.poNumber.toLowerCase().includes(q) ||
          po.supplier.toLowerCase().includes(q) ||
          po.product?.toLowerCase().includes(q)
        )
      })
  }

  const searchInSalesOrders = (query: string) => {
    const q = query.toLowerCase()
    return mockSalesOrders
      .filter(so => so.status === 'Pending' || so.status === 'Processing')
      .filter(so => {
        if (!q) return true
        return (
          so.orderNumber.toLowerCase().includes(q) ||
          so.sku.toLowerCase().includes(q) ||
          so.productName.toLowerCase().includes(q) ||
          so.platform.toLowerCase().includes(q)
        )
      })
  }

  const filteredShipments = searchInShipments(searchQuery).slice(0, 5)
  const filteredPOs = searchInPOs(searchQuery).slice(0, 5)
  const filteredSalesOrders = searchInSalesOrders(searchQuery).slice(0, 5)

  // 智能搜索：自动切换Tab并触发选择
  useEffect(() => {
    if (searchQuery.trim()) {
      const query = searchQuery.toUpperCase()
      
      // 检查是否精确匹配某个 Shipment
      const shipment = mockShipments.find(s => 
        s.shipmentNumber.toUpperCase() === query ||
        s.containerNo.toUpperCase() === query ||
        s.mbl?.toUpperCase() === query ||
        s.hbl?.toUpperCase() === query ||
        s.poNumbers?.some(po => po.toUpperCase() === query)
      )
      
      if (shipment) {
        setActiveTab('shipment')
        // 自动触发地图显示
        setTimeout(() => {
          handleShipmentMapClick(shipment.id)
        }, 100)
        return
      }

      // 检查是否精确匹配某个 PO
      const po = mockPOs.find(p => p.poNumber.toUpperCase() === query)
      if (po) {
        setActiveTab('po')
        return
      }

      // 检查是否精确匹配某个 Sales Order
      const so = mockSalesOrders.find(s => s.orderNumber.toUpperCase() === query)
      if (so) {
        setActiveTab('sales')
        return
      }
    }
  }, [searchQuery])

  const handleShipmentMapClick = (shipmentId: string) => {
    onShipmentSelect?.(shipmentId)
    setIsOpen(false)
  }

  const handlePOMapClick = (poId: string) => {
    onPOSelect?.(poId)
    setIsOpen(false)
  }

  const handleSalesOrderMapClick = (orderId: string) => {
    onSalesOrderSelect?.(orderId)
    setIsOpen(false)
  }

  const getStatusColor = (status: string) => {
    if (status.includes('Delay') || status.includes('Hold')) return 'text-red-600 bg-red-50'
    if (status.includes('Transit') || status.includes('Processing')) return 'text-blue-600 bg-blue-50'
    if (status.includes('Completed') || status.includes('Shipped')) return 'text-green-600 bg-green-50'
    return 'text-gray-600 bg-gray-50'
  }

  return (
    <div className="relative">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search Shipments, POs, Sales Orders, MBL, Container, Tracking#, Load#..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          className="w-full pl-10 pr-10 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
        />
        {(searchQuery || isOpen) && (
          <button
            onClick={() => {
              setSearchQuery('')
              setIsOpen(false)
            }}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Dropdown Panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown Content */}
          <Card className="absolute top-full left-0 right-0 mt-2 z-50 shadow-2xl w-full">
            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab('shipment')}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === 'shipment'
                    ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Ship className="w-4 h-4" />
                  <span>Shipments</span>
                  <Badge variant="outline" className="text-xs">{filteredShipments.length}</Badge>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('po')}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === 'po'
                    ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Package className="w-4 h-4" />
                  <span>Purchase Orders</span>
                  <Badge variant="outline" className="text-xs">{filteredPOs.length}</Badge>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('sales')}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === 'sales'
                    ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  <span>Sales Orders</span>
                  <Badge variant="outline" className="text-xs">{filteredSalesOrders.length}</Badge>
                </div>
              </button>
            </div>

            {/* Content Area */}
            <div className="max-h-80 overflow-y-auto">
              {/* Shipment Tab */}
              {activeTab === 'shipment' && (
                <div className="p-2">
                  {filteredShipments.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Ship className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                      <p>No shipments found</p>
                    </div>
                  ) : (
                    <>
                      {filteredShipments.map((shipment) => (
                        <div
                          key={shipment.id}
                          className="mb-2 p-3 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2 flex-1">
                              <Ship className="w-4 h-4 text-blue-600 flex-shrink-0" />
                              <span className="font-semibold text-gray-900">{shipment.shipmentNumber}</span>
                              {shipment.isDelayed && (
                                <Badge className="bg-red-100 text-red-700 text-xs">Delayed</Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleShipmentMapClick(shipment.id)}
                                className="p-1.5 hover:bg-purple-100 rounded transition-colors"
                                title="Show on Map"
                              >
                                <MapPin className="w-4 h-4 text-purple-600" />
                              </button>
                              <Link
                                to={`/shipments/${shipment.id.replace('ship-', '')}`}
                                onClick={() => setIsOpen(false)}
                                className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                                title="View Details"
                              >
                                <ExternalLink className="w-4 h-4 text-blue-600" />
                              </Link>
                            </div>
                          </div>
                          <div className="ml-6 space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Container:</span>
                              <span className="font-mono text-gray-900">{shipment.containerNo}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Route:</span>
                              <span className="text-gray-900">{shipment.route.origin.split(',')[0]} → {shipment.route.destination.split(',')[0]}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Status:</span>
                              <span className={`text-xs px-2 py-0.5 rounded ${getStatusColor(shipment.currentStatus)}`}>
                                {shipment.currentStatus}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">ETA:</span>
                              <span className="text-gray-900">{new Date(shipment.route.eta).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                      <Link
                        to="/shipments"
                        onClick={() => setIsOpen(false)}
                        className="block w-full p-3 text-center text-sm text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-colors font-medium"
                      >
                        View All Shipments <ChevronRight className="w-4 h-4 inline" />
                      </Link>
                    </>
                  )}
                </div>
              )}

              {/* PO Tab */}
              {activeTab === 'po' && (
                <div className="p-2">
                  {filteredPOs.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Package className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                      <p>No purchase orders found</p>
                    </div>
                  ) : (
                    <>
                      {filteredPOs.map((po) => (
                        <div
                          key={po.id}
                          className="mb-2 p-3 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2 flex-1">
                              <Package className="w-4 h-4 text-green-600 flex-shrink-0" />
                              <span className="font-semibold text-gray-900">{po.poNumber}</span>
                              <Badge className={`text-xs ${
                                po.status === 'Shipped' ? 'bg-green-100 text-green-700' :
                                po.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' :
                                'bg-yellow-100 text-yellow-700'
                              }`}>
                                {po.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handlePOMapClick(po.id)}
                                className="p-1.5 hover:bg-purple-100 rounded transition-colors"
                                title="Show on Map"
                              >
                                <MapPin className="w-4 h-4 text-purple-600" />
                              </button>
                              <Link
                                to={`/pos/${po.id}`}
                                onClick={() => setIsOpen(false)}
                                className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                                title="View Details"
                              >
                                <ExternalLink className="w-4 h-4 text-blue-600" />
                              </Link>
                            </div>
                          </div>
                          <div className="ml-6 space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Supplier:</span>
                              <span className="text-gray-900">{po.supplier}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Quantity:</span>
                              <span className="text-gray-900">{po.quantity.toLocaleString()} units</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Value:</span>
                              <span className="text-gray-900">${po.totalValue.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">ETA:</span>
                              <span className="text-gray-900">{new Date(po.eta).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                      <Link
                        to="/pos"
                        onClick={() => setIsOpen(false)}
                        className="block w-full p-3 text-center text-sm text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-colors font-medium"
                      >
                        View All Purchase Orders <ChevronRight className="w-4 h-4 inline" />
                      </Link>
                    </>
                  )}
                </div>
              )}

              {/* Sales Order Tab */}
              {activeTab === 'sales' && (
                <div className="p-2">
                  {filteredSalesOrders.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <ShoppingCart className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                      <p>No sales orders found</p>
                    </div>
                  ) : (
                    <>
                      {filteredSalesOrders.map((order) => (
                        <div
                          key={order.id}
                          className="mb-2 p-3 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2 flex-1">
                              <ShoppingCart className="w-4 h-4 text-orange-600 flex-shrink-0" />
                              <span className="font-semibold text-gray-900">{order.orderNumber}</span>
                              <Badge className={`text-xs ${
                                order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                                order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-gray-100 text-gray-700'
                              }`}>
                                {order.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleSalesOrderMapClick(order.id)}
                                className="p-1.5 hover:bg-purple-100 rounded transition-colors"
                                title="Show on Map"
                              >
                                <MapPin className="w-4 h-4 text-purple-600" />
                              </button>
                              <Link
                                to="/marketplace"
                                onClick={() => setIsOpen(false)}
                                className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                                title="View in Marketplace"
                              >
                                <ExternalLink className="w-4 h-4 text-blue-600" />
                              </Link>
                            </div>
                          </div>
                          <div className="ml-6 space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Platform:</span>
                              <span className="text-gray-900">{order.platform}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">SKU:</span>
                              <span className="font-mono text-xs text-gray-900">{order.sku}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Product:</span>
                              <span className="text-gray-900 truncate max-w-xs">{order.productName}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Quantity:</span>
                              <span className="text-gray-900">{order.quantity} units</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Ship Date:</span>
                              <span className="text-gray-900">{new Date(order.expectedShipDate).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                      <Link
                        to="/marketplace"
                        onClick={() => setIsOpen(false)}
                        className="block w-full p-3 text-center text-sm text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-colors font-medium"
                      >
                        View All Sales Orders <ChevronRight className="w-4 h-4 inline" />
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </Card>
        </>
      )}
    </div>
  )
}
