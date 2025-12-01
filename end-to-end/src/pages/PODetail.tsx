import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/Button'
import { ArrowLeft, Package, Building2, Calendar, ExternalLink, MapPin, Clock, DollarSign, AlertTriangle } from 'lucide-react'
import { mockPOs } from '@/data/mockData'
import { getPOExtended } from '@/data/mockPOExtended'
import { formatDate } from '@/lib/utils'
import { POTimeline } from '@/components/POTimeline'
import { POCostBreakdown } from '@/components/POCostBreakdown'

export function PODetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'items' | 'timeline' | 'cost' | 'exceptions'>('items')
  
  // 优先使用扩展数据，如果没有则使用基础数据
  const poExtended = getPOExtended(id || '')
  const poBase = mockPOs.find(p => p.id === id)
  const po = poExtended || poBase

  if (!po) {
    return (
      <div className="space-y-8">
        <div>
          <Link to="/pos">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to PO List
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">PO Not Found</h1>
        </div>
      </div>
    )
  }

  const totalValue = po.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0)

  // 处理地图查看
  const handleViewOnMap = () => {
    navigate('/', { state: { viewPO: po.id } })
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link to="/pos">
        <Button variant="ghost">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to PO List
        </Button>
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
            <Package className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{po.poNumber}</h1>
            <p className="text-gray-500 mt-1">{po.supplier}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button onClick={handleViewOnMap} variant="outline" size="sm">
            <MapPin className="w-4 h-4 mr-2" />
            View on Map
          </Button>
          <StatusBadge status={po.status} />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Package className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Total Quantity</p>
                <p className="text-2xl font-bold text-gray-900">{po.quantity.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Building2 className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-gray-900">${totalValue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Calendar className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Created</p>
                <p className="text-lg font-bold text-gray-900">{formatDate(po.createdAt)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Calendar className="w-8 h-8 text-orange-600" />
              <div>
                <p className="text-sm text-gray-600">ETA</p>
                <p className="text-lg font-bold text-gray-900">{formatDate(po.eta)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Card>
        <CardHeader className="pb-0">
          <div className="flex items-center space-x-1 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('items')}
              className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'items'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Package className="w-4 h-4 inline mr-2" />
              Items
            </button>
            {po.timeline && po.timeline.length > 0 && (
              <button
                onClick={() => setActiveTab('timeline')}
                className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === 'timeline'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Clock className="w-4 h-4 inline mr-2" />
                Timeline
              </button>
            )}
            {po.costBreakdown && (
              <button
                onClick={() => setActiveTab('cost')}
                className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === 'cost'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <DollarSign className="w-4 h-4 inline mr-2" />
                Cost Breakdown
              </button>
            )}
            {po.exceptionIds && po.exceptionIds.length > 0 && (
              <button
                onClick={() => setActiveTab('exceptions')}
                className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === 'exceptions'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <AlertTriangle className="w-4 h-4 inline mr-2" />
                Exceptions ({po.exceptionIds.length})
              </button>
            )}
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          {/* Items Tab */}
          {activeTab === 'items' && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-900">SKU</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-900">Quantity</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-900">Unit Price</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-900">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {po.items.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <span className="text-sm font-mono text-gray-600">{item.sku}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-gray-900">{item.productName}</span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="text-sm font-medium text-gray-900">{item.quantity.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="text-sm font-medium text-gray-900">${item.unitPrice.toFixed(2)}</span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="text-sm font-bold text-gray-900">
                          ${(item.quantity * item.unitPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-gray-50">
                    <td colSpan={4} className="py-4 px-4 text-right font-semibold text-gray-900">
                      Total:
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-lg font-bold text-gray-900">
                        ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Timeline Tab */}
          {activeTab === 'timeline' && po.timeline && (
            <POTimeline timeline={po.timeline} currentStatus={po.status} />
          )}

          {/* Cost Breakdown Tab */}
          {activeTab === 'cost' && po.costBreakdown && (
            <POCostBreakdown costBreakdown={po.costBreakdown} />
          )}

          {/* Exceptions Tab */}
          {activeTab === 'exceptions' && po.exceptionIds && (
            <div className="text-center py-8">
              <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-orange-600" />
              <p className="text-gray-600">
                {po.exceptionIds.length} exception{po.exceptionIds.length > 1 ? 's' : ''} found
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Exception details will be displayed here
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Related Shipment */}
      {po.shipmentId && (
        <Card>
          <CardHeader>
            <CardTitle>Related Shipment</CardTitle>
          </CardHeader>
          <CardContent>
            <Link 
              to={`/shipments/${po.shipmentId.replace('ship-', '')}`}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <span className="text-sm font-medium text-gray-900">View Shipment Details</span>
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}





