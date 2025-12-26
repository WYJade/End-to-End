/**
 * Extended Mock Data for Scope1 Implementation
 * Phase 1: Replenishment, Forecast, Exceptions, Sales Trends
 */

import type {
  ReplenishmentItem,
  ForecastModel,
  SalesTrendDataPoint,
  ExceptionRecord,
  MarketplaceSales,
  LandedCostModel,
  KPIMetrics,
  DashboardStatsExtended,
  SalesOrder,
  SalesOrderStatus,
  CRDException,
  CRDStats,
} from '../types/scope1'

// ==================== 销量趋势数据 ====================

/**
 * 生成过去90天的销量趋势数据
 */
export const generateSalesTrendData = (sku: string, avgDailySales: number): SalesTrendDataPoint[] => {
  const data: SalesTrendDataPoint[] = []
  const today = new Date()
  
  for (let i = 90; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    // 添加一些随机波动和季节性
    const seasonalFactor = 1 + Math.sin((i / 90) * Math.PI * 2) * 0.2
    const randomFactor = 0.8 + Math.random() * 0.4
    const actual = Math.round(avgDailySales * seasonalFactor * randomFactor)
    
    // 最后30天添加预测数据
    let forecast, upperBound, lowerBound
    if (i <= 30) {
      forecast = Math.round(avgDailySales * seasonalFactor * 1.05)
      upperBound = Math.round(forecast * 1.2)
      lowerBound = Math.round(forecast * 0.8)
    }
    
    data.push({
      date: date.toISOString().split('T')[0],
      actual,
      forecast,
      upperBound,
      lowerBound,
    })
  }
  
  return data
}

// ==================== 补货信号数据 ====================

export const mockReplenishmentItems: ReplenishmentItem[] = [
  {
    id: 'rep-001',
    sku: 'SKU-001',
    productName: 'Wireless Mouse',
    forecastQty: 3000,
    replenishmentDeadline: '2024-11-25',
    riskScore: 95,
    leadTime: 35,
    recommendedQty: 3500,
    supplier: 'Shenzhen Manufacturing Co.',
    currentStock: 200,
    avgDailySales: 25,
    daysOfCoverage: 8,
    safetyStock: 500,
    priority: 'Critical',
  },
  {
    id: 'rep-002',
    sku: 'SKU-003',
    productName: 'Bluetooth Speaker',
    forecastQty: 2000,
    replenishmentDeadline: '2024-11-20',
    riskScore: 98,
    leadTime: 40,
    recommendedQty: 2500,
    supplier: 'Guangzhou Electronics Ltd.',
    currentStock: 50,
    avgDailySales: 15,
    daysOfCoverage: 3,
    safetyStock: 300,
    priority: 'Critical',
  },
  {
    id: 'rep-003',
    sku: 'SKU-006',
    productName: 'Power Bank',
    forecastQty: 1800,
    replenishmentDeadline: '2024-11-28',
    riskScore: 85,
    leadTime: 35,
    recommendedQty: 2000,
    supplier: 'Shenzhen Manufacturing Co.',
    currentStock: 300,
    avgDailySales: 18,
    daysOfCoverage: 16,
    safetyStock: 400,
    priority: 'High',
  },
  {
    id: 'rep-004',
    sku: 'SKU-007',
    productName: 'Keyboard',
    forecastQty: 1500,
    replenishmentDeadline: '2024-12-02',
    riskScore: 75,
    leadTime: 30,
    recommendedQty: 1800,
    supplier: 'Shanghai Tech Co.',
    currentStock: 450,
    avgDailySales: 13,
    daysOfCoverage: 34,
    safetyStock: 350,
    priority: 'High',
  },
  {
    id: 'rep-005',
    sku: 'SKU-008',
    productName: 'Webcam',
    forecastQty: 1200,
    replenishmentDeadline: '2024-12-05',
    riskScore: 65,
    leadTime: 32,
    recommendedQty: 1500,
    supplier: 'Dongguan Tech Manufacturing',
    currentStock: 680,
    avgDailySales: 10,
    daysOfCoverage: 68,
    safetyStock: 250,
    priority: 'Medium',
  },
  {
    id: 'rep-006',
    sku: 'SKU-009',
    productName: 'USB Hub',
    forecastQty: 1000,
    replenishmentDeadline: '2024-12-08',
    riskScore: 55,
    leadTime: 28,
    recommendedQty: 1200,
    supplier: 'Shenzhen Manufacturing Co.',
    currentStock: 900,
    avgDailySales: 8,
    daysOfCoverage: 112,
    safetyStock: 200,
    priority: 'Medium',
  },
  {
    id: 'rep-007',
    sku: 'SKU-010',
    productName: 'Monitor Stand',
    forecastQty: 800,
    replenishmentDeadline: '2024-12-12',
    riskScore: 40,
    leadTime: 25,
    recommendedQty: 1000,
    supplier: 'Shanghai Tech Co.',
    currentStock: 1200,
    avgDailySales: 6,
    daysOfCoverage: 200,
    safetyStock: 150,
    priority: 'Low',
  },
]

// ==================== Forecast 数据 ====================

export const mockForecastModels: ForecastModel[] = [
  {
    id: 'fc-001',
    sku: 'SKU-001',
    forecastQty: 3000,
    horizon: 30,
    salesVelocity: 25,
    safetyStock: 500,
    confidence: 0.85,
    seasonalFactor: 1.1,
    trendFactor: 1.05,
    forecastDate: '2024-11-17',
  },
  {
    id: 'fc-002',
    sku: 'SKU-003',
    forecastQty: 2000,
    horizon: 30,
    salesVelocity: 15,
    safetyStock: 300,
    confidence: 0.88,
    seasonalFactor: 0.95,
    trendFactor: 1.02,
    forecastDate: '2024-11-17',
  },
  {
    id: 'fc-003',
    sku: 'SKU-006',
    forecastQty: 1800,
    horizon: 30,
    salesVelocity: 18,
    safetyStock: 400,
    confidence: 0.82,
    seasonalFactor: 1.05,
    trendFactor: 1.08,
    forecastDate: '2024-11-17',
  },
]

// ==================== 异常数据 ====================

