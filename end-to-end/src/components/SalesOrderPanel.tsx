import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/Button'
import { X, ExternalLink, MapPin, ShoppingCart, Truck, Package, Calendar, Clock, User, Store, Ship, ArrowRight, CheckCircle2 } from 'lucide-react'
import type { SalesOrder } from '@/types/scope1'
import { formatDate } from '@/lib/utils'
import { mockLTLFTLShipments, mockLastMileDeliveries } from '@/data/mockOutbound'

interface SalesOrderPanelProps {
  order: SalesOrder
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  onClose: () => void
  onViewShipment?: (shipmentId: string) => void
  onTrackingClick?: (trackingNumber: string, shipmentIndex?: number) => void
}

const platformIcons = {
  'Amazon US': Store,
  'Amazon EU': Store,
  'Shopify': ShoppingCart,
  'eBay': ShoppingCart,
  'Walmart': Store,
}

export function SalesOrderPanel({ order, position = 'top-left', onClose, onViewShipment, onTrackingClick }: SalesOrderPanelProps) {
  // 判断是否已出库（Shipped 或 Delivered）
  const isShipped = order.status === 'Shipped' || order.status === 'Delivered'
  // 支持多个 shipment：优先使用 lastMileShipments 数组，如果没有则使用单个 lastMileShipment
  const shipments = order.lastMileShipments || (order.lastMileShipment ? [order.lastMileShipment] : [])
  const hasShipment = isShipped && shipments.length > 0
  
  const [activeTab, setActiveTab] = useState<'summary' | 'shipping' | 'shipment' | 'outbound'>('summary')
  const [selectedShipmentIndex, setSelectedShipmentIndex] = useState<number>(0) // 选中的 shipment 索引
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['summary']))

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(section)) {
      newExpanded.delete(section)
    } else {
      newExpanded.add(section)
    }
    setExpandedSections(newExpanded)
  }

  const PlatformIcon = platformIcons[order.platform] || ShoppingCart

  return (
    <Card className={`w-96 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col shadow-2xl`}>
      <CardHeader className="pb-3 border-b border-gray-200">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <PlatformIcon className={`w-5 h-5 ${
                order.platform.includes('Amazon') ? 'text-orange-600' :
                order.platform === 'Shopify' ? 'text-green-600' :
                order.platform === 'eBay' ? 'text-blue-600' :
                'text-gray-600'
              }`} />
              <h3 className="text-lg font-bold text-gray-900">{order.orderNumber}</h3>
            </div>
            <p className="text-sm text-gray-600">{order.platform}</p>
          </div>
          <div className="flex items-center space-x-2">
            <Link to={`/marketplace/${order.id}`}>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <ExternalLink className="w-4 h-4" />
              </Button>
            </Link>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="flex items-center space-x-2 mt-2">
          <StatusBadge status={order.status} />
          {order.eta && (
            <span className="text-xs text-gray-500">ETA: {formatDate(order.eta)}</span>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-4">
        {/* Tabs */}
        <div className="flex space-x-1 mb-4 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('summary')}
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              activeTab === 'summary'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Summary
          </button>
          <button
            onClick={() => setActiveTab('shipping')}
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              activeTab === 'shipping'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Shipping Request
          </button>
          {hasShipment && (
            <button
              onClick={() => setActiveTab('shipment')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                activeTab === 'shipment'
                  ? 'text-green-600 border-b-2 border-green-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Shipment
            </button>
          )}
          {(order.outboundLTLFTLId || order.outboundLastMileId) && (
            <button
              onClick={() => setActiveTab('outbound')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                activeTab === 'outbound'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Outbound Tracking
            </button>
          )}
        </div>

        {/* Summary Tab */}
        {activeTab === 'summary' && (
          <div className="space-y-4">
            {/* Order Info */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Order Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Product:</span>
                  <span className="font-medium text-gray-900">{order.productName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">SKU:</span>
                  <span className="font-medium text-gray-900 font-mono">{order.sku}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantity:</span>
                  <span className="font-medium text-gray-900">{order.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Unit Price:</span>
                  <span className="font-medium text-gray-900">${order.unitPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Amount:</span>
                  <span className="font-bold text-gray-900">${order.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Order Date:</span>
                  <span className="font-medium text-gray-900">{formatDate(order.orderDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fulfillment:</span>
                  <span className="font-medium text-gray-900">{order.fulfillmentMethod}</span>
                </div>
              </div>
            </div>

            {/* Customer Info */}
            {order.customer && (
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>Customer</span>
                </h4>
                <div className="space-y-1 text-sm">
                  <div className="text-gray-900 font-medium">{order.customer.name}</div>
                  <div className="text-gray-600 text-xs">{order.customer.address}</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Shipping Request Tab */}
        {activeTab === 'shipping' && (
          <div className="space-y-4">
            {/* Shipping Request Info */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                <Truck className="w-4 h-4" />
                <span>Shipping Request</span>
              </h4>
              <div className="space-y-2 text-sm">
                {order.warehouseLocation && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Warehouse:</span>
                    <span className="font-medium text-gray-900">{order.warehouseLocation}</span>
                  </div>
                )}
                {order.carrier && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Carrier:</span>
                    <span className="font-medium text-gray-900">{order.carrier}</span>
                  </div>
                )}
                {order.expectedShipDate && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Expected Ship:</span>
                    <span className="font-medium text-gray-900">{formatDate(order.expectedShipDate)}</span>
                  </div>
                )}
                {order.actualShipDate && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Actual Ship:</span>
                    <span className="font-medium text-gray-900">{formatDate(order.actualShipDate)}</span>
                  </div>
                )}
                {order.eta && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">ETA:</span>
                    <span className="font-medium text-gray-900">{formatDate(order.eta)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Shipment Tab - 尾程派送 */}
        {activeTab === 'shipment' && hasShipment && shipments.length > 0 && (
          <div className="space-y-4">
            {/* Header with Shipment Count */}
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <Ship className="w-4 h-4" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Last Mile Delivery</h4>
                  <p className="text-xs text-gray-500">US Domestic Shipping</p>
                </div>
              </div>
              {shipments.length > 1 && (
                <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded font-medium">
                  {shipments.length} Shipments
                </span>
              )}
            </div>

            {/* Multiple Shipments: Tab or List View */}
            {shipments.length > 1 ? (
              <>
                {/* Shipment Selection Tabs */}
                <div className="flex space-x-1 mb-4 border-b border-gray-200 overflow-x-auto">
                  {shipments.map((shipment, index) => (
                    <button
                      key={shipment.id}
                      onClick={() => setSelectedShipmentIndex(index)}
                      className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                        selectedShipmentIndex === index
                          ? 'text-green-600 border-b-2 border-green-600'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Shipment {index + 1}
                    </button>
                  ))}
                </div>

                {/* Selected Shipment Details */}
                {shipments[selectedShipmentIndex] && (() => {
                  const shipment = shipments[selectedShipmentIndex]
                  return (
                    <div className="space-y-4">
                      {/* Shipment Info Card */}
                      <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Shipment Number:</span>
                            <span className="font-medium text-gray-900 font-mono">{shipment.shipmentNumber}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Carrier:</span>
                            <span className="font-medium text-gray-900">{shipment.carrier}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Status:</span>
                            <StatusBadge status={shipment.status} />
                          </div>
                        </div>
                      </div>

                      {/* Tracking Number with Progress */}
                      {shipment.trackingNumber && (
                        <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <Truck className="w-4 h-4 text-green-600" />
                              <span className="text-gray-600 font-medium">Tracking Number:</span>
                            </div>
                            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded font-medium">
                              Active
                            </span>
                          </div>
                          <button
                            onClick={() => onTrackingClick?.(shipment.trackingNumber!, selectedShipmentIndex)}
                            className="w-full font-mono text-sm font-bold text-gray-900 bg-white px-3 py-2 rounded border border-green-300 hover:bg-green-50 hover:border-green-400 transition-colors text-left cursor-pointer"
                          >
                            {shipment.trackingNumber}
                          </button>
                          {shipment.progress !== undefined && (
                            <div className="mt-3">
                              <div className="flex justify-between mb-2">
                                <span className="text-xs text-gray-600">Delivery Progress</span>
                                <span className="text-xs font-medium text-green-600">{shipment.progress}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-green-600 h-2 rounded-full transition-all duration-500" 
                                  style={{ width: `${shipment.progress}%` }}
                                ></div>
                              </div>
                            </div>
                          )}
                          <p className="text-xs text-green-600 mt-2 flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>Click tracking number to view route on map</span>
                          </p>
                        </div>
                      )}

                      {/* Current Location */}
                      {shipment.currentLocation && (
                        <div>
                          <h5 className="text-xs font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                            <MapPin className="w-3 h-3" />
                            <span>Current Location</span>
                          </h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center space-x-2">
                              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                              <div>
                                <span className="font-medium text-orange-600">
                                  {shipment.currentLocation.city}, {shipment.currentLocation.country}
                                </span>
                                {shipment.currentLocation.state && (
                                  <span className="text-xs text-gray-500 ml-2">({shipment.currentLocation.state})</span>
                                )}
                              </div>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              In transit to destination
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Route Info */}
                      {order.destinationLocation && (
                        <div>
                          <h5 className="text-xs font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                            <MapPin className="w-3 h-3" />
                            <span>Delivery Route</span>
                          </h5>
                          <div className="space-y-2 text-sm">
                            {shipment.currentLocation && (
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                                <div>
                                  <span className="text-gray-600">Current: </span>
                                  <span className="font-medium text-orange-600">
                                    {shipment.currentLocation.city}, {shipment.currentLocation.country}
                                  </span>
                                </div>
                              </div>
                            )}
                            <div className="flex items-center space-x-2">
                              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                              <div>
                                <span className="text-gray-600">Destination: </span>
                                <span className="font-medium text-gray-900">
                                  {order.destinationLocation.city}, {order.destinationLocation.country}
                                </span>
                                {order.customer && (
                                  <span className="text-xs text-gray-500 ml-2">({order.customer.name})</span>
                                )}
                              </div>
                            </div>
                            <p className="text-xs text-green-600 mt-2 flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>Route displayed on map</span>
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Note: This is domestic shipping, not international shipment */}
                      <div className="pt-3 border-t border-gray-200">
                        <p className="text-xs text-gray-500 text-center">
                          <MapPin className="w-3 h-3 inline mr-1" />
                          US Domestic Last Mile Delivery
                        </p>
                      </div>
                    </div>
                  )
                })()}
              </>
            ) : (
              /* Single Shipment View */
              shipments[0] && (() => {
                const shipment = shipments[0]
                return (
                  <div className="space-y-4">
                    {/* Shipment Info */}
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Shipment Number:</span>
                        <span className="font-medium text-gray-900 font-mono">{shipment.shipmentNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Carrier:</span>
                        <span className="font-medium text-gray-900">{shipment.carrier}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <StatusBadge status={shipment.status} />
                      </div>
                    </div>

                    {/* Tracking Number with Progress */}
                    {shipment.trackingNumber && (
                      <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Truck className="w-4 h-4 text-green-600" />
                            <span className="text-gray-600 font-medium">Tracking Number:</span>
                          </div>
                          <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded font-medium">
                            Active
                          </span>
                        </div>
                        <button
                          onClick={() => onTrackingClick?.(shipment.trackingNumber!, 0)}
                          className="w-full font-mono text-sm font-bold text-gray-900 bg-white px-3 py-2 rounded border border-green-300 hover:bg-green-50 hover:border-green-400 transition-colors text-left cursor-pointer"
                        >
                          {shipment.trackingNumber}
                        </button>
                        {shipment.progress !== undefined && (
                          <div className="mt-3">
                            <div className="flex justify-between mb-2">
                              <span className="text-xs text-gray-600">Delivery Progress</span>
                              <span className="text-xs font-medium text-green-600">{shipment.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-green-600 h-2 rounded-full transition-all duration-500" 
                                style={{ width: `${shipment.progress}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                        <p className="text-xs text-green-600 mt-2 flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>Click tracking number to view route on map</span>
                        </p>
                      </div>
                    )}

                    {/* Current Location */}
                    {shipment.currentLocation && (
                      <div>
                        <h5 className="text-xs font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                          <MapPin className="w-3 h-3" />
                          <span>Current Location</span>
                        </h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                            <div>
                              <span className="font-medium text-orange-600">
                                {shipment.currentLocation.city}, {shipment.currentLocation.country}
                              </span>
                              {shipment.currentLocation.state && (
                                <span className="text-xs text-gray-500 ml-2">({shipment.currentLocation.state})</span>
                              )}
                            </div>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            In transit to destination
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Route Info */}
                    {order.destinationLocation && (
                      <div>
                        <h5 className="text-xs font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                          <MapPin className="w-3 h-3" />
                          <span>Delivery Route</span>
                        </h5>
                        <div className="space-y-2 text-sm">
                          {shipment.currentLocation && (
                            <div className="flex items-center space-x-2">
                              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                              <div>
                                <span className="text-gray-600">Current: </span>
                                <span className="font-medium text-orange-600">
                                  {shipment.currentLocation.city}, {shipment.currentLocation.country}
                                </span>
                              </div>
                            </div>
                          )}
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            <div>
                              <span className="text-gray-600">Destination: </span>
                              <span className="font-medium text-gray-900">
                                {order.destinationLocation.city}, {order.destinationLocation.country}
                              </span>
                              {order.customer && (
                                <span className="text-xs text-gray-500 ml-2">({order.customer.name})</span>
                              )}
                            </div>
                          </div>
                          <p className="text-xs text-green-600 mt-2 flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>Route displayed on map</span>
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Note: This is domestic shipping, not international shipment */}
                    <div className="pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-500 text-center">
                        <MapPin className="w-3 h-3 inline mr-1" />
                        US Domestic Last Mile Delivery
                      </p>
                    </div>
                  </div>
                )
              })()
            )}
          </div>
        )}

        {/* Outbound Tracking Tab */}
        {activeTab === 'outbound' && (order.outboundLTLFTLId || order.outboundLastMileId) && (
          <div className="space-y-4">
            {/* Outbound Tracking Status */}
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-semibold text-gray-900">Outbound Tracking Status</h4>
                <StatusBadge status={order.status === 'Delivered' ? 'Delivered' : 'In Transit'} />
              </div>
              {order.outboundDate && (
                <div className="text-xs text-gray-600">
                  Outbound Date: {formatDate(order.outboundDate)}
                </div>
              )}
            </div>

            {/* LTL/FTL Shipment */}
            {order.outboundLTLFTLId && (() => {
              const ltlftl = mockLTLFTLShipments.find(s => s.id === order.outboundLTLFTLId)
              if (!ltlftl) return null
              
              return (
                <div className="p-3 border border-blue-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Truck className="w-4 h-4 text-blue-600" />
                      <h5 className="text-sm font-semibold text-gray-900">LTL/FTL Shipment</h5>
                    </div>
                    <StatusBadge status={ltlftl.status} />
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Shipment Number:</span>
                      <span className="font-medium text-gray-900">{ltlftl.shipmentNumber}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        ltlftl.type === 'LTL' ? 'bg-blue-100 text-blue-700' : 'bg-blue-200 text-blue-800'
                      }`}>
                        {ltlftl.type}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Carrier:</span>
                      <span className="font-medium text-gray-900">{ltlftl.carrier}</span>
                    </div>
                    {ltlftl.proNumber && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">PRO Number:</span>
                        <span className="font-mono text-xs text-gray-900">{ltlftl.proNumber}</span>
                      </div>
                    )}
                    <div className="pt-2 border-t border-gray-200">
                      <div className="flex items-center space-x-2 mb-1">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-700">
                          {ltlftl.originWarehouse.city} → {ltlftl.destinationHub?.city || 'TBD'}
                        </span>
                      </div>
                      {ltlftl.currentLocation && (
                        <div className="flex items-center space-x-2 text-orange-600">
                          <Truck className="w-3 h-3" />
                          <span className="text-xs">Current: {ltlftl.currentLocation.city}, {ltlftl.currentLocation.state}</span>
                        </div>
                      )}
                      {ltlftl.progress !== undefined && (
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium text-blue-600">{ltlftl.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div
                              className="bg-blue-600 h-1.5 rounded-full transition-all"
                              style={{ width: `${ltlftl.progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                    <Link
                      to={`/outbound/ltl-ftl/${ltlftl.id}`}
                      className="block mt-2 text-center px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700 transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              )
            })()}

            {/* Last Mile Delivery */}
            {order.outboundLastMileId && (() => {
              const lastMile = mockLastMileDeliveries.find(d => d.id === order.outboundLastMileId)
              if (!lastMile) return null
              
              return (
                <div className="p-3 border border-green-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-green-600" />
                      <h5 className="text-sm font-semibold text-gray-900">Last Mile Delivery</h5>
                    </div>
                    <StatusBadge status={lastMile.status} />
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Delivery Number:</span>
                      <span className="font-medium text-gray-900">{lastMile.deliveryNumber}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Carrier:</span>
                      <span className="font-medium text-gray-900">{lastMile.carrier}</span>
                    </div>
                    {lastMile.trackingNumber && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Tracking:</span>
                        <button
                          onClick={() => {
                            if (onTrackingClick) {
                              onTrackingClick(lastMile.trackingNumber!)
                            }
                          }}
                          className="font-mono text-xs text-green-600 hover:text-green-800 hover:underline"
                        >
                          {lastMile.trackingNumber}
                        </button>
                      </div>
                    )}
                    <div className="pt-2 border-t border-gray-200">
                      <div className="flex items-center space-x-2 mb-1">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-700">
                          {lastMile.originHub.city} → {lastMile.destination.city}
                        </span>
                      </div>
                      {lastMile.currentLocation && (
                        <div className="flex items-center space-x-2 text-yellow-600">
                          <Truck className="w-3 h-3" />
                          <span className="text-xs">Current: {lastMile.currentLocation.city}, {lastMile.currentLocation.state}</span>
                        </div>
                      )}
                      {lastMile.progress !== undefined && (
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium text-green-600">{lastMile.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div
                              className="bg-green-600 h-1.5 rounded-full transition-all"
                              style={{ width: `${lastMile.progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                    {lastMile.driverName && (
                      <div className="text-xs text-gray-600">
                        Driver: {lastMile.driverName} • Vehicle: {lastMile.vehicleNumber}
                      </div>
                    )}
                    <Link
                      to={`/outbound/last-mile/${lastMile.id}`}
                      className="block mt-2 text-center px-3 py-1.5 bg-green-600 text-white text-xs font-medium rounded hover:bg-green-700 transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              )
            })()}

            {/* Timeline */}
            <div className="p-3 bg-gray-50 rounded-lg">
              <h5 className="text-xs font-semibold text-gray-700 mb-2">Timeline</h5>
              <div className="space-y-2 text-xs">
                {order.outboundDate && (
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3 h-3 text-green-600" />
                    <span className="text-gray-600">Outbound from Warehouse</span>
                    <span className="text-gray-500 ml-auto">{formatDate(order.outboundDate)}</span>
                  </div>
                )}
                {order.outboundLTLFTLId && (() => {
                  const ltlftl = mockLTLFTLShipments.find(s => s.id === order.outboundLTLFTLId)
                  if (!ltlftl) return null
                  
                  return (
                    <>
                      {ltlftl.status === 'In Transit' && (
                        <div className="flex items-center space-x-2">
                          <Clock className="w-3 h-3 text-orange-600 animate-pulse" />
                          <span className="text-gray-600">LTL/FTL In Transit</span>
                          {ltlftl.currentLocation?.timestamp && (
                            <span className="text-gray-500 ml-auto">{formatDate(ltlftl.currentLocation.timestamp)}</span>
                          )}
                        </div>
                      )}
                      {ltlftl.status === 'At Hub' && (
                        <div className="flex items-center space-x-2">
                          <CheckCircle2 className="w-3 h-3 text-green-600" />
                          <span className="text-gray-600">Arrived at Distribution Hub</span>
                          {ltlftl.actualArrival && (
                            <span className="text-gray-500 ml-auto">{formatDate(ltlftl.actualArrival)}</span>
                          )}
                        </div>
                      )}
                    </>
                  )
                })()}
                {order.outboundLastMileId && (() => {
                  const lastMile = mockLastMileDeliveries.find(d => d.id === order.outboundLastMileId)
                  if (!lastMile) return null
                  
                  return (
                    <>
                      {lastMile.status === 'Out for Delivery' && (
                        <div className="flex items-center space-x-2">
                          <Truck className="w-3 h-3 text-yellow-600 animate-pulse" />
                          <span className="text-gray-600">Out for Delivery</span>
                          {lastMile.currentLocation?.timestamp && (
                            <span className="text-gray-500 ml-auto">{formatDate(lastMile.currentLocation.timestamp)}</span>
                          )}
                        </div>
                      )}
                      {lastMile.status === 'Delivered' && (
                        <div className="flex items-center space-x-2">
                          <CheckCircle2 className="w-3 h-3 text-green-600" />
                          <span className="text-gray-600">Delivered</span>
                          {lastMile.actualDelivery && (
                            <span className="text-gray-500 ml-auto">{formatDate(lastMile.actualDelivery)}</span>
                          )}
                        </div>
                      )}
                    </>
                  )
                })()}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

