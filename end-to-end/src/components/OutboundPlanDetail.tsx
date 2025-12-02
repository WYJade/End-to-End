import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { Truck, MapPin, Calendar, Clock, CheckCircle2, Package, ArrowLeft, ShoppingCart } from 'lucide-react'
import { getOutboundPlanById } from '@/data/mockWarehouse'
import type { OutboundPlan } from '@/types/warehouse'
import { formatDate } from '@/lib/utils'

export function OutboundPlanDetail() {
  const { id } = useParams<{ id: string }>()
  const [activeTab, setActiveTab] = useState<'summary' | 'items' | 'packages' | 'timeline' | 'gis'>('summary')
  
  const plan = id ? getOutboundPlanById(id) : null

  if (!plan) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <Truck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Outbound plan not found</p>
          <Link to="/warehouse/outbound" className="text-green-600 hover:underline mt-2 inline-block">
            Back to Outbound Plans
          </Link>
        </div>
      </div>
    )
  }

  const progress = plan.totalQuantity > 0 
    ? Math.round((plan.shippedQuantity / plan.totalQuantity) * 100)
    : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/warehouse/outbound"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{plan.planNumber}</h1>
            <p className="text-sm text-gray-600 mt-1">Outbound Plan Details</p>
          </div>
        </div>
        <StatusBadge status={plan.status} />
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex space-x-1">
          {(['summary', 'items', 'packages', 'timeline', 'gis'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium transition-colors capitalize ${
                activeTab === tab
                  ? 'text-green-600 border-b-2 border-green-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Tab */}
      {activeTab === 'summary' && (
        <div className="grid grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Plan Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Plan Number:</span>
                <span className="font-medium">{plan.planNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <StatusBadge status={plan.status} />
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Warehouse:</span>
                <span className="font-medium">{plan.warehouseName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Sales Orders:</span>
                <span className="font-medium">{plan.salesOrderCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Planned Ship:</span>
                <span className="font-medium">{formatDate(plan.plannedShipDate)}</span>
              </div>
              {plan.actualShipDate && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Actual Ship:</span>
                  <span className="font-medium">{formatDate(plan.actualShipDate)}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Sales Orders</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {plan.salesOrderIds.map(soId => (
                <Link
                  key={soId}
                  to={`/sales-orders/${soId}`}
                  className="block p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <ShoppingCart className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-medium">{soId}</span>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card className="col-span-2">
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600">Overall Progress</span>
                    <span className="text-sm font-medium">{progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-green-600 h-3 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Total:</span>
                    <span className="font-medium ml-2">{plan.totalQuantity}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Picked:</span>
                    <span className="font-medium text-yellow-600 ml-2">{plan.pickedQuantity}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Packed:</span>
                    <span className="font-medium text-purple-600 ml-2">{plan.packedQuantity}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Shipped:</span>
                    <span className="font-medium text-green-600 ml-2">{plan.shippedQuantity}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Items Tab */}
      {activeTab === 'items' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">SKU</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Product</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Planned</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Allocated</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Picked</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Packed</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Shipped</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Location</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {plan.items.map(item => (
                    <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-mono">{item.sku}</td>
                      <td className="py-3 px-4 text-sm">{item.productName}</td>
                      <td className="py-3 px-4 text-sm text-right">{item.plannedQuantity}</td>
                      <td className="py-3 px-4 text-sm text-right text-blue-600">{item.allocatedQuantity}</td>
                      <td className="py-3 px-4 text-sm text-right text-yellow-600">{item.pickedQuantity}</td>
                      <td className="py-3 px-4 text-sm text-right text-purple-600">{item.packedQuantity}</td>
                      <td className="py-3 px-4 text-sm text-right text-green-600">{item.shippedQuantity}</td>
                      <td className="py-3 px-4 text-sm">{item.location}</td>
                      <td className="py-3 px-4">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Packages Tab */}
      {activeTab === 'packages' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Packages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-gray-500">
              <Package className="w-12 h-12 mx-auto mb-2 text-gray-400" />
              <p className="text-sm">Packages will be created during packing process</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Timeline Tab */}
      {activeTab === 'timeline' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-green-500" />
                  <div className="w-0.5 h-12 bg-green-500" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Plan Created</p>
                  <p className="text-sm text-gray-600">{formatDate(plan.createdAt)}</p>
                </div>
              </div>

              {['Allocated', 'Picking', 'Packing', 'Ready', 'Shipped'].includes(plan.status) && (
                <>
                  <div className="flex items-start space-x-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full border-2 ${
                        ['Allocated', 'Picking', 'Packing', 'Ready', 'Shipped'].includes(plan.status)
                          ? 'bg-green-500 border-green-500' : 'bg-gray-300 border-gray-300'
                      }`} />
                      <div className={`w-0.5 h-12 ${
                        ['Allocated', 'Picking', 'Packing', 'Ready', 'Shipped'].includes(plan.status)
                          ? 'bg-green-500' : 'bg-gray-300'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Allocated</p>
                      <p className="text-sm text-gray-600">Inventory allocated for orders</p>
                    </div>
                  </div>

                  {['Picking', 'Packing', 'Ready', 'Shipped'].includes(plan.status) && (
                    <>
                      <div className="flex items-start space-x-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full border-2 ${
                            ['Packing', 'Ready', 'Shipped'].includes(plan.status)
                              ? 'bg-green-500 border-green-500' : 'bg-yellow-500 border-yellow-500'
                          }`} />
                          <div className={`w-0.5 h-12 ${
                            ['Packing', 'Ready', 'Shipped'].includes(plan.status)
                              ? 'bg-green-500' : 'bg-yellow-500'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">Picking</p>
                          <p className="text-sm text-gray-600">Items picked from warehouse</p>
                        </div>
                      </div>

                      {['Packing', 'Ready', 'Shipped'].includes(plan.status) && (
                        <>
                          <div className="flex items-start space-x-4">
                            <div className="flex flex-col items-center">
                              <div className={`w-3 h-3 rounded-full border-2 ${
                                ['Ready', 'Shipped'].includes(plan.status)
                                  ? 'bg-green-500 border-green-500' : 'bg-purple-500 border-purple-500'
                              }`} />
                              <div className={`w-0.5 h-12 ${
                                ['Ready', 'Shipped'].includes(plan.status)
                                  ? 'bg-green-500' : 'bg-purple-500'
                              }`} />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-gray-900">Packing</p>
                              <p className="text-sm text-gray-600">Items packed and ready</p>
                            </div>
                          </div>

                          {['Ready', 'Shipped'].includes(plan.status) && (
                            <>
                              <div className="flex items-start space-x-4">
                                <div className="flex flex-col items-center">
                                  <div className={`w-3 h-3 rounded-full border-2 ${
                                    plan.status === 'Shipped'
                                      ? 'bg-green-500 border-green-500' : 'bg-green-500 border-green-500'
                                  }`} />
                                  {plan.status === 'Shipped' && (
                                    <div className="w-0.5 h-12 bg-green-500" />
                                  )}
                                </div>
                                <div className="flex-1">
                                  <p className="font-medium text-gray-900">Ready / Shipped</p>
                                  {plan.actualShipDate && (
                                    <p className="text-sm text-gray-600">{formatDate(plan.actualShipDate)}</p>
                                  )}
                                </div>
                              </div>

                              {plan.status === 'Shipped' && (
                                <div className="flex items-start space-x-4">
                                  <div className="flex flex-col items-center">
                                    <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-green-500" />
                                  </div>
                                  <div className="flex-1">
                                    <p className="font-medium text-gray-900">Shipped</p>
                                    <p className="text-sm text-gray-600">Outbound completed and linked to transportation</p>
                                  </div>
                                </div>
                              )}
                            </>
                          )}
                        </>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* GIS Tab */}
      {activeTab === 'gis' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">GIS Map</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-100 rounded-lg p-8 text-center">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">GIS map view will be integrated here</p>
              <p className="text-sm text-gray-500">
                Showing routes from {plan.warehouseName} to customers
              </p>
              <Link
                to={`/dashboard?view=outbound&id=${plan.id}`}
                className="mt-4 inline-block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                View on Dashboard Map
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

