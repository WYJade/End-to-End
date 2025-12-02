/**
 * Mock Outbound Tracking Data
 * US 国内出库跟踪：LTL/FTL 和 Last Mile
 */

import type { LTLFTLShipment, LastMileDelivery } from '@/types/outbound'

// LTL/FTL Shipments
export const mockLTLFTLShipments: LTLFTLShipment[] = [
  {
    id: 'ltl-001',
    shipmentNumber: 'LTL-2024-001',
    type: 'LTL',
    status: 'In Transit',
    carrier: 'FedEx Freight',
    proNumber: 'PRO123456789',
    originWarehouse: {
      id: 'W-001',
      name: 'Los Angeles Distribution Center',
      city: 'Los Angeles',
      state: 'CA',
      coordinates: [-118.24, 33.74]
    },
    destinationHub: {
      name: 'Phoenix Distribution Hub',
      city: 'Phoenix',
      state: 'AZ',
      coordinates: [-112.07, 33.45]
    },
    currentLocation: {
      city: 'Blythe',
      state: 'CA',
      coordinates: [-114.60, 33.61],
      timestamp: '2024-12-08T14:30:00Z'
    },
    progress: 65,
    estimatedArrival: '2024-12-09T10:00:00Z',
    pallets: 8,
    weight: 3200,
    volume: 450,
    // Sales Order 关联
    salesOrderIds: ['so-001', 'so-002', 'so-003'],
    salesOrderCount: 3,
    totalPackages: 15,
    outboundDate: '2024-12-08',
    lastMileDeliveryIds: ['lm-001']
  },
  {
    id: 'ftl-001',
    shipmentNumber: 'FTL-2024-001',
    type: 'FTL',
    status: 'In Transit',
    carrier: 'XPO Logistics',
    proNumber: 'PRO987654321',
    originWarehouse: {
      id: 'W-002',
      name: 'New York Warehouse',
      city: 'New York',
      state: 'NY',
      coordinates: [-74.0, 40.7]
    },
    destinationHub: {
      name: 'Chicago Distribution Hub',
      city: 'Chicago',
      state: 'IL',
      coordinates: [-87.63, 41.88]
    },
    currentLocation: {
      city: 'Cleveland',
      state: 'OH',
      coordinates: [-81.69, 41.50],
      timestamp: '2024-12-08T16:45:00Z'
    },
    progress: 75,
    estimatedArrival: '2024-12-09T08:00:00Z',
    pallets: 24,
    weight: 42000,
    volume: 2800,
    // Sales Order 关联
    salesOrderIds: ['so-004', 'so-005'],
    salesOrderCount: 2,
    totalPackages: 8,
    outboundDate: '2024-12-08',
    lastMileDeliveryIds: ['lm-002']
  },
  {
    id: 'ltl-002',
    shipmentNumber: 'LTL-2024-002',
    type: 'LTL',
    status: 'At Hub',
    carrier: 'Old Dominion Freight',
    proNumber: 'PRO456789123',
    originWarehouse: {
      id: 'W-001',
      name: 'Los Angeles Distribution Center',
      city: 'Los Angeles',
      state: 'CA',
      coordinates: [-118.24, 33.74]
    },
    destinationHub: {
      name: 'Seattle Distribution Hub',
      city: 'Seattle',
      state: 'WA',
      coordinates: [-122.33, 47.61]
    },
    currentLocation: {
      city: 'Seattle',
      state: 'WA',
      coordinates: [-122.33, 47.61],
      timestamp: '2024-12-08T12:00:00Z'
    },
    progress: 90,
    estimatedArrival: '2024-12-08T18:00:00Z',
    pallets: 12,
    weight: 4800,
    volume: 680,
    // Sales Order 关联
    salesOrderIds: ['so-006'],
    salesOrderCount: 1,
    totalPackages: 5,
    outboundDate: '2024-12-08',
    lastMileDeliveryIds: ['lm-003']
  }
]

