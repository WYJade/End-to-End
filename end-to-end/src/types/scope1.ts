/**
 * TypeScript Type Definitions for Scope1 Implementation
 * Phase 1: Core Data Models
 */

// ==================== Replenishment Models ====================

export interface ReplenishmentItem {
  id: string
  sku: string
  productName: string
  forecastQty: number
  replenishmentDeadline: string
  riskScore: number
  leadTime: number
  recommendedQty: number
  supplier: string
  currentStock: number
  avgDailySales: number
  daysOfCoverage: number
  safetyStock: number
  priority: 'Critical' | 'High' | 'Medium' | 'Low'
}

// ==================== Forecast Models ====================

export interface ForecastModel {
  id: string
  sku: string
  forecastQty: number
  horizon: number
  salesVelocity: number
  safetyStock: number
  confidence: number
  seasonalFactor?: number
  trendFactor?: number
  forecastDate: string
}

export interface SalesTrendDataPoint {
  date: string
  actual: number
  forecast?: number
  upperBound?: number
  lowerBound?: number
}

// ==================== Exception Models ====================

export type ExceptionType = 
  | 'ETA_DELAY'
  | 'CUSTOMS_DELAY'
  | 'DETENTION_RISK'
  | 'DEMURRAGE_RISK'
  | 'STOCK_OUT_RISK'
  | 'CUSTOMS_HOLD'
  | 'WAREHOUSE_DELAY'
  | 'REPLENISHMENT_DELAY'
  | 'CRD_RISK'        // Cargo Ready Date 风险预警
  | 'CRD_DELAY'       // Cargo Ready Date 延迟异常

export type ExceptionSeverity = 'Critical' | 'High' | 'Medium' | 'Low'

export type ExceptionStatus = 'Open' | 'In_Progress' | 'Resolved' | 'Closed'

export interface ExceptionImpact {
  impactType: 'ETA' | 'Cost' | 'Stock' | 'Customs'
  estimatedDelay?: number
  estimatedCost?: number
  affectedSKUs?: string[]
  stockOutRisk?: number
}

export interface ExceptionRecord {
  exceptionId: string
  exceptionType: ExceptionType
  severity: ExceptionSeverity
  referenceType: 'SHIPMENT' | 'CONTAINER' | 'PO' | 'SKU' | 'ASN'
  referenceId: string
  title: string
  description: string
  detectedAt: string
  expectedResolutionDate?: string
  actualResolutionDate?: string
  status: ExceptionStatus
  impact: ExceptionImpact
  assignedTo?: string
  notes?: string[]
  createdAt: string
  updatedAt: string
  location?: {
    coordinates: [number, number]  // [longitude, latitude]
    locationName: string
    locationType?: 'port' | 'warehouse' | 'customs' | 'vendor' | 'customer'
  }
}

// ==================== Marketplace Models ====================

export interface MarketplaceSales {
  id: string
  sku: string
  marketplace_sku: string
  platform: string
  qty: number
  date: string
  fulfillment: 'FBA' | 'FBM' | 'Dropship'
  revenue: number
}

export interface MarketplaceInventory {
  id: string
  sku: string
  marketplace_sku: string
  platform: string
  fba_stock: number
  fbm_stock?: number
  inbound?: number
  reserved?: number
  updatedAt: string
}

// ==================== Cost Models ====================

export interface LandedCostModel {
  shipmentId: string
  poNumber: string
  sku: string
  productCost: number
  freight: number
  insurance: number
  portCharges: number
  customsDuty: number
  drayage: number
  warehouseFee: number
  otherCosts: number
  totalCost: number
  unitsReceived: number
  landedCostPerUnit: number
  currency: string
}

export interface CostBreakdown {
  category: string
  amount: number
  percentage: number
}

// ==================== KPI Models ====================

export interface KPIMetrics {
  // 运营 KPI
  poOnTimeRate: number
  etaAccuracy: number
  customsClearanceTime: number
  warehouseReceivingTime: number
  
  // 财务 KPI
  avgLandedCost: number
  freightCostTrend: number
  customsDutyRate: number
  
  // 预测 KPI
  forecastAccuracy: number
  safetyStockCoverage: number
  stockOutProbability: number
  replenishmentCycleTime: number
  
  // 异常 KPI
  exceptionResolutionTime: number
  detentionFeeReduction: number
}

// ==================== Dashboard Models ====================

export interface DashboardStatsExtended {
  // Marketplace
  totalSKUs: number
  activeSKUs: number
  totalMarketplaceRevenue: number
  
  // OMS & Replenishment
  lowStockSKUs: number
  criticalStockSKUs: number
  replenishmentDue: number
  
  // PO
  totalPOs: number
  activePOs: number
  poValue: number
  
