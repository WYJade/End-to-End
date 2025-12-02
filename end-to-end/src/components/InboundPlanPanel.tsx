import React from 'react'
import { X, Package, MapPin, Calendar, Clock, CheckCircle2, Warehouse, Truck } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import type { InboundPlan } from '@/types/warehouse'
import { formatDate } from '@/lib/utils'
import { Link } from 'react-router-dom'

interface InboundPlanPanelProps {
  plan: InboundPlan
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  onClose?: () => void
}

export function InboundPlanPanel({ plan, position = 'top-left', onClose }: InboundPlanPanelProps) {
  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
  }

  const progress = plan.totalQuantity > 0 
    ? Math.round((plan.putawayQuantity / plan.totalQuantity) * 100)
    : 0

  return (
    <Card className={`absolute ${positionClasses[position]} z-30 shadow-2xl border-2 border-orange-200 w-96 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col`}>
      <CardContent className="p-4 flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-orange-600" />
            <div>
              <h3 className="text-sm font-bold text-gray-900">{plan.planNumber}</h3>
              <p className="text-xs text-gray-500">Inbound Plan</p>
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
            <span className="text-sm font-semibold text-orange-600">{progress}%</span>
          </div>
          {progress > 0 && (
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-orange-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Plan Information */}
        <div className="mb-4 space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">PO Number:</span>
            <Link
              to={`/pos/${plan.poId}`}
              className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
            >
              {plan.poNumber}
            </Link>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Warehouse:</span>
            <span className="font-medium text-gray-900">{plan.warehouseName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Supplier:</span>
            <span className="font-medium text-gray-900">{plan.supplierName}</span>
          </div>
        </div>

        {/* Route Information */}
        {plan.supplierLocation && plan.warehouseCoordinates && (
          <div className="mb-4 p-3 bg-orange-50 rounded-lg space-y-2">
            <div className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <div className="text-xs text-gray-600 mb-1">From Supplier</div>
                <div className="text-sm font-medium text-gray-900">
                  {plan.supplierLocation.city}, {plan.supplierLocation.country}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center py-1">
              <Truck className="w-4 h-4 text-orange-600" />
            </div>
            <div className="flex items-start space-x-2">
              <Warehouse className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <div className="text-xs text-gray-600 mb-1">To Warehouse</div>
                <div className="text-sm font-medium text-gray-900">{plan.warehouseName}</div>
              </div>
            </div>
          </div>
        )}

        {/* Progress Details */}
        <div className="mb-4 grid grid-cols-2 gap-2 text-sm">
          <div className="p-2 bg-gray-50 rounded">
            <div className="text-xs text-gray-600">Total</div>
            <div className="text-lg font-bold text-gray-900">{plan.totalQuantity}</div>
          </div>
          <div className="p-2 bg-green-50 rounded">
            <div className="text-xs text-gray-600">Received</div>
            <div className="text-lg font-bold text-green-600">{plan.receivedQuantity}</div>
          </div>
          <div className="p-2 bg-blue-50 rounded">
            <div className="text-xs text-gray-600">QC Passed</div>
            <div className="text-lg font-bold text-blue-600">{plan.qcPassedQuantity}</div>
          </div>
          <div className="p-2 bg-purple-50 rounded">
            <div className="text-xs text-gray-600">Putaway</div>
            <div className="text-lg font-bold text-purple-600">{plan.putawayQuantity}</div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-4 space-y-2">
          <h4 className="text-xs font-semibold text-gray-700 mb-2">Timeline</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-xs">
              <Calendar className="w-3 h-3 text-gray-400" />
              <span className="text-gray-600">Planned Arrival:</span>
              <span className="text-gray-500 ml-auto">{formatDate(plan.plannedArrivalDate)}</span>
            </div>
            {plan.actualArrivalDate && (
              <div className="flex items-center space-x-2 text-xs">
                <CheckCircle2 className="w-3 h-3 text-green-600" />
                <span className="text-gray-600">Actual Arrival:</span>
                <span className="text-gray-500 ml-auto">{formatDate(plan.actualArrivalDate)}</span>
              </div>
            )}
            {plan.status === 'In Transit' && (
              <div className="flex items-center space-x-2 text-xs">
                <Clock className="w-3 h-3 text-orange-600 animate-pulse" />
                <span className="text-gray-600">In Transit</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto pt-3 border-t border-gray-200 space-y-2">
          <Link
            to={`/warehouse/inbound/${plan.id}`}
            className="block w-full text-center px-3 py-2 bg-orange-600 text-white text-xs font-medium rounded-lg hover:bg-orange-700 transition-colors"
          >
            View Full Details
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