export const mockExceptions: ExceptionRecord[] = [
  {
    exceptionId: 'exc-001',
    exceptionType: 'ETA_DELAY',
    severity: 'High',
    referenceType: 'SHIPMENT',
    referenceId: 'ship-002',
    title: 'Vessel Delayed - MSC ATHENS',
    description: 'Vessel MSC ATHENS delayed by 3 days due to port congestion at Shanghai',
    detectedAt: '2024-11-15T10:00:00Z',
    expectedResolutionDate: '2024-11-20',
    status: 'Open',
    impact: {
      impactType: 'ETA',
      estimatedDelay: 3,
      affectedSKUs: ['SKU-004', 'SKU-005'],
      stockOutRisk: 75,
    },
    assignedTo: 'ops-team',
    notes: ['Notified customer', 'Checking alternative vessels'],
    createdAt: '2024-11-15T10:00:00Z',
    updatedAt: '2024-11-16T14:30:00Z',
    location: {
      coordinates: [121.4737, 31.2304],  // Shanghai, China
      locationName: 'Shanghai Port',
      locationType: 'port'
    }
  },
  {
    exceptionId: 'exc-002',
    exceptionType: 'DETENTION_RISK',
    severity: 'Critical',
    referenceType: 'CONTAINER',
    referenceId: 'CMAU1234567',
    title: 'Container Free Time Ending',
    description: 'Container CMAU1234567 free time expires in 1 day. Detention charges will apply.',
    detectedAt: '2024-11-16T08:00:00Z',
    expectedResolutionDate: '2024-11-17',
    status: 'In_Progress',
    impact: {
      impactType: 'Cost',
      estimatedCost: 450,
      affectedSKUs: ['SKU-001', 'SKU-002'],
    },
    assignedTo: 'logistics-team',
    notes: ['Trucker arranged', 'Pickup scheduled for today'],
    createdAt: '2024-11-16T08:00:00Z',
    updatedAt: '2024-11-17T09:00:00Z',
    location: {
      coordinates: [-118.2437, 33.7405],  // Los Angeles, USA
      locationName: 'Los Angeles Port',
      locationType: 'port'
    }
  },
  {
    exceptionId: 'exc-003',
    exceptionType: 'STOCK_OUT_RISK',
    severity: 'Critical',
    referenceType: 'SKU',
    referenceId: 'SKU-003',
    title: 'Critical Stock Level - Bluetooth Speaker',
    description: 'SKU-003 inventory will run out in 3 days based on current sales velocity',
    detectedAt: '2024-11-17T00:00:00Z',
    expectedResolutionDate: '2024-11-20',
    status: 'Open',
    impact: {
      impactType: 'Stock',
      estimatedDelay: 0,
      affectedSKUs: ['SKU-003'],
      stockOutRisk: 98,
    },
    assignedTo: 'replenishment-team',
    notes: ['Emergency PO requested', 'Air freight option evaluated'],
    createdAt: '2024-11-17T00:00:00Z',
    updatedAt: '2024-11-17T09:00:00Z',
    location: {
      coordinates: [-122.0301, 37.3382],  // San Jose, USA (FBA Warehouse)
      locationName: 'Amazon FBA SJC3',
      locationType: 'warehouse'
    }
  },
  {
    exceptionId: 'exc-004',
    exceptionType: 'CUSTOMS_HOLD',
    severity: 'High',
    referenceType: 'SHIPMENT',
    referenceId: 'ship-004',
    title: 'Customs Documentation Missing',
    description: 'Certificate of Origin missing for shipment ship-004',
    detectedAt: '2024-11-14T12:00:00Z',
    expectedResolutionDate: '2024-11-18',
    status: 'In_Progress',
    impact: {
      impactType: 'ETA',
      estimatedDelay: 4,
      estimatedCost: 200,
      affectedSKUs: ['SKU-009', 'SKU-010'],
    },
    assignedTo: 'customs-broker',
    notes: ['Document requested from supplier', 'Supplier confirmed will send today'],
    createdAt: '2024-11-14T12:00:00Z',
    updatedAt: '2024-11-16T15:00:00Z',
    location: {
      coordinates: [103.8198, 1.3521],  // Singapore
      locationName: 'Singapore Customs',
      locationType: 'customs'
    }
  },
  {
    exceptionId: 'exc-005',
    exceptionType: 'REPLENISHMENT_DELAY',
    severity: 'Medium',
    referenceType: 'PO',
    referenceId: 'PO-2024-002',
    title: 'Vendor Production Delay',
    description: 'Vendor reports 5 day delay in production for PO-2024-002',
    detectedAt: '2024-11-12T14:00:00Z',
    expectedResolutionDate: '2024-11-25',
    status: 'Open',
    impact: {
      impactType: 'ETA',
      estimatedDelay: 5,
      affectedSKUs: ['SKU-003'],
      stockOutRisk: 65,
    },
    assignedTo: 'procurement-team',
    notes: ['Alternative supplier contacted', 'Monitoring daily'],
    createdAt: '2024-11-12T14:00:00Z',
    updatedAt: '2024-11-15T10:00:00Z',
    location: {
      coordinates: [114.0579, 22.5431],  // Shenzhen, China (Vendor)
      locationName: 'Shenzhen Vendor Factory',
      locationType: 'vendor'
    }
  },
  {
    exceptionId: 'exc-006',
    exceptionType: 'WAREHOUSE_DELAY',
    severity: 'Low',
    referenceType: 'ASN',
    referenceId: 'ASN-2024-001',
    title: 'Warehouse Appointment Delayed',
    description: 'Warehouse rescheduled receiving appointment by 2 days',
    detectedAt: '2024-11-15T16:00:00Z',
    expectedResolutionDate: '2024-11-19',
    status: 'Resolved',
    actualResolutionDate: '2024-11-18',
    impact: {
      impactType: 'ETA',
      estimatedDelay: 2,
      affectedSKUs: ['SKU-001', 'SKU-002'],
    },
    assignedTo: 'warehouse-coordinator',
    notes: ['New appointment confirmed', 'Resolved ahead of schedule'],
    createdAt: '2024-11-15T16:00:00Z',
    updatedAt: '2024-11-18T10:00:00Z',
    location: {
      coordinates: [-87.7501, 41.8781],  // Chicago, USA (Warehouse)
      locationName: 'Chicago Distribution Center',
      locationType: 'warehouse'
    }
  },
  // 添加更多全球各地的异常数据
  {
    exceptionId: 'exc-007',
    exceptionType: 'CUSTOMS_DELAY',
    severity: 'High',
    referenceType: 'SHIPMENT',
    referenceId: 'ship-007',
    title: 'Customs Inspection Required',
    description: 'Random customs inspection selected for container TCLU7890123',
    detectedAt: '2024-11-18T09:00:00Z',
    expectedResolutionDate: '2024-11-21',
    status: 'Open',
    impact: {
      impactType: 'ETA',
      estimatedDelay: 3,
      estimatedCost: 300,
      affectedSKUs: ['SKU-011', 'SKU-012'],
    },
    assignedTo: 'customs-team',
    notes: ['Inspection scheduled for tomorrow', 'Documents prepared'],
    createdAt: '2024-11-18T09:00:00Z',
    updatedAt: '2024-11-18T14:00:00Z',
    location: {
      coordinates: [-0.1276, 51.5074],  // London, UK
      locationName: 'London Gateway Port',
      locationType: 'customs'
    }
  },
  {
    exceptionId: 'exc-008',
    exceptionType: 'DEMURRAGE_RISK',
    severity: 'Critical',
    referenceType: 'CONTAINER',
    referenceId: 'MSCU8901234',
    title: 'Demurrage Charges Imminent',
    description: 'Container free days expiring in 12 hours, demurrage $800/day',
    detectedAt: '2024-11-19T06:00:00Z',
    expectedResolutionDate: '2024-11-19',
    status: 'In_Progress',
    impact: {
      impactType: 'Cost',
      estimatedCost: 1600,
      affectedSKUs: ['SKU-015', 'SKU-016'],
    },
    assignedTo: 'logistics-urgent',
    notes: ['Emergency pickup arranged', 'Trucker en route'],
    createdAt: '2024-11-19T06:00:00Z',
    updatedAt: '2024-11-19T08:30:00Z',
    location: {
      coordinates: [4.4777, 51.9225],  // Rotterdam, Netherlands
      locationName: 'Rotterdam Port',
      locationType: 'port'
    }
  },
  {
    exceptionId: 'exc-009',
    exceptionType: 'ETA_DELAY',
    severity: 'Medium',
    referenceType: 'SHIPMENT',
    referenceId: 'ship-009',
    title: 'Weather Delay - Typhoon',
    description: 'Vessel delayed by typhoon in Pacific, estimated 4 days delay',
    detectedAt: '2024-11-17T12:00:00Z',
    expectedResolutionDate: '2024-11-24',
    status: 'Open',
    impact: {
      impactType: 'ETA',
      estimatedDelay: 4,
      affectedSKUs: ['SKU-020', 'SKU-021'],
      stockOutRisk: 45,
    },
    assignedTo: 'ops-team',
    notes: ['Monitoring weather updates', 'Customer notified'],
    createdAt: '2024-11-17T12:00:00Z',
    updatedAt: '2024-11-18T09:00:00Z',
    location: {
      coordinates: [139.6917, 35.6895],  // Tokyo, Japan
      locationName: 'Tokyo Port',
      locationType: 'port'
    }
  },
  {
    exceptionId: 'exc-010',
    exceptionType: 'STOCK_OUT_RISK',
    severity: 'High',
    referenceType: 'SKU',
    referenceId: 'SKU-025',
    title: 'Low Stock Alert - Wireless Charger',
    description: 'SKU-025 stock critically low, only 5 days coverage remaining',
    detectedAt: '2024-11-19T00:00:00Z',
    expectedResolutionDate: '2024-11-22',
    status: 'In_Progress',
    impact: {
      impactType: 'Stock',
      affectedSKUs: ['SKU-025'],
      stockOutRisk: 85,
    },
    assignedTo: 'replenishment-team',
    notes: ['Expedited shipping requested', 'Air freight quoted'],
    createdAt: '2024-11-19T00:00:00Z',
    updatedAt: '2024-11-19T10:00:00Z',
    location: {
      coordinates: [-74.0060, 40.7128],  // New York, USA
      locationName: 'Amazon JFK8 Warehouse',
      locationType: 'warehouse'
    }
  },
]

