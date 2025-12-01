import React, { useState } from 'react'
import { Search, X, Package, Ship, MapPin, Calendar, FileText } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'

interface ShipmentInfo {
  id: string
  title: string
  mode: string
  route: string
  carrier: string
  status: string
  orders: string[]
  containers: string[]
  mbl: string
  hbl: string
  origin: {
    location: string
    shippedFrom: string
    delivered: string
    departed: string
  }
  destination: {
    location: string
    deliveringTo: string
    estArrival: string
  }
}

// Mock shipment data
const mockShipments: Record<string, ShipmentInfo> = {
  'FLEX-1059179': {
    id: 'FLEX-1059179',
    title: 'Ceramic Plates and Bowls Set',
    mode: 'Flexport freight',
    route: 'Ocean FCL, Buyer\'s consolidation',
    carrier: 'Hapag-Lloyd',
    status: 'In Transit to Port of Arrival',
    orders: ['PO-3R34D', 'PO-3458A', 'PO-4568E', 'PO-4575B'],
    containers: ['CONT6671893', 'CONT6645665', 'CONT6645665'],
    mbl: 'MSCU123456789',
    hbl: 'FWDHBL987654321',
    origin: {
      location: 'Yantian, China',
      shippedFrom: 'Home Goods Factory',
      delivered: 'Aug 10, 2025 PST',
      departed: 'Aug 11, 2025 PST'
    },
    destination: {
      location: 'Los Angeles, CA',
      deliveringTo: 'Home Goods Warehouse',
      estArrival: 'Apr 4, 2025 PST'
    }
  },
  'SHP-2024-001': {
    id: 'SHP-2024-001',
    title: 'Electronics Components',
    mode: 'Air Freight',
    route: 'Air Express',
    carrier: 'DHL',
    status: 'Customs Clearance',
    orders: ['PO-1234A'],
    containers: ['CONT7781234'],
    mbl: 'AIR123456',
    hbl: 'DHL987654',
    origin: {
      location: 'Shanghai, China',
      shippedFrom: 'Electronics Hub',
      delivered: 'Nov 15, 2024',
      departed: 'Nov 16, 2024'
    },
    destination: {
      location: 'New York, NY',
      deliveringTo: 'Electronics Warehouse',
      estArrival: 'Nov 20, 2024'
    }
  }
}

interface ShipmentSearchProps {
  onClose?: () => void
}

export function ShipmentSearch({ onClose }: ShipmentSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedShipment, setSelectedShipment] = useState<ShipmentInfo | null>(null)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const shipment = mockShipments[searchQuery.toUpperCase()]
    if (shipment) {
      setSelectedShipment(shipment)
    } else {
      setSelectedShipment(null)
      alert('Shipment not found. Try: FLEX-1059179 or SHP-2024-001')
    }
  }

  const handleClear = () => {
    setSearchQuery('')
    setSelectedShipment(null)
  }

  return (
    <>
      {/* Search Bar - Compact Toolbar Style */}
      <form onSubmit={handleSearch} className="flex items-center gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Shipment ID (e.g., FLEX-1059179)"
            className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          Search
        </button>
      </form>

      {/* Shipment Details - Popup */}
      {selectedShipment && (
        <Card className="absolute top-16 left-4 right-4 max-w-2xl z-20 shadow-2xl max-h-[500px] overflow-y-auto">
          <CardContent className="p-4">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-bold text-gray-900">{selectedShipment.id}</h3>
                </div>
                <p className="text-sm font-medium text-gray-700">{selectedShipment.title}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {selectedShipment.mode} • {selectedShipment.route} • {selectedShipment.carrier}
                </p>
              </div>
              <button
                onClick={handleClear}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Orders */}
            <div className="mb-4 pb-4 border-b border-gray-200">
              <p className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
                <Package className="w-4 h-4 mr-2" />
                Orders attached:
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedShipment.orders.map((order) => (
                  <a
                    key={order}
                    href="#"
                    className="text-xs text-blue-600 hover:underline px-2 py-1 bg-blue-50 rounded"
                  >
                    {order}
                  </a>
                ))}
              </div>
            </div>

            {/* Containers */}
            <div className="mb-4 pb-4 border-b border-gray-200">
              <p className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
                <Ship className="w-4 h-4 mr-2" />
                Containers:
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedShipment.containers.map((container, idx) => (
                  <span key={idx} className="text-xs text-gray-700 px-2 py-1 bg-gray-100 rounded">
                    📦 {container}
                  </span>
                ))}
              </div>
            </div>

            {/* MBL & HBL */}
            <div className="mb-4 pb-4 border-b border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="font-semibold text-gray-700">MBL#:</span>
                  <span className="ml-2 text-gray-600">{selectedShipment.mbl}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">HBL#:</span>
                  <span className="ml-2 text-gray-600">{selectedShipment.hbl}</span>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="mb-4 pb-4 border-b border-gray-200">
              <p className="text-sm font-semibold text-gray-900 mb-2">{selectedShipment.status}</p>
              <div className="relative pt-2">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <div className="ml-2 text-xs text-gray-600">Origin</div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                    <div className="ml-2 text-xs text-gray-600">Destination</div>
                  </div>
                </div>
                <div className="h-1 bg-gray-200 rounded-full">
                  <div className="h-1 bg-blue-600 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
            </div>

            {/* Origin & Destination */}
            <div className="grid grid-cols-2 gap-4">
              {/* Origin */}
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-1">{selectedShipment.origin.location}</p>
                <p className="text-xs text-gray-600">Shipped from: {selectedShipment.origin.shippedFrom}</p>
                <p className="text-xs text-gray-600">Delivered: {selectedShipment.origin.delivered}</p>
                <p className="text-xs text-gray-600">Departed: {selectedShipment.origin.departed}</p>
              </div>

              {/* Destination */}
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-1">{selectedShipment.destination.location}</p>
                <p className="text-xs text-gray-600">Delivering to: {selectedShipment.destination.deliveringTo}</p>
                <p className="text-xs text-gray-600">Est. Arrival: {selectedShipment.destination.estArrival}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}