// Last Mile Deliveries
export const mockLastMileDeliveries: LastMileDelivery[] = [
  {
    id: 'lm-001',
    deliveryNumber: 'LM-2024-001',
    status: 'Out for Delivery',
    carrier: 'UPS',
    trackingNumber: '1Z999AA10123456784',
    originHub: {
      name: 'Phoenix Distribution Hub',
      city: 'Phoenix',
      state: 'AZ',
      coordinates: [-112.07, 33.45]
    },
    destination: {
      name: 'John Smith',
      address: '123 Main St',
      city: 'Tucson',
      state: 'AZ',
      zipCode: '85701',
      coordinates: [-110.97, 32.22]
    },
    currentLocation: {
      city: 'Tucson',
      state: 'AZ',
      coordinates: [-110.97, 32.22],
      timestamp: '2024-12-08T15:30:00Z'
    },
    progress: 95,
    estimatedDelivery: '2024-12-08T17:00:00Z',
    packages: 3,
    driverName: 'Mike Johnson',
    vehicleNumber: 'UPS-789',
    // Sales Order 关联
    salesOrderIds: ['so-001', 'so-002'],
    salesOrderCount: 2,
    ltlftlShipmentId: 'ltl-001',
    weight: 12.5
  },
  {
    id: 'lm-002',
    deliveryNumber: 'LM-2024-002',
    status: 'In Transit',
    carrier: 'FedEx Ground',
    trackingNumber: '123456789012',
    originHub: {
      name: 'Chicago Distribution Hub',
      city: 'Chicago',
      state: 'IL',
      coordinates: [-87.63, 41.88]
    },
    destination: {
      name: 'Sarah Williams',
      address: '456 Oak Ave',
      city: 'Milwaukee',
      state: 'WI',
      zipCode: '53202',
      coordinates: [-87.91, 43.04]
    },
    currentLocation: {
      city: 'Kenosha',
      state: 'WI',
      coordinates: [-87.81, 42.58],
      timestamp: '2024-12-08T14:15:00Z'
    },
    progress: 70,
    estimatedDelivery: '2024-12-09T10:00:00Z',
    packages: 2,
    driverName: 'David Brown',
    vehicleNumber: 'FDX-456',
    // Sales Order 关联
    salesOrderIds: ['so-004', 'so-005'],
    salesOrderCount: 2,
    ltlftlShipmentId: 'ftl-001',
    weight: 8.3
  },
  {
    id: 'lm-003',
    deliveryNumber: 'LM-2024-003',
    status: 'In Transit',
    carrier: 'Amazon Logistics',
    trackingNumber: 'TBA123456789',
    originHub: {
      name: 'Seattle Distribution Hub',
      city: 'Seattle',
      state: 'WA',
      coordinates: [-122.33, 47.61]
    },
    destination: {
      name: 'Emily Davis',
      address: '789 Pine St',
      city: 'Portland',
      state: 'OR',
      zipCode: '97204',
      coordinates: [-122.68, 45.52]
    },
    currentLocation: {
      city: 'Vancouver',
      state: 'WA',
      coordinates: [-122.66, 45.64],
      timestamp: '2024-12-08T13:20:00Z'
    },
    progress: 60,
    estimatedDelivery: '2024-12-09T14:00:00Z',
    packages: 1,
    driverName: 'Lisa Anderson',
    vehicleNumber: 'AMZ-123',
    // Sales Order 关联
    salesOrderIds: ['so-006'],
    salesOrderCount: 1,
    ltlftlShipmentId: 'ltl-002',
    weight: 5.2
  },
  {
    id: 'lm-004',
    deliveryNumber: 'LM-2024-004',
    status: 'Delivered',
    carrier: 'USPS',
    trackingNumber: '9400111899223197428490',
    originHub: {
      name: 'Los Angeles Distribution Hub',
      city: 'Los Angeles',
      state: 'CA',
      coordinates: [-118.24, 33.74]
    },
    destination: {
      name: 'Robert Taylor',
      address: '321 Elm St',
      city: 'San Diego',
      state: 'CA',
      zipCode: '92101',
      coordinates: [-117.16, 32.72]
    },
    currentLocation: {
      city: 'San Diego',
      state: 'CA',
      coordinates: [-117.16, 32.72],
      timestamp: '2024-12-08T11:00:00Z'
    },
    progress: 100,
    estimatedDelivery: '2024-12-08T12:00:00Z',
    actualDelivery: '2024-12-08T11:45:00Z',
    packages: 5,
    driverName: 'James Wilson',
    vehicleNumber: 'USPS-890',
    // Sales Order 关联
    salesOrderIds: ['so-007', 'so-008'],
    salesOrderCount: 2,
    weight: 15.8
  },
  {
    id: 'lm-005',
    deliveryNumber: 'LM-2024-005',
    status: 'Pending',
    carrier: 'DHL eCommerce',
    originHub: {
      name: 'New York Distribution Hub',
      city: 'New York',
      state: 'NY',
      coordinates: [-74.0, 40.7]
    },
    destination: {
      name: 'Maria Garcia',
      address: '654 Maple Dr',
      city: 'Boston',
      state: 'MA',
      zipCode: '02101',
      coordinates: [-71.06, 42.36]
    },
    progress: 0,
    estimatedDelivery: '2024-12-10T16:00:00Z',
    packages: 2,
    // Sales Order 关联
    salesOrderIds: ['so-009'],
    salesOrderCount: 1,
    weight: 6.7
  }
]