// ==================== Landed Cost 数据 ====================

export const mockLandedCosts: LandedCostModel[] = [
  {
    shipmentId: 'ship-001',
    poNumber: 'PO-2024-001',
    sku: 'SKU-001',
    productCost: 35000,      // 3000 units × $11.67
    freight: 3500,
    insurance: 150,
    portCharges: 770,        // Origin + Destination
    customsDuty: 1200,
    drayage: 380,
    warehouseFee: 150,
    otherCosts: 50,
    totalCost: 41200,
    unitsReceived: 3000,
    landedCostPerUnit: 13.73,
    currency: 'USD',
  },
  {
    shipmentId: 'ship-001',
    poNumber: 'PO-2024-001',
    sku: 'SKU-002',
    productCost: 7000,       // 2000 units × $3.50
    freight: 1980,
    insurance: 50,
    portCharges: 330,
    customsDuty: 400,
    drayage: 180,
    warehouseFee: 80,
    otherCosts: 20,
    totalCost: 10040,
    unitsReceived: 2000,
    landedCostPerUnit: 5.02,
    currency: 'USD',
  },
]

// ==================== KPI 指标 ====================

export const mockKPIMetrics: KPIMetrics = {
  // 运营 KPI
  poOnTimeRate: 87.5,
  etaAccuracy: 82.3,
  customsClearanceTime: 3.2,
  warehouseReceivingTime: 1.8,
  
  // 财务 KPI
  avgLandedCost: 9.37,
  freightCostTrend: 5.2,
  customsDutyRate: 8.5,
  
  // 预测 KPI
  forecastAccuracy: 85.7,
  safetyStockCoverage: 92.3,
  stockOutProbability: 12.5,
  replenishmentCycleTime: 35,
  
  // 异常 KPI
  exceptionResolutionTime: 18.5,
  detentionFeeReduction: 65.0,
}

// ==================== Dashboard Stats 扩展 ====================

export const mockDashboardStatsExtended: DashboardStatsExtended = {
  // Marketplace
  totalSKUs: 24,
  activeSKUs: 20,
  totalMarketplaceRevenue: 458900,
  
  // OMS & Replenishment
  lowStockSKUs: 5,
  criticalStockSKUs: 2,
  replenishmentDue: 7,
  
  // PO
  totalPOs: 24,
  activePOs: 15,
  poValue: 285000,
  
  // Shipments
  activeShipments: 8,
  delayedShipments: 2,
  completedShipments: 16,
  inTransitShipments: 6,
  
  // Warehouse
  pendingASNs: 2,
  receivingInProgress: 1,
  totalInventory: 45600,
  
  // Costs
  totalCosts: 145670,
  pendingPayments: 28450,
  
  // Exceptions
  totalExceptions: 6,
  criticalExceptions: 2,
  
  // Dates
  lastUpdated: new Date().toISOString(),
}

// ==================== Customs 数据 (新增) ====================

export interface CustomsData {
  customsInProgress: number      // 清关中的批次数
  avgClearanceTime: number        // 平均清关时间（天）
  customsHold: number             // 被海关扣留的批次
  customsCompleted: number        // 已完成清关的批次
}

