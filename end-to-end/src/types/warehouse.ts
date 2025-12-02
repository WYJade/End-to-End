/**
 * Warehouse Inbound/Outbound Type Definitions
 */

// ==================== Inbound Types ====================

export type InboundStatus = 
  | 'Planned' 
  | 'In Transit' 
  | 'Arrived' 
  | 'Receiving' 
  | 'QC' 
  | 'Putaway' 
  | 'Completed' 
  | 'Exception'

export type InboundItemStatus = 
  | 'Pending' 
  | 'Received' 
  | 'QC_Passed' 
  | 'QC_Failed' 
  | 'Putaway' 
  | 'Completed'

export interface InboundPlan {
  id: string
  planNumber: string
  poId: string
  poNumber: string
  warehouseId: string
  warehouseName: string
  warehouseCoordinates?: [number, number]
  supplierId: string
  supplierName: string
  supplierLocation?: {
    city: string
    state?: string
    country: string
    coordinates: [number, number]
  }
  status: InboundStatus
  plannedArrivalDate: string
  actualArrivalDate?: string
  items: InboundPlanItem[]
  totalQuantity: number
  receivedQuantity: number
  qcPassedQuantity: number
  putawayQuantity: number
  createdAt: string
  updatedAt: string
}

export interface InboundPlanItem {
  id: string
  sku: string
  productName: string
  plannedQuantity: number
  receivedQuantity: number
  qcPassedQuantity: number
  putawayQuantity: number
  unitPrice: number
  location?: string // 库位
  status: InboundItemStatus
}

export interface InboundRecord {
  id: string
  inboundNumber: string
  inboundPlanId: string
  warehouseId: string
  warehouseName: string
  poId: string
  poNumber: string
  status: 'Receiving' | 'QC' | 'Putaway' | 'Completed' | 'Exception'
  receivedDate: string
  qcDate?: string
  putawayDate?: string
  completedDate?: string
  items: InboundRecordItem[]
  operator: string
  notes?: string
}

export interface InboundRecordItem {
  id: string
  sku: string
  productName: string
  receivedQuantity: number
  qcPassedQuantity: number
  qcFailedQuantity: number
  putawayQuantity: number
  location: string
  batchNumber?: string
  expiryDate?: string
}

// ==================== Outbound Types ====================

export type OutboundStatus = 
  | 'Planned' 
  | 'Allocated' 
  | 'Picking' 
  | 'Packing' 
  | 'Ready' 
  | 'Shipped' 
  | 'Exception'

export type OutboundItemStatus = 
  | 'Pending' 
  | 'Allocated' 
  | 'Picking' 
  | 'Picked' 
  | 'Packing' 
  | 'Packed' 
  | 'Shipped'

export interface OutboundPlan {
  id: string
  planNumber: string
  warehouseId: string
  warehouseName: string
  warehouseCoordinates?: [number, number]
  status: OutboundStatus
  plannedShipDate: string
  actualShipDate?: string
  salesOrderIds: string[]
  salesOrderCount: number
  items: OutboundPlanItem[]
  totalQuantity: number
  pickedQuantity: number
  packedQuantity: number
  shippedQuantity: number
  createdAt: string
  updatedAt: string
}

export interface OutboundPlanItem {
  id: string
  sku: string
  productName: string
  plannedQuantity: number
  allocatedQuantity: number
  pickedQuantity: number
  packedQuantity: number
  shippedQuantity: number
  location: string // 库位
  status: OutboundItemStatus
}

export interface OutboundRecord {
  id: string
  outboundNumber: string
  outboundPlanId: string
  warehouseId: string
  warehouseName: string
  warehouseCoordinates?: [number, number]
  salesOrderIds: string[]
  status: 'Picking' | 'Packing' | 'Ready' | 'Shipped' | 'Exception'
  shipDate: string
  items: OutboundRecordItem[]
  packages: Package[]
  carrier?: string
  trackingNumber?: string
  ltlftlShipmentId?: string
  lastMileDeliveryId?: string
  operator: string
  notes?: string
}

export interface OutboundRecordItem {
  id: string
  sku: string
  productName: string
  pickedQuantity: number
  packedQuantity: number
  shippedQuantity: number
  location: string
  batchNumber?: string
}

export interface Package {
  id: string
  packageNumber: string
  weight: number // kg
  dimensions: {
    length: number // cm
    width: number // cm
    height: number // cm
  }
  items: PackageItem[]
  trackingNumber?: string
}

export interface PackageItem {
  sku: string
  quantity: number
}

