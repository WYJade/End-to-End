// Order Exception Types (PO 异常)
export type OrderExceptionType = 
  | 'DELAYED_PRODUCTION'      // 生产延迟
  | 'QUALITY_ISSUE'           // 质量问题
  | 'QUANTITY_SHORTAGE'       // 数量短缺
  | 'PRICE_DISCREPANCY'       // 价格差异
  | 'DOCUMENTATION_MISSING'   // 文档缺失
  | 'SUPPLIER_ISSUE'          // 供应商问题
  | 'PAYMENT_DELAY'           // 付款延迟
  | 'COMPLIANCE_ISSUE'        // 合规问题

export type OrderExceptionSeverity = 'Critical' | 'High' | 'Medium' | 'Low'
export type OrderExceptionStatus = 'Open' | 'In_Progress' | 'Resolved' | 'Closed'

export interface OrderException {
  exceptionId: string
  poNumber: string
  poId: string
  supplier: string
  exceptionType: OrderExceptionType
  severity: OrderExceptionSeverity
  status: OrderExceptionStatus
  title: string
  description: string
  affectedQuantity?: number
  financialImpact?: number
  createdAt: string
  updatedAt: string
  resolvedAt?: string
  assignedTo?: string
  location?: {
    coordinates: [number, number]  // [longitude, latitude]
    locationName: string
    locationType: 'supplier' | 'factory' | 'warehouse' | 'port'
  }
  relatedItems?: string[]  // SKU list
  notes?: string
}

// Shipment Exception Types (运输段异常)
export type ShipmentExceptionType = 
  | 'VESSEL_DELAY'            // 船期延误
  | 'PORT_CONGESTION'         // 港口拥堵
  | 'CUSTOMS_HOLD'            // 海关扣留
  | 'DOCUMENTATION_ERROR'     // 文档错误
  | 'CONTAINER_DAMAGE'        // 集装箱损坏
  | 'CARGO_DAMAGE'            // 货物损坏
  | 'WEATHER_DELAY'           // 天气延误
  | 'ROUTING_CHANGE'          // 路线变更
  | 'DEMURRAGE_RISK'          // 滞期费风险
  | 'DETENTION_RISK'          // 滞箱费风险

export type ShipmentExceptionSeverity = 'Critical' | 'High' | 'Medium' | 'Low'
export type ShipmentExceptionStatus = 'Open' | 'In_Progress' | 'Resolved' | 'Closed'

export interface ShipmentException {
  exceptionId: string
  shipmentNumber: string
  shipmentId: string
  containerNo: string
  vessel?: string
  exceptionType: ShipmentExceptionType
  severity: ShipmentExceptionSeverity
  status: ShipmentExceptionStatus
  title: string
  description: string
  delayDays?: number
  estimatedDelay?: number
  financialImpact?: number
  createdAt: string
  updatedAt: string
  resolvedAt?: string
  assignedTo?: string
  location?: {
    coordinates: [number, number]  // [longitude, latitude]
    locationName: string
    locationType: 'port' | 'ocean' | 'warehouse' | 'customs'
  }
  affectedPOs?: string[]  // Related PO numbers
  currentPort?: string
  destinationPort?: string
  eta?: string
  originalETA?: string
  notes?: string
}


