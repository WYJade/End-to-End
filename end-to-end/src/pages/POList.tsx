import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/Button'
import { Package, ExternalLink, MapPin } from 'lucide-react'
import { mockPOs } from '@/data/mockData'
import { formatDate } from '@/lib/utils'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { ShipmentMap } from '@/components/ShipmentMap'

export function POList() {
  const navigate = useNavigate()
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const availableViews: ViewMode[] = ['map', 'list'] // POList 支持 map 和 list

  const filteredPOs = statusFilter === 'all' 
    ? mockPOs 
    : mockPOs.filter(po => po.status === statusFilter)

  const handleViewOnMap = (poId: string) => {
    navigate('/', { state: { viewPO: poId } })
  }

  const statusCounts = {
    all: mockPOs.length,
    Draft: mockPOs.filter(po => po.status === 'Draft').length,
    Confirmed: mockPOs.filter(po => po.status === 'Confirmed').length,
    Ready: mockPOs.filter(po => po.status === 'Ready').length,
    Shipped: mockPOs.filter(po => po.status === 'Shipped').length,
  }

  return (
    <div className="h-full flex">
      {/* Left Sidebar - View Switcher */}
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {viewMode === 'map' && (
          <div className="h-full">
            <ShipmentMap 
              showPOView={true}
              onPOViewChange={() => {}}
              selectedPOId={null}
              onPOSelect={(poId) => {
                if (poId) {
                  setViewMode('list')
                }
              }}
            />
          </div>
        )}
        
        {viewMode === 'list' && (
          <div className="flex-1 flex flex-col min-w-0 overflow-auto">
            <div className="p-6 space-y-8">
              {/* Page Header */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Purchase Orders</h1>
                <p className="text-gray-500 mt-2">采购订单管理与跟踪</p>
              </div>

              {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-2 overflow-x-auto">
            {Object.entries(statusCounts).map(([status, count]) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  statusFilter === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status === 'all' ? 'All' : status} ({count})
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* PO List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredPOs.map((po) => (
          <Card key={po.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <Link 
                      to={`/pos/${po.id}`}
                      className="text-xl font-semibold text-gray-900 hover:text-blue-600 flex items-center space-x-2"
                    >
                      <span>{po.poNumber}</span>
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                    <p className="text-sm text-gray-500">{po.supplier}</p>
                  </div>
                </div>
                <StatusBadge status={po.status} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Total Quantity</p>
                  <p className="text-lg font-semibold text-gray-900">{po.quantity.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Items</p>
                  <p className="text-lg font-semibold text-gray-900">{po.items.length} SKUs</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Created</p>
                  <p className="text-lg font-semibold text-gray-900">{formatDate(po.createdAt)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">ETA</p>
                  <p className="text-lg font-semibold text-gray-900">{formatDate(po.eta)}</p>
                </div>
              </div>

              {/* Items Preview */}
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm font-medium text-gray-700 mb-2">Items:</p>
                <div className="space-y-2">
                  {po.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-3">
                        <span className="font-mono text-gray-500">{item.sku}</span>
                        <span className="text-gray-900">{item.productName}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-gray-600">
                        <span>Qty: {item.quantity.toLocaleString()}</span>
                        <span className="hidden sm:inline">@ ${item.unitPrice}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-4 border-t flex items-center space-x-3">
                <Button
                  onClick={() => handleViewOnMap(po.id)}
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-1"
                >
                  <MapPin className="w-4 h-4" />
                  <span>View on Map</span>
                </Button>
                {po.shipmentId && (
                  <Link 
                    to={`/shipments/${po.shipmentId.replace('ship-', '')}`}
                    className="text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                  >
                    <span>View Shipment</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPOs.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No purchase orders found for this filter.</p>
          </CardContent>
        </Card>
      )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}