export const mockCustomsData: CustomsData = {
  customsInProgress: 3,
  avgClearanceTime: 3.2,
  customsHold: 1,
  customsCompleted: 12,
}

// ==================== Drayage 数据 (新增) ====================

export interface DrayageData {
  drayageInProgress: number       // 拖车进行中
  avgDrayageTime: number          // 平均拖车时间（天）
  drayageCompleted: number        // 已完成拖车
  drayageDelayed: number          // 延迟的拖车
}

export const mockDrayageData: DrayageData = {
  drayageInProgress: 5,
  avgDrayageTime: 1.8,
  drayageCompleted: 48,
  drayageDelayed: 2,
}

// ==================== Inventory Sync 数据 (新增) ====================

export interface InventorySyncData {
  syncStatus: 'Synced' | 'Syncing' | 'Error'
  lastSyncTime: string            // ISO 时间戳
  totalSynced: number             // 已同步的 SKU 数
  syncErrors: number              // 同步错误数
}

export const mockInventorySyncData: InventorySyncData = {
  syncStatus: 'Synced',
  lastSyncTime: new Date().toISOString(),
  totalSynced: 24,
  syncErrors: 0,
}

// ==================== 销量历史数据 ====================

export const mockMarketplaceSales: MarketplaceSales[] = [
  {
    id: 'sales-001',
    sku: 'SKU-001',
    marketplace_sku: 'B0ABC123',
    platform: 'Amazon',
    qty: 25,
    date: '2024-11-16',
    fulfillment: 'FBA',
    revenue: 625,
  },
  {
    id: 'sales-002',
    sku: 'SKU-001',
    marketplace_sku: 'B0ABC123',
    platform: 'Amazon',
    qty: 28,
    date: '2024-11-15',
    fulfillment: 'FBA',
    revenue: 700,
  },
  {
    id: 'sales-003',
    sku: 'SKU-003',
    marketplace_sku: 'B0XYZ789',
    platform: 'Amazon',
    qty: 15,
    date: '2024-11-16',
    fulfillment: 'FBA',
    revenue: 750,
  },
  // ... 更多销量数据可以根据需要生成
]

// ==================== SKU 映射数据 ====================

export interface SKUMapping {
  id: string
  internalSKU: string
  marketplaceSKU: string
  platform: string
  productName: string
  status: 'Mapped' | 'Unmapped' | 'Conflict'
  lastUpdated: string
}

export const mockSKUMappings: SKUMapping[] = [
  {
    id: 'map-001',
    internalSKU: 'SKU-001',
    marketplaceSKU: 'B0ABC123',
    platform: 'Amazon',
    productName: 'Wireless Mouse',
    status: 'Mapped',
    lastUpdated: '2024-11-10',
  },
  {
    id: 'map-002',
    internalSKU: 'SKU-002',
    marketplaceSKU: 'B0DEF456',
    platform: 'Amazon',
    productName: 'USB Cable',
    status: 'Mapped',
    lastUpdated: '2024-11-10',
  },
  {
    id: 'map-003',
    internalSKU: '',
    marketplaceSKU: 'WM-998877',
    platform: 'Walmart',
    productName: 'Phone Charger',
    status: 'Unmapped',
    lastUpdated: '2024-11-12',
  },
  {
    id: 'map-004',
    internalSKU: 'SKU-003',
    marketplaceSKU: 'B0XYZ789',
    platform: 'Amazon',
    productName: 'Bluetooth Speaker',
    status: 'Mapped',
    lastUpdated: '2024-11-10',
  },
  {
    id: 'map-005',
    internalSKU: 'SKU-005',
    marketplaceSKU: 'SHP-121212',
    platform: 'Shopify',
    productName: 'Screen Protector',
    status: 'Mapped',
    lastUpdated: '2024-11-11',
  },
]

// ==================== 辅助函数 ====================

/**
 * 根据 SKU 获取补货建议
 */
export const getReplenishmentBySKU = (sku: string): ReplenishmentItem | undefined => {
  return mockReplenishmentItems.find(item => item.sku === sku)
}

/**
 * 获取高优先级补货项
 */
export const getCriticalReplenishment = (): ReplenishmentItem[] => {
  return mockReplenishmentItems.filter(item => 
    item.priority === 'Critical' || item.daysOfCoverage < 10
  )
}

/**
 * 获取未解决的异常
 */
export const getOpenExceptions = (): ExceptionRecord[] => {
  return mockExceptions.filter(exc => 
    exc.status === 'Open' || exc.status === 'In_Progress'
  )
}

/**
 * 获取关键异常
 */
export const getCriticalExceptions = (): ExceptionRecord[] => {
  return mockExceptions.filter(exc => 
    exc.severity === 'Critical' && exc.status !== 'Resolved'
  )
}

// ==================== Sales Orders ====================