  // Shipments
  activeShipments: number
  delayedShipments: number
  completedShipments: number
  inTransitShipments: number
  
  // Warehouse
  pendingASNs: number
  receivingInProgress: number
  totalInventory: number
  
  // Costs
  totalCosts: number
  pendingPayments: number
  
  // Exceptions
  totalExceptions: number
  criticalExceptions: number
  
  // Dates
  lastUpdated: string
}

// ==================== OMS Models ====================

export interface OMSOrder {
  orderId: string
  marketplace: string
  orderNumber: string
  orderDate: string
  items: OMSOrderItem[]
  status: 'Pending' | 'Allocated' | 'Shipped' | 'Delivered' | 'Cancelled'
  totalAmount: number
  shippingAddress: ShippingAddress
}

export interface OMSOrderItem {
  sku: string
  productName: string
  qty: number
  price: number
  allocated: boolean
  allocationSource?: 'FBA' | 'FBM' | 'Warehouse' | 'Pending'
}

export interface ShippingAddress {
  name: string
  address1: string
  address2?: string
  city: string
  state: string
  zip: string
  country: string
}

// ==================== Tracking Engine Models ====================

export interface TrackingEvent {
  eventId: string
  eventType: string
  eventTime: string
  location?: string
  description: string
  status: string
  metadata?: Record<string, any>
}

export interface ShipmentState {
  shipmentId: string
  currentState: string
  previousState?: string
  stateChangedAt: string
  events: TrackingEvent[]
}

// ==================== User & Role Models ====================

export type UserRole = 'Client' | 'Internal_Ops' | 'Finance' | 'Admin'

export interface User {
  userId: string
  name: string
  email: string
  role: UserRole
  permissions: string[]
}

// ==================== Webhook Models ====================

export interface WebhookConfig {
  webhookId: string
  eventType: string
  url: string
  isActive: boolean
  headers?: Record<string, string>
  createdAt: string
}

export interface WebhookLog {
  logId: string
  webhookId: string
  eventType: string
  payload: any
  status: 'Success' | 'Failed' | 'Retrying'
  responseCode?: number
  responseBody?: string
  sentAt: string
}

// ==================== Sales Order Models ====================

export type SalesOrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'In Transit' | 'Out for Delivery' | 'Delivered' | 'Cancelled'

export interface SalesOrder {
  id: string
  orderNumber: string
  platform: 'Amazon US' | 'Amazon EU' | 'Shopify' | 'eBay' | 'Walmart'
  sku: string
  productName: string
  quantity: number
  unitPrice: number
  totalAmount: number
  status: SalesOrderStatus
  orderDate: string
  expectedShipDate: string
  actualShipDate?: string
  trackingNumber?: string
  customer?: {
    name: string
    address: string
    coordinates?: [number, number] // GIS坐标
  }
  fulfillmentMethod: 'FBA' | 'FBM' | 'Dropship'
  warehouseLocation?: string
  warehouseCoordinates?: [number, number] // 仓库GIS坐标
  eta?: string
  carrier?: string
  // GIS位置信息
  originLocation?: {
    city: string
    state?: string
    country: string
    coordinates: [number, number]
  }
  destinationLocation?: {
    city: string
    state?: string
    country: string
    coordinates: [number, number]
  }
  currentLocation?: {
    city: string
    state?: string
    country: string
    coordinates: [number, number]
  }
  // Shipment关联信息（已出库时）
  shipmentId?: string // 关联的Shipment ID（主shipment）
  shipmentIds?: string[] // 所有关联的Shipment IDs
  lastMileShipment?: {
    id: string
    shipmentNumber: string
    carrier: string
    status: string
    trackingNumber?: string
    currentLocation?: {
      city: string
      state?: string
      country: string
      coordinates: [number, number]
    }
    progress?: number // 运输进度 0-100
  }
  lastMileShipments?: Array<{
    id: string
    shipmentNumber: string
    carrier: string
    status: string
    trackingNumber?: string
    currentLocation?: {
      city: string
      state?: string
      country: string
      coordinates: [number, number]
    }
    progress?: number // 运输进度 0-100
  }>
  // Outbound Tracking 关联（用于跟踪出库订单）
  outboundLTLFTLId?: string // 关联的 LTL/FTL Shipment ID
  outboundLTLFTLIds?: string[] // 关联的多个 LTL/FTL Shipment IDs
  outboundLastMileId?: string // 关联的 Last Mile Delivery ID
  outboundLastMileIds?: string[] // 关联的多个 Last Mile Delivery IDs
  // 出库信息
  outboundWarehouse?: {
    id: string
    name: string
    location: string
    coordinates: [number, number]
  }
  outboundDate?: string // 出库日期
  outboundTime?: string // 出库时间
}

// ==================== CRD Exception Models ====================

