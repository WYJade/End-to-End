import React from 'react'
import { X, Truck, MapPin, Calendar, Clock, CheckCircle2, Warehouse, ShoppingCart } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import type { OutboundPlan } from '@/types/warehouse'
import { formatDate } from '@/lib/utils'
import { Link } from 'react-router-dom'

interface OutboundPlanPanelProps {
  plan: OutboundPlan
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  onClose?: () => void
}

export function OutboundPlanPanel({ plan, position = 'top-left', onClose }: OutboundPlanPanelProps) {
  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
  }

  const progress = plan.totalQuantity > 0 
    ? Math.round((plan.shippedQuantity / plan.totalQuantity) * 100)
    : 0

  return (
    <Card className={`absolute ${positionClasses[position]} z-30 shadow-2xl border-2 border-green-200 w-96 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col`}>
      <CardContent className="p-4 flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-green-600" />
            <div>
              <h3 className="text-sm font-bold text-gray-900">{plan.planNumber}</h3>
              <p className="text-xs text-gray-500">Outbound Plan</p>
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
            <StatusBadge status={plan.status} />
            <span className="text-sm font-semibold text-green-600">{progress}%</span>
          </div>
          {progress > 0 && (
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Plan Information */}
        <div className="mb-4 space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Warehouse:</span>
            <span className="font-medium text-gray-900">{plan.warehouseName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Sales Orders:</span>
            <span className="font-medium text-gray-900">{plan.salesOrderCount}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Planned Ship:</span>
            <span className="font-medium text-gray-900">{formatDate(plan.plannedShipDate)}</span>
          </div>
          {plan.actualShipDate && (
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Actual Ship:</span>
              <span className="font-medium text-gray-900">{formatDate(plan.actualShipDate)}</span>
            </div>
          )}
        </div>

        {/* Sales Orders */}
        {plan.salesOrderIds.length > 0 && (
          <div className="mb-4 p-3 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-1 mb-2">
              <ShoppingCart className="w-4 h-4 text-green-600" />
              <h4 className="text-xs font-semibold text-gray-700">
                Sales Orders ({plan.salesOrderIds.length})
              </h4>
            </div>
            <div className="space-y-1 max-h-24 overflow-y-auto">
              {plan.salesOrderIds.map(soId => (
                <Link
                  key={soId}
                  to={`/sales-orders/${soId}`}
                  className="block text-xs text-green-700 hover:text-green-800 hover:underline"
                >
                  {soId}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Progress Details */}
        <div className="mb-4 grid grid-cols-2 gap-2 text-sm">
          <div className="p-2 bg-gray-50 rounded">
            <div className="text-xs text-gray-600">Total</div>
            <div className="text-lg font-bold text-gray-900">{plan.totalQuantity}</div>
          </div>
          <div className="p-2 bg-yellow-50 rounded">
            <div className="text-xs text-gray-600">Picked</div>
            <div className="text-lg font-bold text-yellow-600">{plan.pickedQuantity}</div>
          </div>
          <div className="p-2 bg-purple-50 rounded">
            <div className="text-xs text-gray-600">Packed</div>
            <div className="text-lg font-bold text-purple-600">{plan.packedQuantity}</div>
          </div>
          <div className="p-2 bg-green-50 rounded">
            <div className="text-xs text-gray-600">Shipped</div>
            <div className="text-lg font-bold text-green-600">{plan.shippedQuantity}</div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-4 space-y-2">
          <h4 className="text-xs font-semibold text-gray-700 mb-2">Timeline</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-xs">
              <Calendar className="w-3 h-3 text-gray-400" />
              <span className="text-gray-600">Planned Ship:</span>
              <span className="text-gray-500 ml-auto">{formatDate(plan.plannedShipDate)}</span>
            </div>
            {plan.actualShipDate && (
              <div className="flex items-center space-x-2 text-xs">
                <CheckCircle2 className="w-3 h-3 text-green-600" />
                <span className="text-gray-600">Actual Ship:</span>
                <span className="text-gray-500 ml-auto">{formatDate(plan.actualShipDate)}</span>
              </div>
            )}
            {['Picking', 'Packing'].includes(plan.status) && (
              <div className="flex items-center space-x-2 text-xs">
                <Clock className="w-3 h-3 text-yellow-600 animate-pulse" />
                <span className="text-gray-600">{plan.status}</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto pt-3 border-t border-gray-200 space-y-2">
          <Link
            to={`/warehouse/outbound/${plan.id}`}
            className="block w-full text-center px-3 py-2 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors"
          >
            View Full Details
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

