import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { Package, MapPin, Calendar, Clock, CheckCircle2, AlertCircle, ArrowLeft, Truck, Warehouse } from 'lucide-react'
import { getInboundPlanById } from '@/data/mockWarehouse'
import type { InboundPlan } from '@/types/warehouse'
import { formatDate } from '@/lib/utils'

export function InboundPlanDetail() {
  const { id } = useParams<{ id: string }>()
  const [activeTab, setActiveTab] = useState<'summary' | 'items' | 'timeline' | 'gis'>('summary')
  
  const plan = id ? getInboundPlanById(id) : null

  if (!plan) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Inbound plan not found</p>
          <Link to="/warehouse/inbound" className="text-blue-600 hover:underline mt-2 inline-block">
            Back to Inbound Plans
          </Link>
        </div>
      </div>
    )
  }

  const progress = plan.totalQuantity > 0 
    ? Math.round((plan.putawayQuantity / plan.totalQuantity) * 100)
    : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/warehouse/inbound"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{plan.planNumber}</h1>
            <p className="text-sm text-gray-600 mt-1">Inbound Plan Details</p>
          </div>
        </div>
        <StatusBadge status={plan.status} />
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex space-x-1">
          {(['summary', 'items', 'timeline', 'gis'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium transition-colors capitalize ${
                activeTab === tab
                  ? 'text-blue-600 border-b-2 border-blue-600'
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
                <span className="text-gray-600">PO Number:</span>
                <span className="font-medium">{plan.poNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <StatusBadge status={plan.status} />
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Planned Arrival:</span>
                <span className="font-medium">{formatDate(plan.plannedArrivalDate)}</span>
              </div>
              {plan.actualArrivalDate && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Actual Arrival:</span>
                  <span className="font-medium">{formatDate(plan.actualArrivalDate)}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Warehouse & Supplier</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Warehouse:</span>
                <span className="font-medium">{plan.warehouseName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Supplier:</span>
                <span className="font-medium">{plan.supplierName}</span>
              </div>
              {plan.supplierLocation && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Supplier Location:</span>
                  <span className="font-medium">{plan.supplierLocation.city}, {plan.supplierLocation.country}</span>
                </div>
              )}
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
                      className="bg-blue-600 h-3 rounded-full transition-all"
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
                    <span className="text-gray-600">Received:</span>
                    <span className="font-medium text-green-600 ml-2">{plan.receivedQuantity}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">QC Passed:</span>
                    <span className="font-medium text-blue-600 ml-2">{plan.qcPassedQuantity}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Putaway:</span>
                    <span className="font-medium text-purple-600 ml-2">{plan.putawayQuantity}</span>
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
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Received</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">QC Passed</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Putaway</th>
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
                      <td className="py-3 px-4 text-sm text-right text-green-600">{item.receivedQuantity}</td>
                      <td className="py-3 px-4 text-sm text-right text-blue-600">{item.qcPassedQuantity}</td>
                      <td className="py-3 px-4 text-sm text-right text-purple-600">{item.putawayQuantity}</td>
                      <td className="py-3 px-4 text-sm">{item.location || '-'}</td>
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

              {plan.status !== 'Planned' && (
                <>
                  <div className="flex items-start space-x-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full border-2 ${
                        plan.status === 'In Transit' ? 'bg-blue-500 border-blue-500' : 'bg-green-500 border-green-500'
                      }`} />
                      <div className={`w-0.5 h-12 ${
                        plan.status === 'In Transit' ? 'bg-blue-500' : 'bg-green-500'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">In Transit</p>
                      <p className="text-sm text-gray-600">Goods shipped from supplier</p>
                    </div>
                  </div>

                  {plan.status !== 'In Transit' && (
                    <>
                      <div className="flex items-start space-x-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full border-2 ${
                            ['Arrived', 'Receiving', 'QC', 'Putaway', 'Completed'].includes(plan.status)
                              ? 'bg-green-500 border-green-500' : 'bg-gray-300 border-gray-300'
                          }`} />
                          <div className={`w-0.5 h-12 ${
                            ['Arrived', 'Receiving', 'QC', 'Putaway', 'Completed'].includes(plan.status)
                              ? 'bg-green-500' : 'bg-gray-300'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">Arrived</p>
                          {plan.actualArrivalDate && (
                            <p className="text-sm text-gray-600">{formatDate(plan.actualArrivalDate)}</p>
                          )}
                        </div>
                      </div>

                      {['Receiving', 'QC', 'Putaway', 'Completed'].includes(plan.status) && (
                        <>
                          <div className="flex items-start space-x-4">
                            <div className="flex flex-col items-center">
                              <div className={`w-3 h-3 rounded-full border-2 ${
                                ['QC', 'Putaway', 'Completed'].includes(plan.status)
                                  ? 'bg-green-500 border-green-500' : 'bg-yellow-500 border-yellow-500'
                              }`} />
                              <div className={`w-0.5 h-12 ${
                                ['QC', 'Putaway', 'Completed'].includes(plan.status)
                                  ? 'bg-green-500' : 'bg-yellow-500'
                              }`} />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-gray-900">QC & Putaway</p>
                              <p className="text-sm text-gray-600">Quality check and putaway completed</p>
                            </div>
                          </div>

                          {plan.status === 'Completed' && (
                            <div className="flex items-start space-x-4">
                              <div className="flex flex-col items-center">
                                <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-green-500" />
                              </div>
                              <div className="flex-1">
                                <p className="font-medium text-gray-900">Completed</p>
                                <p className="text-sm text-gray-600">All items putaway and inventory updated</p>
                              </div>
                            </div>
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
                Showing route from {plan.supplierLocation?.city || 'Supplier'} to {plan.warehouseName}
              </p>
              <Link
                to={`/dashboard?view=inbound&id=${plan.id}`}
                className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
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