export type CRDExceptionSeverity = 'Low' | 'Medium' | 'High' | 'Critical'

export type CRDExceptionStatus = 
  | 'Risk_Detected'      // CRD 风险检测到
  | 'Delay_Confirmed'    // 延迟已确认
  | 'Analyzing'          // 影响分析中
  | 'Action_Taken'       // 已采取行动
  | 'Resolved'           // 已解决

export type CRDActionPlan = 
  | 'Rebook'             // 改订下一班船
  | 'Air_Freight'        // 全部空运
  | 'Partial_Air'        // 部分空运
  | 'Accept_Delay'       // 接受延迟
  | 'Alternative_Source' // 备用供应商

export type QCStatus = 'Pending' | 'In_Progress' | 'Passed' | 'Failed' | 'Partial_Pass'

export type RootCauseCategory = 
  | 'Production_Delay'   // 生产延迟
  | 'QC_Issue'          // 质检问题
  | 'Material_Shortage' // 原材料短缺
  | 'Factory_Capacity'  // 工厂产能不足
  | 'Equipment_Failure' // 设备故障
  | 'Labor_Shortage'    // 劳动力短缺
  | 'Weather'           // 天气因素
  | 'Other'             // 其他

export interface CRDImpact {
  affectedShipments: string[]     // 受影响的shipment IDs
  originalETD: string             // 原定开船日期
  newETD?: string                 // 新的预计开船日期
  etdDelay: number                // ETD延迟天数
  originalETA: string             // 原定到达日期
  newETA?: string                 // 新的预计到达日期
  etaDelay: number                // ETA延迟天数
  estimatedCost: number           // 额外成本 (改订舱、加急等)
  stockOutRisk: number            // 缺货风险百分比 (0-100)
  affectedSKUs: string[]          // 受影响的SKU列表
  affectedPlatforms?: string[]    // 受影响的销售平台
  revenueAtRisk?: number          // 风险销售额
}

export interface RootCause {
  category: RootCauseCategory
  detail: string                  // 详细描述
  supplierExplanation?: string    // 供应商解释
  preventiveMeasure?: string      // 预防措施
  responsibleParty?: string       // 责任方
}

export interface CRDException {
  exceptionId: string
  exceptionType: 'CRD_RISK' | 'CRD_DELAY'
  
  // PO 信息
  poNumber: string
  poId?: string
  supplier: string
  supplierContact?: string
  factory?: string
  
  // CRD 日期信息
  originalCRD: string             // 原定货物准备日期
  updatedCRD?: string             // 供应商更新的CRD
  actualCRD?: string              // 实际货物准备好的日期
  confirmedDate?: string          // 确认延迟的日期
  delayDays: number               // 延迟天数
  
  // 严重程度和状态
  severity: CRDExceptionSeverity
  status: CRDExceptionStatus
  
  // 生产和质检信息
  productionProgress: number      // 生产完成百分比 (0-100)
  qcStatus: QCStatus
  qcPassRate?: number             // 质检通过率
  estimatedCompletion?: string    // 预计完成日期
  
  // SKU 信息
  skus: Array<{
    sku: string
    productName: string
    orderedQty: number
    completedQty: number
    qcPassedQty?: number
  }>
  
  // 影响分析
  impact: CRDImpact
  
  // 处理信息
  actionPlan?: CRDActionPlan
  actionDetails?: string          // 行动计划详情
  assignedTo?: string
  escalatedTo?: string            // 升级到谁
  
  // 根因分析
  rootCause?: RootCause
  
  // 沟通记录
  communications?: Array<{
    date: string
    from: string
    to: string
    message: string
    type: 'Email' | 'Call' | 'Meeting' | 'System'
  }>
  
  // 文档和证据
  attachments?: Array<{
    name: string
    type: 'Photo' | 'QC_Report' | 'Email' | 'Document'
    url: string
    uploadedAt: string
  }>
  
  // 备注
  notes?: string[]
  internalNotes?: string[]        // 内部备注（不与供应商分享）
  
  // 时间戳
  detectedAt: string              // 检测到异常的时间
  updatedAt: string
  resolvedAt?: string
  
  // 预警级别（用于提前预警）
  warningLevel?: 1 | 2 | 3 | 4   // 1=轻微, 4=严重
  daysBeforeCRD?: number          // CRD前多少天检测到
}

// CRD 监控统计
export interface CRDStats {
  totalPOs: number
  onTimeCRDs: number
  delayedCRDs: number
  atRiskCRDs: number
  crdOnTimeRate: number           // CRD准时率 %
  avgDelayDays: number            // 平均延迟天数
  totalImpactCost: number         // 总影响成本
  topDelayReasons: Array<{
    reason: RootCauseCategory
    count: number
    percentage: number
  }>
}