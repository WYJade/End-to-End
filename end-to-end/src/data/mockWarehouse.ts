/**
 * Mock Data for Warehouse Inbound/Outbound
 */

import type {
  InboundPlan,
  OutboundPlan,
  InboundRecord,
  OutboundRecord,
} from '@/types/warehouse'

// ==================== Inbound Plans ====================

export const mockInboundPlans: InboundPlan[] = [
  {
    id: 'inbound-001',
    planNumber: 'IN-2024-001',
    poId: 'po-001',
    poNumber: 'PO-2024-001',
    warehouseId: 'W-001',
    warehouseName: 'Los Angeles Distribution Center',
    warehouseCoordinates: [-118.24, 33.74],
    supplierId: 'supplier-001',
    supplierName: 'ABC Supplier',
    supplierLocation: {
      city: 'Shenzhen',
      state: 'Guangdong',
      country: 'China',
      coordinates: [114.07, 22.62]
    },
    status: 'In Transit',
    plannedArrivalDate: '2024-12-10',
    items: [
      {
        id: 'item-001',
        sku: 'SKU-001',
        productName: 'Wireless Mouse',
        plannedQuantity: 1000,
        receivedQuantity: 0,
        qcPassedQuantity: 0,
        putawayQuantity: 0,
        unitPrice: 24.99,
        status: 'Pending'
      },
      {
        id: 'item-002',
        sku: 'SKU-002',
        productName: 'USB Cable',
        plannedQuantity: 500,
        receivedQuantity: 0,
        qcPassedQuantity: 0,
        putawayQuantity: 0,
        unitPrice: 9.99,
        status: 'Pending'
      }
    ],
    totalQuantity: 1500,
    receivedQuantity: 0,
    qcPassedQuantity: 0,
    putawayQuantity: 0,
    createdAt: '2024-12-01T10:00:00Z',
    updatedAt: '2024-12-08T10:00:00Z'
  },
  {
    id: 'inbound-002',
    planNumber: 'IN-2024-002',
    poId: 'po-002',
    poNumber: 'PO-2024-002',
    warehouseId: 'W-001',
    warehouseName: 'Los Angeles Distribution Center',
    warehouseCoordinates: [-118.24, 33.74],
    supplierId: 'supplier-002',
    supplierName: 'XYZ Manufacturer',
    supplierLocation: {
      city: 'Shanghai',
      state: 'Shanghai',
      country: 'China',
      coordinates: [121.47, 31.23]
    },
    status: 'Arrived',
    plannedArrivalDate: '2024-12-08',
    actualArrivalDate: '2024-12-08',
    items: [
      {
        id: 'item-003',
        sku: 'SKU-003',
        productName: 'Bluetooth Speaker',
        plannedQuantity: 200,
        receivedQuantity: 200,
        qcPassedQuantity: 195,
        putawayQuantity: 0,
        unitPrice: 59.99,
        location: 'A-01-01',
        status: 'QC_Passed'
      }
    ],
    totalQuantity: 200,
    receivedQuantity: 200,
    qcPassedQuantity: 195,
    putawayQuantity: 0,
    createdAt: '2024-12-01T10:00:00Z',
    updatedAt: '2024-12-08T14:00:00Z'
  },
  {
    id: 'inbound-003',
    planNumber: 'IN-2024-003',
    poId: 'po-003',
    poNumber: 'PO-2024-003',
    warehouseId: 'W-002',
    warehouseName: 'New York Warehouse',
    warehouseCoordinates: [-74.0, 40.7],
    supplierId: 'supplier-001',
    supplierName: 'ABC Supplier',
    supplierLocation: {
      city: 'Shenzhen',
      state: 'Guangdong',
      country: 'China',
      coordinates: [114.07, 22.62]
    },
    status: 'Planned',
    plannedArrivalDate: '2024-12-15',
    items: [
      {
        id: 'item-004',
        sku: 'SKU-004',
        productName: 'Phone Case',
        plannedQuantity: 300,
        receivedQuantity: 0,
        qcPassedQuantity: 0,
        putawayQuantity: 0,
        unitPrice: 14.99,
        status: 'Pending'
      }
    ],
    totalQuantity: 300,
    receivedQuantity: 0,
    qcPassedQuantity: 0,
    putawayQuantity: 0,
    createdAt: '2024-12-05T10:00:00Z',
    updatedAt: '2024-12-05T10:00:00Z'
  },
  {
    id: 'inbound-004',
    planNumber: 'IN-2024-004',
    poId: 'po-004',
    poNumber: 'PO-2024-004',
    warehouseId: 'W-001',
    warehouseName: 'Los Angeles Distribution Center',
    warehouseCoordinates: [-118.24, 33.74],
    supplierId: 'supplier-003',
    supplierName: 'DEF Trading',
    supplierLocation: {
      city: 'Guangzhou',
      state: 'Guangdong',
      country: 'China',
      coordinates: [113.23, 23.16]
    },
    status: 'Completed',
    plannedArrivalDate: '2024-12-05',
    actualArrivalDate: '2024-12-05',
    items: [
      {
        id: 'item-005',
        sku: 'SKU-001',
        productName: 'Wireless Mouse',
        plannedQuantity: 500,
        receivedQuantity: 500,
        qcPassedQuantity: 500,
        putawayQuantity: 500,
        unitPrice: 24.99,
        location: 'A-02-01',
        status: 'Completed'
      }
    ],
    totalQuantity: 500,
    receivedQuantity: 500,
    qcPassedQuantity: 500,
    putawayQuantity: 500,
    createdAt: '2024-11-28T10:00:00Z',
    updatedAt: '2024-12-06T16:00:00Z'
  }
]

