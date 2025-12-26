// PO Types
export interface PO {
  id: string
  poNumber: string
  supplier: string
  quantity: number
  status: 'Draft' | 'Confirmed' | 'Ready' | 'Shipped' | 'In Transit' | 'Arrived' | 'Delivered' | 'Completed' | 'Cancelled'
  eta: string
  createdAt: string
  confirmedAt?: string
  readyAt?: string
  shippedAt?: string
  actualArrivalAt?: string
  items: POItem[]
  shipmentId?: string
  shipmentIds?: string[] // 支持多个Shipment
  totalValue: number
  product?: string // Product name or description
  location?: {
    origin?: {
      coordinates: [number, number]  // [longitude, latitude]
      locationName: string
      locationType?: 'supplier' | 'factory' | 'warehouse'
    }
    destination?: {
      coordinates: [number, number]  // [longitude, latitude]
      locationName: string
      locationType?: 'port' | 'warehouse' | 'distribution_center'
    }
  }
  // GIS位置信息
  supplierLocation?: {
    city: string
    country: string
    coordinates: [number, number]
  }
  destinationWarehouse?: {
    name: string
    location: {
      city: string
      country: string
      coordinates: [number, number]
    }
  }
  currentLocation?: {
    city: string
    country: string
    coordinates: [number, number]
  }
  // Timeline
  timeline?: POTimelineEvent[]
  // Cost
  costBreakdown?: POCostBreakdown
  // Exceptions
  exceptionIds?: string[]
}

export interface POItem {
  sku: string
  productName: string
  quantity: number
  unitPrice: number
}

// PO Timeline Event
export interface POTimelineEvent {
  id: string
  eventType: 'Draft' | 'Confirmed' | 'Ready' | 'Shipped' | 'In Transit' | 'Arrived' | 'Customs Clearance' | 'Delivered' | 'Putaway Completed'
  eventTime: string // 实际时间或预计时间
  expectedTime?: string // 预计时间（如果是未来事件）
  operator?: string // 操作人
  description: string
  location?: {
    city: string
    country: string
    coordinates?: [number, number]
  }
  relatedShipmentId?: string
  metadata?: {
    containerNo?: string
    vessel?: string
    port?: string
    [key: string]: any
  }
}

// PO Cost Breakdown
export interface POCostBreakdown {
  productCost: number // 商品成本
  freightCost: number // 运输费用
  insuranceCost: number // 保险费用
  customsCost: number // 清关费用
  warehouseCost: number // 仓储费用
  otherCost: number // 其他费用
  totalCost: number // 总成本
  currency: string // 币种
  costItems: POCostItem[] // 详细成本项
}

export interface POCostItem {
  id: string
  category: 'Product' | 'Freight' | 'Insurance' | 'Customs' | 'Warehouse' | 'Other'
  costItem: string // 成本项目名称
  description?: string
  quantity?: number
  unitPrice?: number
  amount: number
  currency: string
  relatedShipmentId?: string
  invoiceNumber?: string
  status: 'Estimated' | 'Confirmed' | 'Paid'
  occurredAt?: string
  confirmedAt?: string
  paidAt?: string
}

// Port Types
export interface Port {
  code: string
  name: string
  city: string
  country: string
  type: 'origin' | 'transit' | 'destination'
}

// Cost Types
export interface ShipmentCost {
  id: string
  category: 'Freight' | 'Documentation' | 'Customs' | 'Port Charges' | 'Inland Transport' | 'Insurance' | 'Other'
  description: string
  amount: number
  currency: string
  isPaid: boolean
  dueDate?: string
}

// Shipment Types
export interface Shipment {
  id: string
  shipmentNumber: string
  containerNo: string
  blNo: string
  mbl?: string // Master Bill of Lading
  hbl?: string // House Bill of Lading
  vessel: string
  voyage: string
  currentStatus: string
  isDelayed: boolean
  isCompleted: boolean
  poNumbers: string[]
  timeline: TimelineEvent[]
  route: ShipmentRoute
  ports: Port[]
  costs: ShipmentCost[]
  totalCost: number
  // Additional properties for LTL/FTL components
  trackingNumber?: string
  destinationHub?: {
    name: string
    city: string
    state: string
    coordinates?: [number, number]
  }
  currentLocation?: {
    city: string
    state?: string
    country: string
    coordinates: [number, number]
    timestamp?: string
  }
  weight?: number
  outboundDate?: string
  estimatedArrival?: string
}

export interface TimelineEvent {
  id: string
  status: string
  description: string
  location: string
  timestamp: string
  completed: boolean
}

export interface ShipmentRoute {
  origin: string
  destination: string
  transitPorts: string[]
  etd: string
  eta: string
  actualArrival?: string
}

// Warehouse Types
export interface ASN {
  id: string
  asnNumber: string
  poNumber: string
  expectedDate: string
  status: 'Scheduled' | 'In Transit' | 'Receiving' | 'Received' | 'Completed'
  quantity: number
  receivedQuantity: number
  appointmentDate?: string
  completedDate?: string
}

// Marketplace Types
export interface MarketplaceStock {
  marketplace: string
  sku: string
  productName: string
  fbaStock: number
  fbmStock: number
  salesVelocity: number
  daysOfStock: number
  needsReplenishment: boolean
  unitCost?: number // 单位成本
  totalValue?: number // 总价值 = (fbaStock + fbmStock) * unitCost
}

// Inventory Cost Types
export interface WarehouseCostBreakdown {
  holdingCost: number // 资金占用成本
  storageCost: number // 仓储费用
  handlingCost: number // 操作费用
  insuranceCost: number // 保险费用
}

export interface WarehouseInventory {
  warehouseId: string
  warehouseName: string
  location?: {
    coordinates: [number, number]  // [longitude, latitude]
    locationName: string
    locationType?: 'warehouse' | 'fba' | 'distribution_center'
  }
  totalInventoryValue: number // 总库存价值
  costBreakdown: WarehouseCostBreakdown
  stockDetails: {
    fbaStock: number
    fbmStock: number
    totalUnits: number
  }
  riskMetrics: {
    daysOfSupply: number
    slowMovingSKUs: number
    slowMovingValue: number
    overstockRisk: 'Low' | 'Medium' | 'High'
  }
}

// 在途库存价值
export interface InTransitInventory {
  shipmentId: string
  shipmentNumber: string
  cargoValue: number // 货值
  estimatedArrival: string
  eta?: string // Estimated Time of Arrival
  daysInTransit?: number // Days in transit
  destinationWarehouse: string
  currentLocation: string
  coordinates: [number, number]
  associatedPOs: string[]
}

// Dashboard Stats
export interface DashboardStats {
  totalPOs: number
  activeShipments: number
  pendingReceiving: number
  lowStockAlerts: number
  completedShipments: number
  totalCosts: number
}