// 生成更多销售订单数据
const generateAdditionalSalesOrders = (): SalesOrder[] => {
  const additionalOrders: SalesOrder[] = []
  const platforms: Array<'Amazon US' | 'Amazon EU' | 'Shopify' | 'eBay' | 'Walmart'> = ['Amazon US', 'Amazon EU', 'Shopify', 'eBay', 'Walmart']
  const statuses: SalesOrderStatus[] = ['Pending', 'Processing', 'Shipped', 'In Transit', 'Out for Delivery', 'Delivered', 'Cancelled']
  const fulfillmentMethods: Array<'FBA' | 'FBM' | 'Dropship'> = ['FBA', 'FBM', 'Dropship']
  
  // 主要城市坐标（用于生成订单）
  const majorCities = [
    { city: 'Los Angeles', state: 'CA', country: 'USA', coords: [-118.24, 33.74] },
    { city: 'New York', state: 'NY', country: 'USA', coords: [-74.0, 40.7] },
    { city: 'Chicago', state: 'IL', country: 'USA', coords: [-87.62, 41.88] },
    { city: 'Houston', state: 'TX', country: 'USA', coords: [-95.36, 29.76] },
    { city: 'Phoenix', state: 'AZ', country: 'USA', coords: [-112.07, 33.45] },
    { city: 'Philadelphia', state: 'PA', country: 'USA', coords: [-75.16, 39.95] },
    { city: 'San Antonio', state: 'TX', country: 'USA', coords: [-98.49, 29.42] },
    { city: 'San Diego', state: 'CA', country: 'USA', coords: [-117.16, 32.72] },
    { city: 'Dallas', state: 'TX', country: 'USA', coords: [-96.80, 32.78] },
    { city: 'San Jose', state: 'CA', country: 'USA', coords: [-121.89, 37.34] },
    { city: 'Austin', state: 'TX', country: 'USA', coords: [-97.74, 30.27] },
    { city: 'Jacksonville', state: 'FL', country: 'USA', coords: [-81.66, 30.33] },
    { city: 'San Francisco', state: 'CA', country: 'USA', coords: [-122.42, 37.77] },
    { city: 'Columbus', state: 'OH', country: 'USA', coords: [-82.99, 39.96] },
    { city: 'Fort Worth', state: 'TX', country: 'USA', coords: [-97.33, 32.76] },
    { city: 'Charlotte', state: 'NC', country: 'USA', coords: [-80.84, 35.23] },
    { city: 'Seattle', state: 'WA', country: 'USA', coords: [-122.33, 47.61] },
    { city: 'Denver', state: 'CO', country: 'USA', coords: [-104.99, 39.74] },
    { city: 'Washington', state: 'DC', country: 'USA', coords: [-77.04, 38.91] },
    { city: 'Boston', state: 'MA', country: 'USA', coords: [-71.06, 42.36] },
    { city: 'El Paso', state: 'TX', country: 'USA', coords: [-106.48, 31.76] },
    { city: 'Detroit', state: 'MI', country: 'USA', coords: [-83.05, 42.33] },
    { city: 'Nashville', state: 'TN', country: 'USA', coords: [-86.78, 36.17] },
    { city: 'Portland', state: 'OR', country: 'USA', coords: [-122.68, 45.52] },
    { city: 'Oklahoma City', state: 'OK', country: 'USA', coords: [-97.52, 35.47] },
    { city: 'Las Vegas', state: 'NV', country: 'USA', coords: [-115.17, 36.11] },
    { city: 'Memphis', state: 'TN', country: 'USA', coords: [-90.05, 35.15] },
    { city: 'Louisville', state: 'KY', country: 'USA', coords: [-85.76, 38.25] },
    { city: 'Baltimore', state: 'MD', country: 'USA', coords: [-76.61, 39.29] },
    { city: 'Milwaukee', state: 'WI', country: 'USA', coords: [-87.91, 43.04] },
  ]
  
  const warehouses = [
    { name: 'Los Angeles Distribution Center', coords: [-118.24, 33.74] },
    { name: 'New York Warehouse', coords: [-74.0, 40.7] },
    { name: 'Chicago Distribution Center', coords: [-87.62, 41.88] },
    { name: 'Dallas Fulfillment Center', coords: [-96.80, 32.78] },
  ]
  
  const skus = [
    { sku: 'SKU-001', productName: 'Wireless Mouse', price: 24.99 },
    { sku: 'SKU-002', productName: 'USB Cable', price: 9.99 },
    { sku: 'SKU-003', productName: 'Bluetooth Speaker', price: 59.99 },
    { sku: 'SKU-004', productName: 'Phone Case', price: 14.99 },
    { sku: 'SKU-005', productName: 'Screen Protector', price: 5.99 },
    { sku: 'SKU-006', productName: 'Power Bank', price: 34.99 },
    { sku: 'SKU-007', productName: 'Keyboard', price: 45.99 },
    { sku: 'SKU-008', productName: 'Webcam', price: 79.99 },
    { sku: 'SKU-009', productName: 'USB Hub', price: 19.99 },
    { sku: 'SKU-010', productName: 'Monitor Stand', price: 49.99 },
  ]
  
  const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Jessica', 'William', 'Ashley', 'James', 'Amanda', 'Christopher', 'Melissa', 'Daniel', 'Michelle', 'Matthew', 'Kimberly', 'Anthony', 'Amy']
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee']
  
  // 生成过去60天的订单
  const today = new Date()
  for (let i = 0; i < 92; i++) {
    const orderDate = new Date(today)
    orderDate.setDate(orderDate.getDate() - i)
    
    // 每天生成1-3个订单
    const ordersPerDay = Math.floor(Math.random() * 3) + 1
    for (let j = 0; j < ordersPerDay; j++) {
      const orderId = `so-${String(9 + additionalOrders.length + 1).padStart(3, '0')}`
      const platform = platforms[Math.floor(Math.random() * platforms.length)]
      const status = statuses[Math.floor(Math.random() * statuses.length)]
      const skuData = skus[Math.floor(Math.random() * skus.length)]
      const quantity = Math.floor(Math.random() * 5) + 1
      const fulfillmentMethod = fulfillmentMethods[Math.floor(Math.random() * fulfillmentMethods.length)]
      
      // 随机选择仓库和目的地
      const warehouse = warehouses[Math.floor(Math.random() * warehouses.length)]
      const destination = majorCities[Math.floor(Math.random() * majorCities.length)]
      
      // 生成客户信息
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
      const customerName = `${firstName} ${lastName}`
      
      // 生成订单号
      const orderNumber = platform === 'Amazon US' ? `AMZ-US-${Math.floor(Math.random() * 900000) + 100000}`
        : platform === 'Amazon EU' ? `AMZ-EU-${Math.floor(Math.random() * 900000) + 100000}`
        : platform === 'Shopify' ? `SHP-${Math.floor(Math.random() * 900000) + 100000}`
        : platform === 'eBay' ? `EBAY-${Math.floor(Math.random() * 900000) + 100000}`
        : `WMT-${Math.floor(Math.random() * 900000) + 100000}`
      
      const orderDateStr = orderDate.toISOString()
      const expectedShipDate = new Date(orderDate)
      expectedShipDate.setDate(expectedShipDate.getDate() + Math.floor(Math.random() * 7) + 3)
      
      const order: SalesOrder = {
        id: orderId,
        orderNumber,
        platform,
        sku: skuData.sku,
        productName: skuData.productName,
        quantity,
        unitPrice: skuData.price,
        totalAmount: skuData.price * quantity,
        status,
        orderDate: orderDateStr,
        expectedShipDate: expectedShipDate.toISOString().split('T')[0],
        fulfillmentMethod,
        warehouseLocation: warehouse.name,
        warehouseCoordinates: warehouse.coords as [number, number],
        eta: new Date(expectedShipDate.getTime() + (Math.random() * 5 + 2) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        carrier: ['UPS Ground', 'FedEx Ground', 'USPS Priority', 'Amazon Logistics', 'DHL eCommerce', 'XPO Logistics'][Math.floor(Math.random() * 6)],
        customer: {
          name: customerName,
          address: `${Math.floor(Math.random() * 9999) + 1} ${['Main St', 'Oak Ave', 'Pine St', 'Elm St', 'Maple Dr', 'Cedar Ln'][Math.floor(Math.random() * 6)]}, ${destination.city}, ${destination.state} ${String(Math.floor(Math.random() * 90000) + 10000)}`,
          coordinates: destination.coords as [number, number]
        },
        originLocation: {
          city: warehouse.name.includes('Los Angeles') ? 'Los Angeles' : warehouse.name.includes('New York') ? 'New York' : warehouse.name.includes('Chicago') ? 'Chicago' : 'Dallas',
          state: warehouse.name.includes('Los Angeles') ? 'CA' : warehouse.name.includes('New York') ? 'NY' : warehouse.name.includes('Chicago') ? 'IL' : 'TX',
          country: 'USA',
          coordinates: warehouse.coords as [number, number]
        },
        destinationLocation: {
          city: destination.city,
          state: destination.state,
          country: destination.country,
          coordinates: destination.coords as [number, number]
        },
        outboundWarehouse: {
          id: `W-${String(Math.floor(Math.random() * 4) + 1).padStart(3, '0')}`,
          name: warehouse.name,
          location: `${warehouse.name.includes('Los Angeles') ? 'Los Angeles' : warehouse.name.includes('New York') ? 'New York' : warehouse.name.includes('Chicago') ? 'Chicago' : 'Dallas'}, ${warehouse.name.includes('Los Angeles') ? 'CA' : warehouse.name.includes('New York') ? 'NY' : warehouse.name.includes('Chicago') ? 'IL' : 'TX'}`,
          coordinates: warehouse.coords as [number, number]
        },
        outboundDate: expectedShipDate.toISOString().split('T')[0],
        outboundTime: `${String(Math.floor(Math.random() * 12) + 8).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`
      }
      
      // 如果已发货，添加实际发货日期和跟踪号
      if (status !== 'Pending' && status !== 'Processing') {
        order.actualShipDate = expectedShipDate.toISOString().split('T')[0]
        order.trackingNumber = `1Z${Math.random().toString().substring(2, 11)}${Math.random().toString().substring(2, 11)}`
      }
      
      // 如果在运输中，添加当前位置
      if (status === 'In Transit' || status === 'Out for Delivery') {
        const midCities = majorCities.filter(c => 
          c.city !== destination.city && 
          c.city !== (warehouse.name.includes('Los Angeles') ? 'Los Angeles' : warehouse.name.includes('New York') ? 'New York' : warehouse.name.includes('Chicago') ? 'Chicago' : 'Dallas')
        )
        const currentCity = midCities[Math.floor(Math.random() * midCities.length)]
        order.currentLocation = {
          city: currentCity.city,
          state: currentCity.state,
          country: currentCity.country,
          coordinates: currentCity.coords as [number, number]
        }
      }
      
      additionalOrders.push(order)
    }
  }
  
  return additionalOrders
}

// 合并原始订单和生成的订单
export const mockSalesOrders: SalesOrder[] = [
  {
    id: 'so-001',
    orderNumber: 'AMZ-US-123456',
    platform: 'Amazon US',
    sku: 'SKU-001',
    productName: 'Wireless Mouse',
    quantity: 2,
    unitPrice: 24.99,
    totalAmount: 49.98,
    status: 'Shipped',
    orderDate: '2024-11-20T10:30:00Z',
    expectedShipDate: '2024-12-08',
    actualShipDate: '2024-12-08',
    fulfillmentMethod: 'FBM',
    warehouseLocation: 'Los Angeles Distribution Center',
    warehouseCoordinates: [-118.24, 33.74],
    eta: '2024-12-10',
    carrier: 'UPS Ground',
    customer: {
      name: 'John Smith',
      address: '123 Main St, San Diego, CA 92101',
      coordinates: [-117.16, 32.72]
    },
    originLocation: {
      city: 'Los Angeles',
      state: 'CA',
      country: 'USA',
      coordinates: [-118.24, 33.74]
    },
    destinationLocation: {
      city: 'San Diego',
      state: 'CA',
      country: 'USA',
      coordinates: [-117.16, 32.72]
    },
    // Outbound Tracking 关联
    outboundLTLFTLId: 'ltl-001',
    outboundLastMileId: 'lm-001',
    outboundWarehouse: {
      id: 'W-001',
      name: 'Los Angeles Distribution Center',
      location: 'Los Angeles, CA',
      coordinates: [-118.24, 33.74]
    },
    outboundDate: '2024-12-08',
    outboundTime: '10:00'
  },
  {
    id: 'so-002',
    orderNumber: 'AMZ-US-123457',
    platform: 'Amazon US',
    sku: 'SKU-002',
    productName: 'USB Cable',
    quantity: 5,
    unitPrice: 9.99,
    totalAmount: 49.95,
    status: 'Shipped',
    orderDate: '2024-11-20T14:15:00Z',
    expectedShipDate: '2024-12-07',
    actualShipDate: '2024-12-07',
    fulfillmentMethod: 'FBA',
    warehouseLocation: 'Amazon FBA Warehouse - LAX5',
    warehouseCoordinates: [-118.24, 33.74],
    eta: '2024-12-09',
    carrier: 'Amazon Logistics',
    trackingNumber: '1Z999AA10123456784',
    shipmentId: 'ship-001',
    // Outbound Tracking 关联
    outboundLTLFTLId: 'ltl-001',
    outboundLastMileId: 'lm-001',
    outboundWarehouse: {
      id: 'W-001',
      name: 'Los Angeles Distribution Center',
      location: 'Los Angeles, CA',
      coordinates: [-118.24, 33.74]
    },
    outboundDate: '2024-12-08',
    outboundTime: '10:00',
    originLocation: {
      city: 'Los Angeles',
      state: 'CA',
      country: 'USA',
      coordinates: [-118.24, 33.74]
    },
    destinationLocation: {
      city: 'Phoenix',
      state: 'AZ',
      country: 'USA',
      coordinates: [-112.07, 33.45]
    },
    currentLocation: {
      city: 'Riverside',
      state: 'CA',
      country: 'USA',
      coordinates: [-117.40, 33.95]
    },
    lastMileShipment: {
      id: 'ship-001',
      shipmentNumber: 'SHIP-2024-001',
      carrier: 'Amazon Logistics',
      status: 'In Transit',
      currentLocation: {
        city: 'Riverside',
        state: 'CA',
        country: 'USA',
        coordinates: [-117.40, 33.95]
      },
      progress: 75
    }
  },
  {
    id: 'so-003',
    orderNumber: 'SHP-234567',
    platform: 'Shopify',
    sku: 'SKU-003',
    productName: 'Bluetooth Speaker',
    quantity: 1,
    unitPrice: 59.99,
    totalAmount: 59.99,
    status: 'Pending',
    orderDate: '2024-11-21T09:00:00Z',
    expectedShipDate: '2024-12-10',
    fulfillmentMethod: 'FBM',
    warehouseLocation: 'Los Angeles Distribution Center',
    warehouseCoordinates: [-118.24, 33.74],
    eta: '2024-12-12',
    carrier: 'FedEx Ground',
    customer: {
      name: 'Sarah Johnson',
      address: '456 Oak Ave, Portland, OR 97204',
      coordinates: [-122.68, 45.52]
    },
    originLocation: {
      city: 'Los Angeles',
      state: 'CA',
      country: 'USA',
      coordinates: [-118.24, 33.74]
    },
    destinationLocation: {
      city: 'Portland',
      state: 'OR',
      country: 'USA',
      coordinates: [-122.68, 45.52]
    },
    // Outbound Tracking 关联
    outboundLTLFTLId: 'ltl-001',
    outboundLastMileId: 'lm-001',
    outboundWarehouse: {
      id: 'W-001',
      name: 'Los Angeles Distribution Center',
      location: 'Los Angeles, CA',
      coordinates: [-118.24, 33.74]
    },
    outboundDate: '2024-12-08',
    outboundTime: '10:00'
  },
  {
    id: 'so-004',
    orderNumber: 'AMZ-EU-789012',
    platform: 'Amazon EU',
    sku: 'SKU-004',
    productName: 'Phone Case',
    quantity: 3,
    unitPrice: 14.99,
    totalAmount: 44.97,
    status: 'Shipped',
    orderDate: '2024-11-21T11:45:00Z',
    expectedShipDate: '2024-12-09',
    actualShipDate: '2024-12-08',
    fulfillmentMethod: 'FBA',
    warehouseLocation: 'New York Warehouse',
    warehouseCoordinates: [-74.0, 40.7],
    eta: '2024-12-11',
    carrier: 'XPO Logistics',
    trackingNumber: 'TBA123456789000',
    // Outbound Tracking 关联
    outboundLTLFTLId: 'ftl-001',
    outboundLastMileId: 'lm-002',
    outboundWarehouse: {
      id: 'W-002',
      name: 'New York Warehouse',
      location: 'New York, NY',
      coordinates: [-74.0, 40.7]
    },
    outboundDate: '2024-12-08',
    outboundTime: '08:00'
  },
  {
    id: 'so-005',
    orderNumber: 'WMT-345678',
    platform: 'Walmart',
    sku: 'SKU-006',
    productName: 'Power Bank',
    quantity: 2,
    unitPrice: 34.99,
    totalAmount: 69.98,
    status: 'Pending',
    orderDate: '2024-11-21T13:20:00Z',
    expectedShipDate: '2024-12-11',
    fulfillmentMethod: 'FBM',
    warehouseLocation: 'New York Warehouse',
    warehouseCoordinates: [-74.0, 40.7],
    eta: '2024-12-13',
    carrier: 'USPS Priority',
    customer: {
      name: 'Michael Brown',
      address: '789 Pine St, Chicago, IL 60601',
      coordinates: [-87.62, 41.88]
    },
    originLocation: {
      city: 'New York',
      state: 'NY',
      country: 'USA',
      coordinates: [-74.0, 40.7]
    },
    destinationLocation: {
      city: 'Chicago',
      state: 'IL',
      country: 'USA',
      coordinates: [-87.62, 41.88]
    }
  },
  {
    id: 'so-006',
    orderNumber: 'AMZ-US-456789',
    platform: 'Amazon US',
    sku: 'SKU-007',
    productName: 'Keyboard',
    quantity: 1,
    unitPrice: 45.99,
    totalAmount: 45.99,
    status: 'Processing',
    orderDate: '2024-11-21T15:30:00Z',
    expectedShipDate: '2024-12-08',
    fulfillmentMethod: 'FBA',
    warehouseLocation: 'Amazon FBA Warehouse - LAX5',
    warehouseCoordinates: [-118.24, 33.74],
    eta: '2024-12-10',
    carrier: 'Amazon Logistics',
    trackingNumber: '1Z999AA10987654321'
  },
  {
    id: 'so-007',
    orderNumber: 'EBAY-567890',
    platform: 'eBay',
    sku: 'SKU-001',
    productName: 'Wireless Mouse',
    quantity: 4,
    unitPrice: 22.99,
    totalAmount: 91.96,
    status: 'Pending',
    orderDate: '2024-11-21T16:00:00Z',
    expectedShipDate: '2024-12-09',
    fulfillmentMethod: 'Dropship',
    warehouseLocation: 'Third-party Fulfillment - CA',
    warehouseCoordinates: [-118.24, 33.74],
    eta: '2024-12-14',
    carrier: 'DHL eCommerce'
  },
  {
    id: 'so-008',
    orderNumber: 'SHP-678901',
    platform: 'Shopify',
    sku: 'SKU-005',
    productName: 'Screen Protector',
    quantity: 10,
    unitPrice: 5.99,
    totalAmount: 59.90,
    status: 'Processing',
    orderDate: '2024-11-21T17:15:00Z',
    expectedShipDate: '2024-12-10',
    fulfillmentMethod: 'FBM',
    warehouseLocation: 'Los Angeles Distribution Center',
    warehouseCoordinates: [-118.24, 33.74],
    eta: '2024-12-12',
    carrier: 'UPS Ground',
    trackingNumber: '1Z999AA10555666777',
    customer: {
      name: 'Emily Davis',
      address: '321 Elm St, Seattle, WA 98101',
      coordinates: [-122.33, 47.61]
    },
    originLocation: {
      city: 'Los Angeles',
      state: 'CA',
      country: 'USA',
      coordinates: [-118.24, 33.74]
    },
    destinationLocation: {
      city: 'Seattle',
      state: 'WA',
      country: 'USA',
      coordinates: [-122.33, 47.61]
    }
  },
  ...generateAdditionalSalesOrders(),
]

// 根据 ID 获取 Sales Order
export const getSalesOrderById = (id: string): SalesOrder | undefined => {
  return mockSalesOrders.find(order => order.id === id)
}

// 根据多个 ID 获取 Sales Orders
export const getSalesOrdersByIds = (ids: string[]): SalesOrder[] => {
  return mockSalesOrders.filter(order => ids.includes(order.id))
}

// ==================== CRD Exception 数据 ====================

export const mockCRDExceptions: CRDException[] = [
  // Critical - 严重延迟，已超过CRD 15天
  {
    exceptionId: 'CRD-EXC-001',
    exceptionType: 'CRD_DELAY',
    poNumber: 'PO-2024-1156',
    poId: '12',
    supplier: 'Shenzhen Electronics Ltd.',
    supplierContact: 'Kevin Wang - kevin.wang@sz-electronics.com',
    factory: 'Shenzhen Factory #2',
    
    originalCRD: '2024-11-10',
    updatedCRD: '2024-11-25',
    confirmedDate: '2024-11-11',
    delayDays: 15,
    
    severity: 'Critical',
    status: 'Action_Taken',
    
    productionProgress: 65,
    qcStatus: 'In_Progress',
    qcPassRate: 88,
    estimatedCompletion: '2024-11-26',
    
    skus: [
      {
        sku: 'SKU-001',
        productName: 'Wireless Mouse',
        orderedQty: 5000,
        completedQty: 3250,
        qcPassedQty: 2860
      },
      {
        sku: 'SKU-002',
        productName: 'USB Cable',
        orderedQty: 8000,
        completedQty: 5200,
        qcPassedQty: 4680
      }
    ],
    
    impact: {
      affectedShipments: ['SHIP-2024-001'],
      originalETD: '2024-11-13',
      newETD: '2024-11-28',
      etdDelay: 15,
      originalETA: '2024-12-08',
      newETA: '2024-12-23',
      etaDelay: 15,
      estimatedCost: 3200,
      stockOutRisk: 85,
      affectedSKUs: ['SKU-001', 'SKU-002'],
      affectedPlatforms: ['Amazon US', 'Shopify'],
      revenueAtRisk: 45000
    },
    
    actionPlan: 'Partial_Air',
    actionDetails: '已决定将SKU-001的2000件通过空运，其余海运。预计可减少库存缺口70%。',
    assignedTo: 'Sarah Chen',
    escalatedTo: 'Director - Supply Chain',
    
    rootCause: {
      category: 'Material_Shortage',
      detail: '关键电子元件（芯片）供应短缺，供应商延迟交付原材料14天',
      supplierExplanation: '由于全球芯片短缺，上游供应商未能按时交付关键组件。我们已从备用供应商紧急采购，但价格上涨15%。',
      preventiveMeasure: '建立双供应商策略，关键物料提前2周备货',
      responsibleParty: 'Supplier - Material Planning'
    },
    
    communications: [
      {
        date: '2024-11-11T09:00:00Z',
        from: 'Sarah Chen',
        to: 'Kevin Wang',
        message: 'CRD已过期，请紧急提供最新生产进度和预计完成时间',
        type: 'Email'
      },
      {
        date: '2024-11-11T14:30:00Z',
        from: 'Kevin Wang',
        to: 'Sarah Chen',
        message: '由于芯片短缺，生产延迟。现已完成65%，预计11月25日完成全部生产',
        type: 'Email'
      },
      {
        date: '2024-11-12T10:00:00Z',
        from: 'Sarah Chen',
        to: 'Kevin Wang',
        message: '召开紧急会议讨论应对方案',
        type: 'Meeting'
      }
    ],
    
    notes: [
      '已批准2000件SKU-001空运方案，额外成本$3200',
      '要求供应商每日更新生产进度',
      '已通知Amazon团队库存可能短缺，建议暂停促销活动'
    ],
    internalNotes: [
      '供应商信用评级下调，考虑减少未来订单量',
      '此次延迟可能导致Q4销售目标受影响'
    ],
    
    detectedAt: '2024-11-11T08:00:00Z',
    updatedAt: '2024-11-15T16:30:00Z',
    
    warningLevel: 4,
    daysBeforeCRD: 0
  },

  // High - CRD前3天检测到高风险
  {
    exceptionId: 'CRD-EXC-002',
    exceptionType: 'CRD_RISK',
    poNumber: 'PO-2024-1189',
    poId: '15',
    supplier: 'Guangzhou Home Goods Co.',
    supplierContact: 'Lisa Zhang - lisa@gz-homegoods.com',
    factory: 'Guangzhou Factory',
    
    originalCRD: '2024-11-25',
    confirmedDate: '2024-11-22',
    delayDays: 0,
    
    severity: 'High',
    status: 'Analyzing',
    
    productionProgress: 82,
    qcStatus: 'Pending',
    estimatedCompletion: '2024-11-27',
    
    skus: [
      {
        sku: 'SKU-003',
        productName: 'Bluetooth Speaker',
        orderedQty: 3000,
        completedQty: 2460
      }
    ],
    
    impact: {
      affectedShipments: ['SHIP-2024-003'],
      originalETD: '2024-11-28',
      newETD: '2024-12-02',
      etdDelay: 4,
      originalETA: '2024-12-23',
      newETA: '2024-12-27',
      etaDelay: 4,
      estimatedCost: 800,
      stockOutRisk: 45,
      affectedSKUs: ['SKU-003'],
      affectedPlatforms: ['Amazon US'],
      revenueAtRisk: 15000
    },
    
    assignedTo: 'Mike Johnson',
    
    rootCause: {
      category: 'QC_Issue',
      detail: '首批产品质检发现电池续航时间不达标，需要返工',
      supplierExplanation: '第一轮QC发现约20%产品电池性能未达标准，正在更换电池并重新测试'
    },
    
    communications: [
      {
        date: '2024-11-22T09:30:00Z',
        from: 'Mike Johnson',
        to: 'Lisa Zhang',
        message: 'CRD在3天后，当前进度82%有风险，请确认能否按时完成',
        type: 'Email'
      }
    ],
    
    notes: [
      'CRD前3天预警触发',
      '供应商承诺加班赶工，预计延迟2-3天',
      '评估是否需要改订舱位'
    ],
    
    detectedAt: '2024-11-22T08:00:00Z',
    updatedAt: '2024-11-22T16:00:00Z',
    
    warningLevel: 3,
    daysBeforeCRD: 3
  }
]

// 辅助函数
export const getCRDExceptionsByStatus = (status: string) => {
  return mockCRDExceptions.filter(exc => exc.status === status)
}

export const getHighRiskCRDExceptions = () => {
  return mockCRDExceptions.filter(exc => 
    exc.severity === 'Critical' || exc.severity === 'High'
  )
}

export const getActiveCRDExceptions = () => {
  return mockCRDExceptions.filter(exc => exc.status !== 'Resolved')
}

export const getCRDExceptionByPO = (poNumber: string) => {
  return mockCRDExceptions.find(exc => exc.poNumber === poNumber)
}

export const mockCRDStats: CRDStats = {
  totalPOs: 24,
  onTimeCRDs: 22,
  delayedCRDs: 2,
  atRiskCRDs: 2,
  crdOnTimeRate: 91.67,
  avgDelayDays: 7.5,
  totalImpactCost: 4000,
  topDelayReasons: [
    { reason: 'Material_Shortage', count: 1, percentage: 50 },
    { reason: 'QC_Issue', count: 1, percentage: 50 }
  ]
}


