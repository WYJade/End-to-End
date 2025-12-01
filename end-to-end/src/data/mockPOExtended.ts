/**
 * Extended PO Mock Data
 * 包含 Timeline、Cost Breakdown、GIS位置、Exception等完整数据
 */

import type { PO, POTimelineEvent, POCostBreakdown, POCostItem } from '../types'

// 扩展的PO数据，包含完整信息
export const mockPOsExtended: PO[] = [
  {
    id: '1',
    poNumber: 'PO-2024-001',
    supplier: 'Shenzhen Manufacturing Co.',
    quantity: 5000,
    status: 'In Transit',
    eta: '2024-12-15',
    createdAt: '2024-11-01',
    confirmedAt: '2024-11-03',
    readyAt: '2024-11-15',
    shippedAt: '2024-11-20',
    shipmentId: 'ship-001',
    shipmentIds: ['ship-001'],
    totalValue: 47500,
    items: [
      { sku: 'SKU-001', productName: 'Wireless Mouse', quantity: 3000, unitPrice: 12.5 },
      { sku: 'SKU-002', productName: 'USB Cable', quantity: 2000, unitPrice: 3.5 },
    ],
    supplierLocation: {
      city: 'Shenzhen',
      country: 'China',
      coordinates: [114.06, 22.54]
    },
    destinationWarehouse: {
      name: 'LA Warehouse',
      location: {
        city: 'Los Angeles',
        country: 'USA',
        coordinates: [-118.24, 33.74]
      }
    },
    currentLocation: {
      city: 'Pacific Ocean',
      country: 'International Waters',
      coordinates: [150.00, 25.00]
    },
    timeline: [
      {
        id: 'tl-1',
        eventType: 'Draft',
        eventTime: '2024-11-01T10:30:00Z',
        operator: 'John Doe',
        description: 'PO created',
        location: {
          city: 'Shenzhen',
          country: 'China'
        }
      },
      {
        id: 'tl-2',
        eventType: 'Confirmed',
        eventTime: '2024-11-03T14:15:00Z',
        operator: 'Shenzhen Manufacturing Co.',
        description: 'PO confirmed by supplier',
        location: {
          city: 'Shenzhen',
          country: 'China'
        }
      },
      {
        id: 'tl-3',
        eventType: 'Ready',
        eventTime: '2024-11-15T09:00:00Z',
        operator: 'Shenzhen Manufacturing Co.',
        description: 'Cargo ready for pickup',
        location: {
          city: 'Shenzhen',
          country: 'China'
        }
      },
      {
        id: 'tl-4',
        eventType: 'Shipped',
        eventTime: '2024-11-20T15:45:00Z',
        operator: 'System',
        description: 'Shipped via SHIP-2024-001',
        location: {
          city: 'Shenzhen',
          country: 'China'
        },
        relatedShipmentId: 'ship-001',
        metadata: {
          containerNo: 'CMAU1234567',
          vessel: 'CMA CGM THALASSA',
          port: 'Shenzhen Port'
        }
      },
      {
        id: 'tl-5',
        eventType: 'In Transit',
        eventTime: '2024-11-20T16:00:00Z',
        expectedTime: '2024-12-05T00:00:00Z',
        operator: 'System',
        description: 'In transit to Los Angeles',
        location: {
          city: 'Pacific Ocean',
          country: 'International Waters',
          coordinates: [150.00, 25.00]
        },
        relatedShipmentId: 'ship-001'
      },
      {
        id: 'tl-6',
        eventType: 'Arrived',
        eventTime: '',
        expectedTime: '2024-12-10T00:00:00Z',
        description: 'Expected arrival at Los Angeles Port',
        location: {
          city: 'Los Angeles',
          country: 'USA'
        }
      },
      {
        id: 'tl-7',
        eventType: 'Customs Clearance',
        eventTime: '',
        expectedTime: '2024-12-12T00:00:00Z',
        description: 'Expected customs clearance',
        location: {
          city: 'Los Angeles',
          country: 'USA'
        }
      },
      {
        id: 'tl-8',
        eventType: 'Delivered',
        eventTime: '',
        expectedTime: '2024-12-15T00:00:00Z',
        description: 'Expected delivery to warehouse',
        location: {
          city: 'Los Angeles',
          country: 'USA'
        }
      }
    ],
    costBreakdown: {
      productCost: 47500,
      freightCost: 4300,
      insuranceCost: 475,
      customsCost: 2725,
      warehouseCost: 350,
      otherCost: 150,
      totalCost: 55500,
      currency: 'USD',
      costItems: [
        // Product Cost
        {
          id: 'cost-1',
          category: 'Product',
          costItem: 'Wireless Mouse',
          description: 'SKU-001 × 3,000 units',
          quantity: 3000,
          unitPrice: 12.5,
          amount: 37500,
          currency: 'USD',
          status: 'Confirmed',
          confirmedAt: '2024-11-03T14:15:00Z'
        },
        {
          id: 'cost-2',
          category: 'Product',
          costItem: 'USB Cable',
          description: 'SKU-002 × 2,000 units',
          quantity: 2000,
          unitPrice: 3.5,
          amount: 7000,
          currency: 'USD',
          status: 'Confirmed',
          confirmedAt: '2024-11-03T14:15:00Z'
        },
        // Freight Cost
        {
          id: 'cost-3',
          category: 'Freight',
          costItem: 'Ocean Freight',
          description: '1x40HC container',
          amount: 3500,
          currency: 'USD',
          relatedShipmentId: 'ship-001',
          status: 'Confirmed',
          confirmedAt: '2024-11-20T15:45:00Z'
        },
        {
          id: 'cost-4',
          category: 'Freight',
          costItem: 'Fuel Surcharge',
          amount: 500,
          currency: 'USD',
          relatedShipmentId: 'ship-001',
          status: 'Confirmed',
          confirmedAt: '2024-11-20T15:45:00Z'
        },
        {
          id: 'cost-5',
          category: 'Freight',
          costItem: 'Terminal Handling',
          amount: 300,
          currency: 'USD',
          relatedShipmentId: 'ship-001',
          status: 'Confirmed',
          confirmedAt: '2024-11-20T15:45:00Z'
        },
        // Insurance Cost
        {
          id: 'cost-6',
          category: 'Insurance',
          costItem: 'Cargo Insurance',
          description: '1% of product value',
          amount: 475,
          currency: 'USD',
          relatedShipmentId: 'ship-001',
          status: 'Confirmed',
          confirmedAt: '2024-11-20T15:45:00Z'
        },
        // Customs Cost
        {
          id: 'cost-7',
          category: 'Customs',
          costItem: 'Customs Duty',
          description: '5% of product value',
          amount: 2375,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-12-12T00:00:00Z'
        },
        {
          id: 'cost-8',
          category: 'Customs',
          costItem: 'Customs Broker Fee',
          amount: 200,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-12-12T00:00:00Z'
        },
        {
          id: 'cost-9',
          category: 'Customs',
          costItem: 'Port Fees',
          amount: 150,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-12-12T00:00:00Z'
        },
        // Warehouse Cost
        {
          id: 'cost-10',
          category: 'Warehouse',
          costItem: 'Receiving Fee',
          amount: 100,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-12-15T00:00:00Z'
        },
        {
          id: 'cost-11',
          category: 'Warehouse',
          costItem: 'Putaway Fee',
          amount: 50,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-12-15T00:00:00Z'
        },
        {
          id: 'cost-12',
          category: 'Warehouse',
          costItem: 'Storage Fee',
          description: 'Estimated for 30 days',
          amount: 200,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-12-15T00:00:00Z'
        },
        // Other Cost
        {
          id: 'cost-13',
          category: 'Other',
          costItem: 'Documentation Fee',
          amount: 50,
          currency: 'USD',
          status: 'Confirmed',
          confirmedAt: '2024-11-20T15:45:00Z'
        },
        {
          id: 'cost-14',
          category: 'Other',
          costItem: 'Miscellaneous',
          amount: 100,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-12-15T00:00:00Z'
        }
      ]
    },
    exceptionIds: ['exc-1']
  },
  {
    id: '2',
    poNumber: 'PO-2024-002',
    supplier: 'Guangzhou Electronics Ltd.',
    quantity: 3000,
    status: 'Confirmed',
    eta: '2024-12-20',
    createdAt: '2024-11-05',
    confirmedAt: '2024-11-07',
    totalValue: 75000,
    items: [
      { sku: 'SKU-003', productName: 'Bluetooth Speaker', quantity: 3000, unitPrice: 25.0 },
    ],
    supplierLocation: {
      city: 'Guangzhou',
      country: 'China',
      coordinates: [113.23, 23.16]
    },
    destinationWarehouse: {
      name: 'LA Warehouse',
      location: {
        city: 'Los Angeles',
        country: 'USA',
        coordinates: [-118.24, 33.74]
      }
    },
    timeline: [
      {
        id: 'tl-2-1',
        eventType: 'Draft',
        eventTime: '2024-11-05T09:00:00Z',
        operator: 'Jane Smith',
        description: 'PO created',
        location: {
          city: 'Guangzhou',
          country: 'China'
        }
      },
      {
        id: 'tl-2-2',
        eventType: 'Confirmed',
        eventTime: '2024-11-07T11:30:00Z',
        operator: 'Guangzhou Electronics Ltd.',
        description: 'PO confirmed by supplier',
        location: {
          city: 'Guangzhou',
          country: 'China'
        }
      },
      {
        id: 'tl-2-3',
        eventType: 'Ready',
        eventTime: '',
        expectedTime: '2024-11-20T00:00:00Z',
        description: 'Expected cargo ready date',
        location: {
          city: 'Guangzhou',
          country: 'China'
        }
      },
      {
        id: 'tl-2-4',
        eventType: 'Shipped',
        eventTime: '',
        expectedTime: '2024-11-25T00:00:00Z',
        description: 'Expected shipment date',
        location: {
          city: 'Guangzhou',
          country: 'China'
        }
      }
    ],
    costBreakdown: {
      productCost: 75000,
      freightCost: 0,
      insuranceCost: 0,
      customsCost: 0,
      warehouseCost: 0,
      otherCost: 0,
      totalCost: 75000,
      currency: 'USD',
      costItems: [
        {
          id: 'cost-2-1',
          category: 'Product',
          costItem: 'Bluetooth Speaker',
          description: 'SKU-003 × 3,000 units',
          quantity: 3000,
          unitPrice: 25.0,
          amount: 75000,
          currency: 'USD',
          status: 'Confirmed',
          confirmedAt: '2024-11-07T11:30:00Z'
        }
      ]
    }
  },
  {
    id: '3',
    poNumber: 'PO-2024-003',
    supplier: 'Dongguan Tech Manufacturing',
    quantity: 8000,
    status: 'Ready',
    eta: '2024-12-10',
    createdAt: '2024-10-28',
    confirmedAt: '2024-10-30',
    readyAt: '2024-11-12',
    shipmentId: 'ship-002',
    shipmentIds: ['ship-002'],
    totalValue: 28500,
    items: [
      { sku: 'SKU-004', productName: 'Phone Case', quantity: 5000, unitPrice: 4.5 },
      { sku: 'SKU-005', productName: 'Screen Protector', quantity: 3000, unitPrice: 2.0 },
    ],
    supplierLocation: {
      city: 'Dongguan',
      country: 'China',
      coordinates: [113.75, 23.05]
    },
    destinationWarehouse: {
      name: 'NY Warehouse',
      location: {
        city: 'New York',
        country: 'USA',
        coordinates: [-74.0, 40.7]
      }
    },
    timeline: [
      {
        id: 'tl-3-1',
        eventType: 'Draft',
        eventTime: '2024-10-28T08:00:00Z',
        operator: 'Mike Johnson',
        description: 'PO created',
        location: {
          city: 'Dongguan',
          country: 'China'
        }
      },
      {
        id: 'tl-3-2',
        eventType: 'Confirmed',
        eventTime: '2024-10-30T10:00:00Z',
        operator: 'Dongguan Tech Manufacturing',
        description: 'PO confirmed by supplier',
        location: {
          city: 'Dongguan',
          country: 'China'
        }
      },
      {
        id: 'tl-3-3',
        eventType: 'Ready',
        eventTime: '2024-11-12T09:00:00Z',
        operator: 'Dongguan Tech Manufacturing',
        description: 'Cargo ready for pickup',
        location: {
          city: 'Dongguan',
          country: 'China'
        }
      },
      {
        id: 'tl-3-4',
        eventType: 'Shipped',
        eventTime: '',
        expectedTime: '2024-11-18T00:00:00Z',
        description: 'Expected shipment date',
        location: {
          city: 'Dongguan',
          country: 'China'
        }
      }
    ],
    costBreakdown: {
      productCost: 28500,
      freightCost: 2800,
      insuranceCost: 285,
      customsCost: 1710,
      warehouseCost: 200,
      otherCost: 100,
      totalCost: 33595,
      currency: 'USD',
      costItems: [
        {
          id: 'cost-3-1',
          category: 'Product',
          costItem: 'Phone Case',
          description: 'SKU-004 × 5,000 units',
          quantity: 5000,
          unitPrice: 4.5,
          amount: 22500,
          currency: 'USD',
          status: 'Confirmed',
          confirmedAt: '2024-10-30T10:00:00Z'
        },
        {
          id: 'cost-3-2',
          category: 'Product',
          costItem: 'Screen Protector',
          description: 'SKU-005 × 3,000 units',
          quantity: 3000,
          unitPrice: 2.0,
          amount: 6000,
          currency: 'USD',
          status: 'Confirmed',
          confirmedAt: '2024-10-30T10:00:00Z'
        },
        {
          id: 'cost-3-3',
          category: 'Freight',
          costItem: 'Ocean Freight',
          description: '1x40HC container',
          amount: 2800,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-11-18T00:00:00Z'
        },
        {
          id: 'cost-3-4',
          category: 'Insurance',
          costItem: 'Cargo Insurance',
          description: '1% of product value',
          amount: 285,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-11-18T00:00:00Z'
        },
        {
          id: 'cost-3-5',
          category: 'Customs',
          costItem: 'Customs Duty',
          description: '6% of product value',
          amount: 1710,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-12-05T00:00:00Z'
        },
        {
          id: 'cost-3-6',
          category: 'Warehouse',
          costItem: 'Receiving & Putaway',
          amount: 200,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-12-10T00:00:00Z'
        },
        {
          id: 'cost-3-7',
          category: 'Other',
          costItem: 'Documentation Fee',
          amount: 100,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-11-18T00:00:00Z'
        }
      ]
    }
  },
  {
    id: '4',
    poNumber: 'PO-2024-004',
    supplier: 'Shenzhen Manufacturing Co.',
    quantity: 2000,
    status: 'Draft',
    eta: '2024-12-25',
    createdAt: '2024-11-10',
    totalValue: 36000,
    items: [
      { sku: 'SKU-006', productName: 'Power Bank', quantity: 2000, unitPrice: 18.0 },
    ],
    supplierLocation: {
      city: 'Shenzhen',
      country: 'China',
      coordinates: [114.06, 22.54]
    },
    destinationWarehouse: {
      name: 'LA Warehouse',
      location: {
        city: 'Los Angeles',
        country: 'USA',
        coordinates: [-118.24, 33.74]
      }
    },
    timeline: [
      {
        id: 'tl-4-1',
        eventType: 'Draft',
        eventTime: '2024-11-10T10:00:00Z',
        operator: 'Sarah Lee',
        description: 'PO created',
        location: {
          city: 'Shenzhen',
          country: 'China'
        }
      },
      {
        id: 'tl-4-2',
        eventType: 'Confirmed',
        eventTime: '',
        expectedTime: '2024-11-12T00:00:00Z',
        description: 'Waiting for supplier confirmation',
        location: {
          city: 'Shenzhen',
          country: 'China'
        }
      }
    ],
    costBreakdown: {
      productCost: 36000,
      freightCost: 0,
      insuranceCost: 0,
      customsCost: 0,
      warehouseCost: 0,
      otherCost: 0,
      totalCost: 36000,
      currency: 'USD',
      costItems: [
        {
          id: 'cost-4-1',
          category: 'Product',
          costItem: 'Power Bank',
          description: 'SKU-006 × 2,000 units',
          quantity: 2000,
          unitPrice: 18.0,
          amount: 36000,
          currency: 'USD',
          status: 'Estimated',
          occurredAt: '2024-11-10T10:00:00Z'
        }
      ]
    }
  },
  {
    id: '5',
    poNumber: 'PO-2023-089',
    supplier: 'Shanghai Tech Co.',
    quantity: 4000,
    status: 'Completed',
    eta: '2024-10-15',
    createdAt: '2024-09-01',
    confirmedAt: '2024-09-03',
    readyAt: '2024-09-15',
    shippedAt: '2024-09-20',
    actualArrivalAt: '2024-10-12',
    shipmentId: 'ship-003',
    shipmentIds: ['ship-003'],
    totalValue: 52000,
    items: [
      { sku: 'SKU-007', productName: 'Keyboard', quantity: 4000, unitPrice: 13.0 },
    ],
    supplierLocation: {
      city: 'Shanghai',
      country: 'China',
      coordinates: [121.47, 31.23]
    },
    destinationWarehouse: {
      name: 'LA Warehouse',
      location: {
        city: 'Los Angeles',
        country: 'USA',
        coordinates: [-118.24, 33.74]
      }
    },
    timeline: [
      {
        id: 'tl-5-1',
        eventType: 'Draft',
        eventTime: '2024-09-01T08:00:00Z',
        operator: 'Tom Wilson',
        description: 'PO created',
        location: {
          city: 'Shanghai',
          country: 'China'
        }
      },
      {
        id: 'tl-5-2',
        eventType: 'Confirmed',
        eventTime: '2024-09-03T10:00:00Z',
        operator: 'Shanghai Tech Co.',
        description: 'PO confirmed by supplier',
        location: {
          city: 'Shanghai',
          country: 'China'
        }
      },
      {
        id: 'tl-5-3',
        eventType: 'Ready',
        eventTime: '2024-09-15T09:00:00Z',
        operator: 'Shanghai Tech Co.',
        description: 'Cargo ready for pickup',
        location: {
          city: 'Shanghai',
          country: 'China'
        }
      },
      {
        id: 'tl-5-4',
        eventType: 'Shipped',
        eventTime: '2024-09-20T14:00:00Z',
        operator: 'System',
        description: 'Shipped via SHIP-2023-089',
        location: {
          city: 'Shanghai',
          country: 'China'
        },
        relatedShipmentId: 'ship-003',
        metadata: {
          containerNo: 'MSCU7890123',
          vessel: 'MSC ATHENS',
          port: 'Shanghai Port'
        }
      },
      {
        id: 'tl-5-5',
        eventType: 'Arrived',
        eventTime: '2024-10-12T08:00:00Z',
        operator: 'System',
        description: 'Arrived at Los Angeles Port',
        location: {
          city: 'Los Angeles',
          country: 'USA'
        },
        relatedShipmentId: 'ship-003'
      },
      {
        id: 'tl-5-6',
        eventType: 'Customs Clearance',
        eventTime: '2024-10-14T10:00:00Z',
        operator: 'Customs Broker',
        description: 'Customs clearance completed',
        location: {
          city: 'Los Angeles',
          country: 'USA'
        },
        relatedShipmentId: 'ship-003'
      },
      {
        id: 'tl-5-7',
        eventType: 'Delivered',
        eventTime: '2024-10-15T16:00:00Z',
        operator: 'Warehouse',
        description: 'Delivered to LA Warehouse',
        location: {
          city: 'Los Angeles',
          country: 'USA'
        },
        relatedShipmentId: 'ship-003'
      },
      {
        id: 'tl-5-8',
        eventType: 'Putaway Completed',
        eventTime: '2024-10-16T12:00:00Z',
        operator: 'Warehouse',
        description: 'Putaway completed',
        location: {
          city: 'Los Angeles',
          country: 'USA'
        },
        relatedShipmentId: 'ship-003'
      }
    ],
    costBreakdown: {
      productCost: 52000,
      freightCost: 4200,
      insuranceCost: 520,
      customsCost: 3120,
      warehouseCost: 300,
      otherCost: 120,
      totalCost: 60260,
      currency: 'USD',
      costItems: [
        {
          id: 'cost-5-1',
          category: 'Product',
          costItem: 'Keyboard',
          description: 'SKU-007 × 4,000 units',
          quantity: 4000,
          unitPrice: 13.0,
          amount: 52000,
          currency: 'USD',
          status: 'Paid',
          confirmedAt: '2024-09-03T10:00:00Z',
          paidAt: '2024-09-05T00:00:00Z'
        },
        {
          id: 'cost-5-2',
          category: 'Freight',
          costItem: 'Ocean Freight',
          description: '1x40HC container',
          amount: 4200,
          currency: 'USD',
          relatedShipmentId: 'ship-003',
          invoiceNumber: 'INV-2024-089',
          status: 'Paid',
          confirmedAt: '2024-09-20T14:00:00Z',
          paidAt: '2024-09-25T00:00:00Z'
        },
        {
          id: 'cost-5-3',
          category: 'Insurance',
          costItem: 'Cargo Insurance',
          description: '1% of product value',
          amount: 520,
          currency: 'USD',
          relatedShipmentId: 'ship-003',
          status: 'Paid',
          confirmedAt: '2024-09-20T14:00:00Z',
          paidAt: '2024-09-25T00:00:00Z'
        },
        {
          id: 'cost-5-4',
          category: 'Customs',
          costItem: 'Customs Duty',
          description: '6% of product value',
          amount: 3120,
          currency: 'USD',
          invoiceNumber: 'CUSTOMS-2024-089',
          status: 'Paid',
          confirmedAt: '2024-10-14T10:00:00Z',
          paidAt: '2024-10-16T00:00:00Z'
        },
        {
          id: 'cost-5-5',
          category: 'Warehouse',
          costItem: 'Receiving & Putaway',
          amount: 300,
          currency: 'USD',
          status: 'Paid',
          confirmedAt: '2024-10-16T12:00:00Z',
          paidAt: '2024-10-18T00:00:00Z'
        },
        {
          id: 'cost-5-6',
          category: 'Other',
          costItem: 'Documentation Fee',
          amount: 120,
          currency: 'USD',
          status: 'Paid',
          confirmedAt: '2024-09-20T14:00:00Z',
          paidAt: '2024-09-25T00:00:00Z'
        }
      ]
    }
  }
]

// 获取PO的完整数据（合并基础数据和扩展数据）
export function getPOExtended(poId: string): PO | undefined {
  return mockPOsExtended.find(po => po.id === poId)
}

// 获取所有PO的扩展数据
export function getAllPOsExtended(): PO[] {
  return mockPOsExtended
}