// ==================== Outbound Plans ====================

export const mockOutboundPlans: OutboundPlan[] = [
  {
    id: 'outbound-001',
    planNumber: 'OUT-2024-001',
    warehouseId: 'W-001',
    warehouseName: 'Los Angeles Distribution Center',
    warehouseCoordinates: [-118.24, 33.74],
    status: 'Picking',
    plannedShipDate: '2024-12-10',
    salesOrderIds: ['so-001', 'so-002'],
    salesOrderCount: 2,
    items: [
      {
        id: 'item-out-001',
        sku: 'SKU-001',
        productName: 'Wireless Mouse',
        plannedQuantity: 7,
        allocatedQuantity: 7,
        pickedQuantity: 5,
        packedQuantity: 0,
        shippedQuantity: 0,
        location: 'A-02-01',
        status: 'Picking'
      },
      {
        id: 'item-out-002',
        sku: 'SKU-002',
        productName: 'USB Cable',
        plannedQuantity: 5,
        allocatedQuantity: 5,
        pickedQuantity: 5,
        packedQuantity: 5,
        shippedQuantity: 0,
        location: 'B-01-03',
        status: 'Packed'
      }
    ],
    totalQuantity: 12,
    pickedQuantity: 10,
    packedQuantity: 5,
    shippedQuantity: 0,
    createdAt: '2024-12-08T08:00:00Z',
    updatedAt: '2024-12-09T14:00:00Z'
  },
  {
    id: 'outbound-002',
    planNumber: 'OUT-2024-002',
    warehouseId: 'W-001',
    warehouseName: 'Los Angeles Distribution Center',
    warehouseCoordinates: [-118.24, 33.74],
    status: 'Ready',
    plannedShipDate: '2024-12-09',
    actualShipDate: '2024-12-09',
    salesOrderIds: ['so-003'],
    salesOrderCount: 1,
    items: [
      {
        id: 'item-out-003',
        sku: 'SKU-003',
        productName: 'Bluetooth Speaker',
        plannedQuantity: 1,
        allocatedQuantity: 1,
        pickedQuantity: 1,
        packedQuantity: 1,
        shippedQuantity: 0,
        location: 'A-01-01',
        status: 'Packed'
      }
    ],
    totalQuantity: 1,
    pickedQuantity: 1,
    packedQuantity: 1,
    shippedQuantity: 0,
    createdAt: '2024-12-08T08:00:00Z',
    updatedAt: '2024-12-09T10:00:00Z'
  },
  {
    id: 'outbound-003',
    planNumber: 'OUT-2024-003',
    warehouseId: 'W-002',
    warehouseName: 'New York Warehouse',
    warehouseCoordinates: [-74.0, 40.7],
    status: 'Shipped',
    plannedShipDate: '2024-12-08',
    actualShipDate: '2024-12-08',
    salesOrderIds: ['so-004'],
    salesOrderCount: 1,
    items: [
      {
        id: 'item-out-004',
        sku: 'SKU-004',
        productName: 'Phone Case',
        plannedQuantity: 3,
        allocatedQuantity: 3,
        pickedQuantity: 3,
        packedQuantity: 3,
        shippedQuantity: 3,
        location: 'C-02-05',
        status: 'Shipped'
      }
    ],
    totalQuantity: 3,
    pickedQuantity: 3,
    packedQuantity: 3,
    shippedQuantity: 3,
    createdAt: '2024-12-07T08:00:00Z',
    updatedAt: '2024-12-08T12:00:00Z'
  },
  {
    id: 'outbound-004',
    planNumber: 'OUT-2024-004',
    warehouseId: 'W-001',
    warehouseName: 'Los Angeles Distribution Center',
    warehouseCoordinates: [-118.24, 33.74],
    status: 'Allocated',
    plannedShipDate: '2024-12-11',
    salesOrderIds: ['so-005'],
    salesOrderCount: 1,
    items: [
      {
        id: 'item-out-005',
        sku: 'SKU-001',
        productName: 'Wireless Mouse',
        plannedQuantity: 2,
        allocatedQuantity: 2,
        pickedQuantity: 0,
        packedQuantity: 0,
        shippedQuantity: 0,
        location: 'A-02-01',
        status: 'Allocated'
      }
    ],
    totalQuantity: 2,
    pickedQuantity: 0,
    packedQuantity: 0,
    shippedQuantity: 0,
    createdAt: '2024-12-09T08:00:00Z',
    updatedAt: '2024-12-09T08:00:00Z'
  }
]

// ==================== Helper Functions ====================

export const getInboundPlanById = (id: string): InboundPlan | undefined => {
  return mockInboundPlans.find(plan => plan.id === id || plan.planNumber === id)
}

export const getAllInboundPlans = (): InboundPlan[] => {
  return mockInboundPlans
}

export const getOutboundPlanById = (id: string): OutboundPlan | undefined => {
  return mockOutboundPlans.find(plan => plan.id === id || plan.planNumber === id)
}

export const getAllOutboundPlans = (): OutboundPlan[] => {
  return mockOutboundPlans
}

