/**
 * Outbound Tracking Types
 * US 国内出库跟踪：LTL/FTL 和 Last Mile
 */

export type OutboundShipmentType = 'LTL' | 'FTL'
export type OutboundShipmentStatus = 'Pending' | 'In Transit' | 'At Hub' | 'Out for Delivery' | 'Delivered' | 'Exception'

export interface LTLFTLShipment {
  id: string
  shipmentNumber: string
  type: OutboundShipmentType // 'LTL' 或 'FTL'
  status: OutboundShipmentStatus
  carrier: string
  proNumber?: string // PRO Number for LTL/FTL
  originWarehouse: {
    id: string
    name: string
    city: string
    state: string
    coordinates: [number, number]
  }
  destinationHub?: {
    name: string
    city: string
    state: string
    coordinates: [number, number]
  }
  finalDestination?: {
    name: string
    city: string
    state: string
    coordinates: [number, number]
  }
  currentLocation?: {
    city: string
    state: string
    coordinates: [number, number]
    timestamp?: string
  }
  progress?: number // 0-100
  estimatedArrival?: string
  actualArrival?: string
  pallets?: number
  weight?: number // lbs
  volume?: number // cubic feet
}

export interface LastMileDelivery {
  id: string
  deliveryNumber: string
  status: OutboundShipmentStatus
  carrier: string
  trackingNumber?: string
  originHub: {
    name: string
    city: string
    state: string
    coordinates: [number, number]
  }
  destination: {
    name: string
    address: string
    city: string
    state: string
    zipCode: string
    coordinates: [number, number]
  }
  currentLocation?: {
    city: string
    state: string
    coordinates: [number, number]
    timestamp?: string
  }
  progress?: number // 0-100
  estimatedDelivery?: string
  actualDelivery?: string
  packages?: number
  driverName?: string
  vehicleNumber?: string
}

