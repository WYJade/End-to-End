import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { Warehouse as WarehouseIcon, Calendar, Package, CheckCircle } from 'lucide-react'
import { mockASNs } from '@/data/mockData'
import { formatDate, formatDateTime } from '@/lib/utils'

export function Warehouse() {
  const totalASNs = mockASNs.length
  const inTransit = mockASNs.filter(asn => asn.status === 'In Transit').length
  const receiving = mockASNs.filter(asn => asn.status === 'Receiving').length
  const received = mockASNs.filter(asn => asn.status === 'Received').length

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Warehouse & 3PL</h1>
        <p className="text-gray-500 mt-2">ASN、预约、收货与上架</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total ASNs</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{totalASNs}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Transit</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{inTransit}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <WarehouseIcon className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Receiving</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{receiving}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Received</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{received}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ASN List */}
      <div className="grid grid-cols-1 gap-6">
        {mockASNs.map((asn) => (
          <Card key={asn.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <WarehouseIcon className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{asn.asnNumber}</h3>
                    <p className="text-sm text-gray-500">PO: {asn.poNumber}</p>
                  </div>
                </div>
                <StatusBadge status={asn.status} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Expected Date</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {formatDate(asn.expectedDate)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Quantity</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {asn.quantity.toLocaleString()} units
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Received</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {asn.receivedQuantity.toLocaleString()} units
                  </p>
                </div>
                {asn.appointmentDate && (
                  <div>
                    <p className="text-sm text-gray-600">Appointment</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {formatDateTime(asn.appointmentDate)}
                    </p>
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              <div className="border-t pt-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Receiving Progress</span>
                  <span className="text-gray-900 font-medium">
                    {asn.quantity > 0 
                      ? Math.round((asn.receivedQuantity / asn.quantity) * 100)
                      : 0}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all"
                    style={{
                      width: `${asn.quantity > 0 ? (asn.receivedQuantity / asn.quantity) * 100 : 0}%`,
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{asn.receivedQuantity.toLocaleString()} received</span>
                  <span>{asn.quantity.toLocaleString()} total</span>
                </div>
              </div>

              {/* Comparison with PO */}
              {asn.status === 'Received' && (
                <div className="border-t pt-4 mt-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Receiving Complete</p>
                        <p className="text-xs text-gray-600">
                          {asn.receivedQuantity === asn.quantity
                            ? 'All items received successfully'
                            : `Discrepancy: ${Math.abs(asn.receivedQuantity - asn.quantity)} units`}
                        </p>
                      </div>
                    </div>
                    {asn.receivedQuantity === asn.quantity && (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    )}
                  </div>
                </div>
              )}

              {/* Appointment Info */}
              {asn.appointmentDate && asn.status !== 'Received' && (
                <div className="border-t pt-4 mt-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>
                      Warehouse appointment scheduled for {formatDateTime(asn.appointmentDate)}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Warehouse Info Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <WarehouseIcon className="w-5 h-5 text-blue-600" />
            <span>3PL Warehouse Process</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
                1
              </div>
              <p className="font-medium text-gray-900">ASN Created</p>
              <p className="text-xs text-gray-600 mt-1">Advanced shipping notice</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
                2
              </div>
              <p className="font-medium text-gray-900">Appointment</p>
              <p className="text-xs text-gray-600 mt-1">Warehouse slot booked</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
                3
              </div>
              <p className="font-medium text-gray-900">Receiving</p>
              <p className="text-xs text-gray-600 mt-1">Goods verification</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
                4
              </div>
              <p className="font-medium text-gray-900">Putaway</p>
              <p className="text-xs text-gray-600 mt-1">Ready for fulfillment</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}





