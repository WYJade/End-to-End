import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Ship, ExternalLink, AlertTriangle } from 'lucide-react'
import { mockShipments } from '@/data/mockData'
import { formatDate } from '@/lib/utils'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'

export function ShipmentList() {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const availableViews: ViewMode[] = ['list'] // ShipmentList 目前只支持 list，map 待实现

  return (
    <div className="h-full flex">
      {/* Left Sidebar - View Switcher */}
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-auto">
        <div className="p-6 space-y-8">
          {/* Page Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Shipments</h1>
            <p className="text-gray-500 mt-2">国际运输追踪与可视化</p>
          </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Shipments</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{mockShipments.length}</p>
              </div>
              <Ship className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Transit</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {mockShipments.filter(s => s.currentStatus === 'In Transit').length}
                </p>
              </div>
              <Ship className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Delayed</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {mockShipments.filter(s => s.isDelayed).length}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Shipment Cards */}
      <div className="grid grid-cols-1 gap-6">
        {mockShipments.map((shipment) => (
          <Card key={shipment.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Ship className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <Link
                      to={`/shipments/${shipment.id.replace('ship-', '')}`}
                      className="text-xl font-semibold text-gray-900 hover:text-blue-600 flex items-center space-x-2"
                    >
                      <span>{shipment.shipmentNumber}</span>
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                    <p className="text-sm text-gray-500">{shipment.vessel} - {shipment.voyage}</p>
                  </div>
                </div>
                {shipment.isDelayed && (
                  <Badge variant="warning">Delayed</Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Container No.</p>
                  <p className="text-sm font-semibold text-gray-900 font-mono">{shipment.containerNo}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">BL No.</p>
                  <p className="text-sm font-semibold text-gray-900 font-mono">{shipment.blNo}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Current Status</p>
                  <p className="text-sm font-semibold text-gray-900">{shipment.currentStatus}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">ETA</p>
                  <p className="text-sm font-semibold text-gray-900">{formatDate(shipment.route.eta)}</p>
                </div>
              </div>

              {/* Route Info */}
              <div className="border-t pt-4">
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <p className="text-gray-600">Origin</p>
                    <p className="font-medium text-gray-900">{shipment.route.origin}</p>
                    <p className="text-xs text-gray-500">ETD: {formatDate(shipment.route.etd)}</p>
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="border-t-2 border-dashed border-gray-300 relative">
                      <Ship className="w-4 h-4 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white" />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600">Destination</p>
                    <p className="font-medium text-gray-900">{shipment.route.destination}</p>
                    <p className="text-xs text-gray-500">ETA: {formatDate(shipment.route.eta)}</p>
                  </div>
                </div>
              </div>

              {/* Related POs */}
              {shipment.poNumbers.length > 0 && (
                <div className="border-t pt-4 mt-4">
                  <p className="text-sm text-gray-600 mb-2">Related POs:</p>
                  <div className="flex flex-wrap gap-2">
                    {shipment.poNumbers.map((poNumber) => (
                      <Badge key={poNumber} variant="outline">
                        {poNumber}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Progress Bar */}
              <div className="border-t pt-4 mt-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Progress</span>
                  <span className="text-gray-900 font-medium">
                    {Math.round((shipment.timeline.filter(t => t.completed).length / shipment.timeline.length) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{
                      width: `${(shipment.timeline.filter(t => t.completed).length / shipment.timeline.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
        </div>
      </div>
    </div>
  )
}





