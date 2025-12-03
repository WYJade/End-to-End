import React from 'react'
import { Truck, MapPin, Calendar, Package, TrendingUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { LTLFTLShipment, OutboundShipmentStatus } from '@/types/outbound'
import { formatDate } from '@/lib/utils'

interface LTLFTLListViewProps {
  shipments: LTLFTLShipment[]
  selectedShipment: LTLFTLShipment | null
  onShipmentSelect: (shipment: LTLFTLShipment | null) => void
  filterType: 'all' | 'LTL' | 'FTL'
  onFilterTypeChange: (type: 'all' | 'LTL' | 'FTL') => void
  filterStatus: 'all' | OutboundShipmentStatus
  onFilterStatusChange: (status: 'all' | OutboundShipmentStatus) => void
  stats: {
    total: number
    ltl: number
    ftl: number
    inTransit: number
    atHub: number
    delivered: number
  }
}

// 获取状态 Badge 变体
const getStatusVariant = (status: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
  switch (status) {
    case 'Delivered':
      return 'default' // green
    case 'In Transit':
    case 'Out for Delivery':
      return 'secondary' // yellow/orange
    case 'Exception':
      return 'destructive' // red
    default:
      return 'outline' // gray
  }
}

// 获取类型颜色
const getTypeColor = (type: 'LTL' | 'FTL'): string => {
  return type === 'LTL' ? 'bg-blue-100 text-blue-700' : 'bg-blue-200 text-blue-800'
}

export function LTLFTLListView({
  shipments,
  selectedShipment,
  onShipmentSelect,
  filterType,
  onFilterTypeChange,
  filterStatus,
  onFilterStatusChange,
  stats,
}: LTLFTLListViewProps) {
  return (
    <div className="flex-1 overflow-auto p-6 bg-gray-50">
      {/* Header with Stats and Filters */}
      <div className="mb-6 bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">LTL/FTL Shipments</h2>
            <p className="text-sm text-gray-600 mt-1">
              Showing <span className="font-semibold text-gray-900">{shipments.length}</span> of {stats.total} shipments
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          {/* Type Filter */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 font-medium">Type:</span>
            {(['all', 'LTL', 'FTL'] as const).map((type) => (
              <button
                key={type}
                onClick={() => onFilterTypeChange(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  filterType === type
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type === 'all' ? 'All' : type}
                <span className="ml-1.5 opacity-75">
                  ({type === 'all' ? stats.total : type === 'LTL' ? stats.ltl : stats.ftl})
                </span>
              </button>
            ))}
          </div>
          
          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 font-medium">Status:</span>
            {(['all', 'In Transit', 'At Hub', 'Delivered'] as const).map((status) => (
              <button
                key={status}
                onClick={() => onFilterStatusChange(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  filterStatus === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status === 'all' ? 'All Status' : status}
                <span className="ml-1.5 opacity-75">
                  ({status === 'all' ? stats.total : 
                    status === 'In Transit' ? stats.inTransit :
                    status === 'At Hub' ? stats.atHub : stats.delivered})
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Shipments Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
        {shipments.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <Truck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No shipments found</p>
            <p className="text-gray-500 text-sm mt-2">Try adjusting your filters</p>
          </div>
        ) : (
          shipments.map((shipment) => {
            const isSelected = selectedShipment?.id === shipment.id

            return (
              <Card
                key={shipment.id}
                className={`hover:shadow-lg transition-all cursor-pointer ${
                  isSelected ? 'ring-2 ring-blue-500 shadow-lg' : ''
                }`}
                onClick={() => onShipmentSelect(isSelected ? null : shipment)}
              >
                <CardContent className="p-5">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${shipment.type === 'LTL' ? 'bg-blue-50' : 'bg-blue-100'}`}>
                        <Truck className={`w-5 h-5 ${shipment.type === 'LTL' ? 'text-blue-600' : 'text-blue-800'}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-gray-900">{shipment.shipmentNumber}</h3>
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${getTypeColor(shipment.type)}`}>
                            {shipment.type}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600">{shipment.carrier}</p>
                      </div>
                    </div>
                    <Badge variant={getStatusVariant(shipment.status)}>
                      {shipment.status}
                    </Badge>
                  </div>

                  {/* Route Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-blue-600 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500">Origin</p>
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {shipment.originWarehouse.name}
                        </p>
                        <p className="text-xs text-gray-600">
                          {shipment.originWarehouse.city}, {shipment.originWarehouse.state}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-green-600 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500">Destination</p>
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {shipment.destinationHub?.name || shipment.finalDestination?.name || 'N/A'}
                        </p>
                        <p className="text-xs text-gray-600">
                          {shipment.destinationHub?.city || shipment.finalDestination?.city}, {shipment.destinationHub?.state || shipment.finalDestination?.state}
                        </p>
                      </div>
                    </div>

                    {shipment.currentLocation && (shipment.status === 'In Transit' || shipment.status === 'Out for Delivery') && (
                      <div className="flex items-start gap-2">
                        <Truck className="w-4 h-4 text-orange-600 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-500">Current Location</p>
                          <p className="text-sm font-medium text-gray-900">
                            {shipment.currentLocation.city}, {shipment.currentLocation.state}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  {shipment.progress !== undefined && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600">Progress</span>
                        <span className="text-xs font-semibold text-gray-900">{shipment.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${shipment.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Stats Row */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <Package className="w-3.5 h-3.5" />
                        <span>{shipment.pallets} pallets</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>{shipment.weight.toLocaleString()} lbs</span>
                      </div>
                    </div>
                    {shipment.estimatedArrival && (
                      <div className="flex items-center gap-1 text-xs text-gray-600">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>ETA: {formatDate(shipment.estimatedArrival)}</span>
                      </div>
                    )}
                  </div>

                  {/* PRO Number */}
                  {shipment.proNumber && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-500">
                        PRO: <span className="font-mono text-gray-900">{shipment.proNumber}</span>
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}
