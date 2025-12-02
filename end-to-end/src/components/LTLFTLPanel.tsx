import React from 'react'
import { X, Truck, MapPin, Package, Clock, CheckCircle2, ExternalLink, ShoppingCart } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { getSalesOrdersByIds } from '@/data/mockDataExtended'
import type { LTLFTLShipment } from '@/types/outbound'
import { formatDate } from '@/lib/utils'
import { Link } from 'react-router-dom'

interface LTLFTLPanelProps {
  shipment: LTLFTLShipment
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  onClose?: () => void
  onSalesOrderSelect?: (orderId: string) => void
}

export function LTLFTLPanel({ shipment, position = 'top-left', onClose, onSalesOrderSelect }: LTLFTLPanelProps) {
  const associatedSalesOrders = shipment.salesOrderIds 
    ? getSalesOrdersByIds(shipment.salesOrderIds)
    : []

  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
  }

  return (
    <Card className={`absolute ${positionClasses[position]} z-30 shadow-2xl border-2 border-blue-200 w-96 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col`}>
      <CardContent className="p-4 flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="text-sm font-bold text-gray-900">{shipment.shipmentNumber}</h3>
              <p className="text-xs text-gray-500">{shipment.type} Shipment</p>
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
            <StatusBadge status={shipment.status} />
            {shipment.progress !== undefined && (
              <span className="text-sm font-semibold text-blue-600">{shipment.progress}%</span>
            )}
          </div>
          {shipment.progress !== undefined && (
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${shipment.progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Carrier and PRO Number */}
        <div className="mb-4 space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Carrier:</span>
            <span className="font-medium text-gray-900">{shipment.carrier}</span>
          </div>
          {shipment.proNumber && (
            <div className="flex items-center justify-between">
              <span className="text-gray-600">PRO Number:</span>
              <span className="font-mono text-xs text-gray-900">{shipment.proNumber}</span>
            </div>
          )}
        </div>

        {/* Route Information */}
        <div className="mb-4 p-3 bg-blue-50 rounded-lg space-y-2">
          <div className="flex items-start space-x-2">
            <MapPin className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <div className="text-xs text-gray-600 mb-1">Origin</div>
              <div className="text-sm font-medium text-gray-900">{shipment.originWarehouse.name}</div>
              <div className="text-xs text-gray-600">{shipment.originWarehouse.city}, {shipment.originWarehouse.state}</div>
            </div>
          </div>
          {shipment.destinationHub && (
            <div className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <div className="text-xs text-gray-600 mb-1">Destination Hub</div>
                <div className="text-sm font-medium text-gray-900">{shipment.destinationHub.name}</div>
                <div className="text-xs text-gray-600">{shipment.destinationHub.city}, {shipment.destinationHub.state}</div>
              </div>
            </div>
          )}
          {shipment.currentLocation && (
            <div className="flex items-start space-x-2 pt-2 border-t border-blue-200">
              <Truck className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <div className="text-xs text-gray-600 mb-1">Current Location</div>
                <div className="text-sm font-medium text-orange-600">{shipment.currentLocation.city}, {shipment.currentLocation.state}</div>
                {shipment.currentLocation.timestamp && (
                  <div className="text-xs text-gray-500">{formatDate(shipment.currentLocation.timestamp)}</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Shipment Details */}
        <div className="mb-4 grid grid-cols-2 gap-2 text-sm">
          {shipment.pallets && (
            <div className="p-2 bg-gray-50 rounded">
              <div className="text-xs text-gray-600">Pallets</div>
              <div className="text-lg font-bold text-gray-900">{shipment.pallets}</div>
            </div>
          )}
          {shipment.weight && (
            <div className="p-2 bg-gray-50 rounded">
              <div className="text-xs text-gray-600">Weight</div>
              <div className="text-lg font-bold text-gray-900">{shipment.weight.toLocaleString()} lbs</div>
            </div>
          )}
          {shipment.volume && (
            <div className="p-2 bg-gray-50 rounded">
              <div className="text-xs text-gray-600">Volume</div>
              <div className="text-lg font-bold text-gray-900">{shipment.volume} ft³</div>
            </div>
          )}
          {shipment.totalPackages && (
            <div className="p-2 bg-gray-50 rounded">
              <div className="text-xs text-gray-600">Packages</div>
              <div className="text-lg font-bold text-gray-900">{shipment.totalPackages}</div>
            </div>
          )}
        </div>

        {/* Timeline */}
        <div className="mb-4 space-y-2">
          <h4 className="text-xs font-semibold text-gray-700 mb-2">Timeline</h4>
          <div className="space-y-2">
            {shipment.outboundDate && (
              <div className="flex items-center space-x-2 text-xs">
                <CheckCircle2 className="w-3 h-3 text-green-600" />
                <span className="text-gray-600">Outbound from Warehouse</span>
                <span className="text-gray-500 ml-auto">{formatDate(shipment.outboundDate)}</span>
              </div>
            )}
            {shipment.status === 'In Transit' && (
              <div className="flex items-center space-x-2 text-xs">
                <Clock className="w-3 h-3 text-orange-600 animate-pulse" />
                <span className="text-gray-600">In Transit</span>
                {shipment.currentLocation?.timestamp && (
                  <span className="text-gray-500 ml-auto">{formatDate(shipment.currentLocation.timestamp)}</span>
                )}
              </div>
            )}
            {shipment.status === 'At Hub' && (
              <div className="flex items-center space-x-2 text-xs">
                <CheckCircle2 className="w-3 h-3 text-green-600" />
                <span className="text-gray-600">Arrived at Hub</span>
                {shipment.actualArrival && (
                  <span className="text-gray-500 ml-auto">{formatDate(shipment.actualArrival)}</span>
                )}
              </div>
            )}
            {shipment.estimatedArrival && (
              <div className="flex items-center space-x-2 text-xs">
                <Clock className="w-3 h-3 text-gray-400" />
                <span className="text-gray-600">Estimated Arrival</span>
                <span className="text-gray-500 ml-auto">{formatDate(shipment.estimatedArrival)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Associated Sales Orders */}
        {associatedSalesOrders.length > 0 && (
          <div className="mb-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-1">
                <ShoppingCart className="w-4 h-4 text-blue-600" />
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
                  className="block p-2 bg-gray-50 rounded hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="text-xs font-medium text-gray-900">{order.orderNumber}</div>
                      <div className="text-[10px] text-gray-500">{order.productName} × {order.quantity}</div>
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
            to={`/outbound/ltl-ftl/${shipment.id}`}
            className="block w-full text-center px-3 py-2 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            View Full Details
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

