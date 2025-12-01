import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/Button'
import { X, ExternalLink, MapPin, Package, Ship, AlertTriangle, ChevronDown, ChevronUp, Calendar, Clock } from 'lucide-react'
import type { PO } from '@/types'
import { formatDate } from '@/lib/utils'
import { POTimeline } from './POTimeline'

interface POPanelProps {
  po: PO
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  onClose: () => void
  onViewShipment?: (shipmentId: string) => void
}

export function POPanel({ po, position = 'top-left', onClose, onViewShipment }: POPanelProps) {
  const [activeTab, setActiveTab] = useState<'summary' | 'timeline' | 'shipments'>('summary')
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['summary', 'route']))

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(section)) {
      newExpanded.delete(section)
    } else {
      newExpanded.add(section)
    }
    setExpandedSections(newExpanded)
  }

  const totalValue = po.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0)

  return (
    <Card className={`w-96 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col shadow-2xl`}>
      <CardHeader className="pb-3 border-b border-gray-200">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <Package className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-bold text-gray-900">{po.poNumber}</h3>
            </div>
            <p className="text-sm text-gray-600">{po.supplier}</p>
          </div>
          <div className="flex items-center space-x-2">
            <Link to={`/pos/${po.id}`}>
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
          <StatusBadge status={po.status} />
          <span className="text-xs text-gray-500">ETA: {formatDate(po.eta)}</span>
          {po.exceptionIds && po.exceptionIds.length > 0 && (
            <span className="flex items-center space-x-1 text-xs text-red-600">
              <AlertTriangle className="w-3 h-3" />
              <span>{po.exceptionIds.length} Exception{po.exceptionIds.length > 1 ? 's' : ''}</span>
            </span>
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
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Summary
          </button>
          {po.timeline && po.timeline.length > 0 && (
            <button
              onClick={() => setActiveTab('timeline')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                activeTab === 'timeline'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Timeline
            </button>
          )}
          {po.shipmentIds && po.shipmentIds.length > 0 && (
            <button
              onClick={() => setActiveTab('shipments')}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                activeTab === 'shipments'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Shipments ({po.shipmentIds.length})
            </button>
          )}
        </div>

        {/* Summary Tab */}
        {activeTab === 'summary' && (
          <div className="space-y-4">
            {/* Summary Section */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Supplier:</span>
                  <span className="font-medium text-gray-900">{po.supplier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantity:</span>
                  <span className="font-medium text-gray-900">{po.quantity.toLocaleString()} units</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Value:</span>
                  <span className="font-medium text-gray-900">${totalValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Order Date:</span>
                  <span className="font-medium text-gray-900">{formatDate(po.createdAt)}</span>
                </div>
                {po.confirmedAt && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Confirmed:</span>
                    <span className="font-medium text-gray-900">{formatDate(po.confirmedAt)}</span>
                  </div>
                )}
                {po.shippedAt && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipped:</span>
                    <span className="font-medium text-gray-900">{formatDate(po.shippedAt)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Route Section */}
            {(po.supplierLocation || po.destinationWarehouse || po.currentLocation) && (
              <div>
                <button
                  onClick={() => toggleSection('route')}
                  className="w-full flex items-center justify-between mb-2"
                >
                  <h4 className="text-sm font-semibold text-gray-900 flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>Route</span>
                  </h4>
                  {expandedSections.has('route') ? (
                    <ChevronUp className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </button>
                {expandedSections.has('route') && (
                  <div className="space-y-2 text-sm pl-6">
                    {po.supplierLocation && (
                      <div>
                        <span className="text-gray-600">Origin: </span>
                        <span className="font-medium text-gray-900">
                          {po.supplierLocation.city}, {po.supplierLocation.country}
                        </span>
                      </div>
                    )}
                    {po.destinationWarehouse && (
                      <div>
                        <span className="text-gray-600">Destination: </span>
                        <span className="font-medium text-gray-900">
                          {po.destinationWarehouse.location.city}, {po.destinationWarehouse.location.country}
                        </span>
                      </div>
                    )}
                    {po.currentLocation && (
                      <div>
                        <span className="text-gray-600">Current: </span>
                        <span className="font-medium text-orange-600">
                          {po.currentLocation.city}, {po.currentLocation.country}
                        </span>
                      </div>
                    )}
                    {po.status === 'In Transit' && (
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-orange-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Progress: 65%</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Timeline Tab */}
        {activeTab === 'timeline' && po.timeline && (
          <div className="max-h-96 overflow-y-auto">
            <POTimeline timeline={po.timeline} currentStatus={po.status} />
          </div>
        )}

        {/* Shipments Tab */}
        {activeTab === 'shipments' && po.shipmentIds && (
          <div className="space-y-3">
            {po.shipmentIds.map((shipmentId) => (
              <div
                key={shipmentId}
                className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Ship className="w-4 h-4 text-purple-600" />
                    <span className="text-sm font-medium text-gray-900">{shipmentId}</span>
                  </div>
                  {onViewShipment ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onViewShipment(shipmentId)}
                      className="text-xs"
                    >
                      View
                    </Button>
                  ) : (
                    <Link to={`/shipments/${shipmentId.replace('ship-', '')}`}>
                      <Button variant="ghost" size="sm" className="text-xs">
                        View
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

