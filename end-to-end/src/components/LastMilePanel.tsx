import React from 'react'
import { X, MapPin, Truck, Clock, CheckCircle2, ExternalLink, ShoppingCart, Package } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { getSalesOrdersByIds } from '@/data/mockDataExtended'
import { mockLTLFTLShipments } from '@/data/mockOutbound'
import type { LastMileDelivery } from '@/types/outbound'
import { formatDate } from '@/lib/utils'
import { Link } from 'react-router-dom'

interface LastMilePanelProps {
  delivery: LastMileDelivery
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  onClose?: () => void
  onSalesOrderSelect?: (orderId: string) => void
  onTrackingClick?: (trackingNumber: string) => void
}

export function LastMilePanel({ delivery, position = 'top-left', onClose, onSalesOrderSelect, onTrackingClick }: LastMilePanelProps) {
  const associatedSalesOrders = delivery.salesOrderIds 
    ? getSalesOrdersByIds(delivery.salesOrderIds)
    : []
  
  const associatedLTLFTL = delivery.ltlftlShipmentId
    ? mockLTLFTLShipments.find(s => s.id === delivery.ltlftlShipmentId)
    : null

  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
  }

  return (
    <Card className={`absolute ${positionClasses[position]} z-30 shadow-2xl border-2 border-green-200 w-96 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col`}>
      <CardContent className="p-4 flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-green-600" />
            <div>
              <h3 className="text-sm font-bold text-gray-900">{delivery.deliveryNumber}</h3>
              <p className="text-xs text-gray-500">Last Mile Delivery</p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Status and Progress */}
        <div className="mb-4 space-y-2">
          <div className="flex items-center justify-between">
            <StatusBadge status={delivery.status} />
            {delivery.progress !== undefined && (
              <span className="text-sm font-semibold text-green-600">{delivery.progress}%</span>
            )}
          </div>
          {delivery.progress !== undefined && (
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${delivery.progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Carrier and Tracking */}
        <div className="mb-4 space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Carrier:</span>
            <span className="font-medium text-gray-900">{delivery.carrier}</span>
          </div>
          {delivery.trackingNumber && (
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Tracking:</span>
              <button
                onClick={() => {
                  if (onTrackingClick) {
                    onTrackingClick(delivery.trackingNumber!)
                  }
                }}
                className="font-mono text-xs text-green-600 hover:text-green-800 hover:underline"
              >
                {delivery.trackingNumber}
              </button>
            </div>
          )}
        </div>

        {/* Route Information */}
        <div className="mb-4 p-3 bg-green-50 rounded-lg space-y-2">
          <div className="flex items-start space-x-2">
            <MapPin className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <div className="text-xs text-gray-600 mb-1">Origin Hub</div>
              <div className="text-sm font-medium text-gray-900">{delivery.originHub.name}</div>
              <div className="text-xs text-gray-600">{delivery.originHub.city}, {delivery.originHub.state}</div>
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <MapPin className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <div className="text-xs text-gray-600 mb-1">Destination</div>
              <div className="text-sm font-medium text-gray-900">{delivery.destination.name}</div>
              <div className="text-xs text-gray-600">{delivery.destination.address}</div>
              <div className="text-xs text-gray-600">{delivery.destination.city}, {delivery.destination.state} {delivery.destination.zipCode}</div>
            </div>
          </div>
          {delivery.currentLocation && (
            <div className="flex items-start space-x-2 pt-2 border-t border-green-200">
              <Truck className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <div className="text-xs text-gray-600 mb-1">Current Location</div>
                <div className="text-sm font-medium text-yellow-600">{delivery.currentLocation.city}, {delivery.currentLocation.state}</div>
                {delivery.currentLocation.timestamp && (
                  <div className="text-xs text-gray-500">{formatDate(delivery.currentLocation.timestamp)}</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Delivery Details */}
        <div className="mb-4 grid grid-cols-2 gap-2 text-sm">
          {delivery.packages && (
            <div className="p-2 bg-gray-50 rounded">
              <div className="text-xs text-gray-600">Packages</div>
              <div className="text-lg font-bold text-gray-900">{delivery.packages}</div>
            </div>
          )}
          {delivery.weight && (
            <div className="p-2 bg-gray-50 rounded">
              <div className="text-xs text-gray-600">Weight</div>
              <div className="text-lg font-bold text-gray-900">{delivery.weight} lbs</div>
            </div>
          )}
          {delivery.driverName && (
            <div className="p-2 bg-gray-50 rounded">
              <div className="text-xs text-gray-600">Driver</div>
              <div className="text-sm font-medium text-gray-900">{delivery.driverName}</div>
            </div>
          )}
          {delivery.vehicleNumber && (
            <div className="p-2 bg-gray-50 rounded">
              <div className="text-xs text-gray-600">Vehicle</div>
              <div className="text-sm font-medium text-gray-900">{delivery.vehicleNumber}</div>
            </div>
          )}
        </div>

        {/* Associated LTL/FTL */}
        {associatedLTLFTL && (
          <div className="mb-4 p-2 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-1">
                <Truck className="w-3 h-3 text-blue-600" />
                <span className="text-xs font-medium text-gray-700">LTL/FTL Shipment</span>
              </div>
            </div>
            <div className="text-xs text-gray-900">{associatedLTLFTL.shipmentNumber}</div>
            <div className="text-[10px] text-gray-500">{associatedLTLFTL.originWarehouse.city} → {associatedLTLFTL.destinationHub?.city}</div>
          </div>
        )}

        {/* Timeline */}
        <div className="mb-4 space-y-2">
          <h4 className="text-xs font-semibold text-gray-700 mb-2">Timeline</h4>
          <div className="space-y-2">
            {delivery.status === 'In Transit' && (
              <div className="flex items-center space-x-2 text-xs">
                <Clock className="w-3 h-3 text-blue-600 animate-pulse" />
                <span className="text-gray-600">In Transit</span>
                {delivery.currentLocation?.timestamp && (
                  <span className="text-gray-500 ml-auto">{formatDate(delivery.currentLocation.timestamp)}</span>
                )}
              </div>
            )}
            {delivery.status === 'Out for Delivery' && (
              <div className="flex items-center space-x-2 text-xs">
                <Truck className="w-3 h-3 text-yellow-600 animate-pulse" />
                <span className="text-gray-600">Out for Delivery</span>
                {delivery.currentLocation?.timestamp && (
                  <span className="text-gray-500 ml-auto">{formatDate(delivery.currentLocation.timestamp)}</span>
                )}
              </div>
            )}
            {delivery.status === 'Delivered' && (
              <div className="flex items-center space-x-2 text-xs">
                <CheckCircle2 className="w-3 h-3 text-green-600" />
                <span className="text-gray-600">Delivered</span>
                {delivery.actualDelivery && (
                  <span className="text-gray-500 ml-auto">{formatDate(delivery.actualDelivery)}</span>
                )}
              </div>
            )}
            {delivery.estimatedDelivery && (
              <div className="flex items-center space-x-2 text-xs">
                <Clock className="w-3 h-3 text-gray-400" />
                <span className="text-gray-600">Estimated Delivery</span>
                <span className="text-gray-500 ml-auto">{formatDate(delivery.estimatedDelivery)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Associated Sales Orders */}
        {associatedSalesOrders.length > 0 && (
          <div className="mb-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-1">
                <ShoppingCart className="w-4 h-4 text-green-600" />
                <h4 className="text-xs font-semibold text-gray-700">
                  Associated Sales Orders ({associatedSalesOrders.length})
                </h4>
              </div>
            </div>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {associatedSalesOrders.map((order) => (
                <Link
                  key={order.id}
                  to={`/sales-orders/${order.id}`}
                  onClick={() => {
                    if (onSalesOrderSelect) {
                      onSalesOrderSelect(order.id)
                    }
                  }}
                  className="block p-2 bg-gray-50 rounded hover:bg-green-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="text-xs font-medium text-gray-900">{order.orderNumber}</div>
                      <div className="text-[10px] text-gray-500">{order.productName} × {order.quantity}</div>
                      <div className="text-[10px] text-gray-500">{order.customer?.name}</div>
                    </div>
                    <StatusBadge status={order.status} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto pt-3 border-t border-gray-200 space-y-2">
          <Link
            to={`/outbound/last-mile/${delivery.id}`}
            className="block w-full text-center px-3 py-2 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors"
          >
            View Full Details
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

