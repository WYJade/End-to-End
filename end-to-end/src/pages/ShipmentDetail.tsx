import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Timeline } from '@/components/Timeline'
import { CostTable } from '@/components/CostTable'
import { PortsList } from '@/components/PortsList'
import { ArrowLeft, Ship, Package, MapPin, Calendar, AlertTriangle, DollarSign, CheckCircle2 } from 'lucide-react'
import { mockShipments } from '@/data/mockData'
import { formatDate } from '@/lib/utils'

export function ShipmentDetail() {
  const { id } = useParams<{ id: string }>()
  const shipment = mockShipments.find(s => s.id === `ship-${id}`)
  const [activeTab, setActiveTab] = React.useState<'timeline' | 'ports' | 'costs'>('timeline')

  if (!shipment) {
    return (
      <div className="space-y-8">
        <div>
          <Link to="/shipments">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Shipments
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Shipment Not Found</h1>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link to="/shipments">
        <Button variant="ghost">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Shipments
        </Button>
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center">
            <Ship className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{shipment.shipmentNumber}</h1>
            <p className="text-gray-500 mt-1">{shipment.vessel} - Voyage {shipment.voyage}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {shipment.isCompleted && (
            <Badge variant="success" className="flex items-center space-x-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Completed</span>
            </Badge>
          )}
          {shipment.isDelayed && !shipment.isCompleted && (
            <Badge variant="warning" className="flex items-center space-x-1">
              <AlertTriangle className="w-3 h-3" />
              <span>Delayed</span>
            </Badge>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Package className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Container No.</p>
                <p className="text-lg font-bold text-gray-900 font-mono">{shipment.containerNo}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Package className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">BL No.</p>
                <p className="text-lg font-bold text-gray-900 font-mono">{shipment.blNo}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <MapPin className="w-8 h-8 text-orange-600" />
              <div>
                <p className="text-sm text-gray-600">Current Status</p>
                <p className="text-lg font-bold text-gray-900">{shipment.currentStatus}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Calendar className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">ETA</p>
                <p className="text-lg font-bold text-gray-900">{formatDate(shipment.route.eta)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <DollarSign className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Total Cost</p>
                <p className="text-lg font-bold text-gray-900">${shipment.totalCost.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Route Information */}
      <Card>
        <CardHeader>
          <CardTitle>Route Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
              <div>
                <p className="text-sm font-medium text-green-900">Origin Port</p>
                <p className="text-lg font-semibold text-gray-900">{shipment.route.origin}</p>
                <p className="text-sm text-gray-600 mt-1">ETD: {formatDate(shipment.route.etd)}</p>
              </div>
              <ArrowLeft className="w-6 h-6 text-green-600 rotate-180" />
            </div>

            {shipment.route.transitPorts.length > 0 && (
              <div className="pl-8">
                <p className="text-sm font-medium text-gray-700 mb-2">Transit Ports:</p>
                <div className="space-y-2">
                  {shipment.route.transitPorts.map((port, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                      <div className="w-2 h-2 rounded-full bg-orange-400" />
                      <span>{port}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200">
              <div>
                <p className="text-sm font-medium text-purple-900">Destination Port</p>
                <p className="text-lg font-semibold text-gray-900">{shipment.route.destination}</p>
                <p className="text-sm text-gray-600 mt-1">ETA: {formatDate(shipment.route.eta)}</p>
              </div>
              <MapPin className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2 border-b">
            <button
              onClick={() => setActiveTab('timeline')}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === 'timeline'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Timeline
            </button>
            <button
              onClick={() => setActiveTab('ports')}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === 'ports'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Ports ({shipment.ports.length})
            </button>
            <button
              onClick={() => setActiveTab('costs')}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === 'costs'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Costs & Charges
            </button>
          </div>
        </CardHeader>
        <CardContent>
          {activeTab === 'timeline' && <Timeline events={shipment.timeline} />}
          {activeTab === 'ports' && <PortsList ports={shipment.ports} />}
          {activeTab === 'costs' && <CostTable costs={shipment.costs} totalCost={shipment.totalCost} />}
        </CardContent>
      </Card>

      {/* Related POs */}
      {shipment.poNumbers.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Related Purchase Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {shipment.poNumbers.map((poNumber) => (
                <div
                  key={poNumber}
                  className="px-4 py-2 border rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-colors"
                >
                  <p className="text-sm font-medium text-gray-900">{poNumber}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

