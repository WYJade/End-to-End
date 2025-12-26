export interface SmallParcelOrder {
  id: string
  trackingNumber: string
  orderId: string
  customerId: string
  customerName: string
  status: 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'exception' | 'pending'
  carrier: 'UPS' | 'FedEx' | 'USPS' | 'DHL'
  serviceType: 'ground' | 'express' | 'overnight' | 'priority'
  
  // 地理位置信息
  origin: {
    warehouseId: string
    warehouseName: string
    address: string
    city: string
    state: string
    zipCode: string
    coordinates: [number, number] // [lng, lat]
  }
  
  destination: {
    address: string
    city: string
    state: string
    zipCode: string
    coordinates: [number, number] // [lng, lat]
  }
  
  // 时间信息
  orderDate: string
  pickupDate?: string
  estimatedDelivery: string
  actualDelivery?: string
  
  // 包裹信息
  weight: number
  dimensions: {
    length: number
    width: number
    height: number
  }
  
  // 成本信息
  shippingCost: number
  zone: string // UPS/FedEx Zone (1-8)
  
  // 路由信息
  route?: TrackingEvent[]
  
  // 异常信息
  exception?: {
    type: 'delay' | 'damage' | 'lost' | 'address_issue' | 'weather' | 'carrier_issue'
    description: string
    timestamp: string
  }
}

export interface TrackingEvent {
  timestamp: string
  location: string
  status: string
  description: string
  coordinates?: [number, number]
}

export interface Warehouse {
  id: string
  name: string
  address: string
  city: string
  state: string
  zipCode: string
  coordinates: [number, number]
  capacity: number
  currentVolume: number
  
  // 覆盖范围
  coverageZones: {
    oneDay: string[] // ZIP codes for 1-day delivery
    twoDay: string[] // ZIP codes for 2-day delivery
  }
  
  // 成本信息
  operatingCost: number
  avgShippingCost: {
    ground: number
    express: number
    overnight: number
  }
}

export interface CarrierNode {
  id: string
  carrier: 'UPS' | 'FedEx' | 'USPS' | 'DHL'
  type: 'hub' | 'facility' | 'depot' | 'delivery_center'
  name: string
  address: string
  city: string
  state: string
  coordinates: [number, number]
  
  // 处理能力
  dailyCapacity: number
  currentLoad: number
  
  // 服务区域
  serviceZipCodes: string[]
}

export interface ZipCodeData {
  zipCode: string
  city: string
  state: string
  coordinates: [number, number]
  
  // 订单密度数据
  orderVolume: {
    daily: number
    weekly: number
    monthly: number
  }
  
  // 历史趋势
  trend: 'increasing' | 'decreasing' | 'stable'
  trendPercentage: number
  
  // 配送性能
  avgDeliveryTime: number
  onTimeRate: number
  exceptionRate: number
}

export interface HeatmapData {
  zipCode: string
  coordinates: [number, number]
  intensity: number // 0-1, 订单密度
  orderCount: number
  color: string
}

export interface FulfillmentAnalysis {
  orderId: string
  destination: {
    zipCode: string
    coordinates: [number, number]
  }
  
  // 仓库选项分析
  warehouseOptions: {
    warehouseId: string
    warehouseName: string
    
    // 成本分析
    shippingCost: {
      ground: number
      express: number
      overnight: number
    }
    
    // 时效分析
    transitTime: {
      ground: number // days
      express: number
      overnight: number
    }
    
    // 推荐度
    recommendation: 'best_cost' | 'best_speed' | 'balanced' | 'not_recommended'
    score: number // 0-100
  }[]
  
  // 最终推荐
  recommendedWarehouse: string
  reason: string
}

export interface RegionalPerformance {
  region: string // state or metro area
  coordinates: [number, number]
  
  metrics: {
    totalOrders: number
    onTimeDeliveryRate: number
    avgDeliveryTime: number
    exceptionRate: number
    customerSatisfaction: number
  }
  
  // 趋势数据
  trends: {
    orderGrowth: number // percentage
    performanceChange: number // percentage
  }
  
  // 问题识别
  issues: {
    type: 'carrier_delay' | 'warehouse_capacity' | 'weather' | 'address_quality'
    severity: 'low' | 'medium' | 'high'
    description: string
    affectedOrders: number
  }[]
}

export interface SmallParcelDashboardData {
  // 热力图数据
  heatmapData: HeatmapData[]
  
  // 履约状态数据
  fulfillmentData: {
    orders: SmallParcelOrder[]
    warehouses: Warehouse[]
    carrierNodes: CarrierNode[]
  }
  
  // 覆盖分析数据
  coverageData: {
    warehouses: Warehouse[]
    zipCodeData: ZipCodeData[]
    fulfillmentAnalysis: FulfillmentAnalysis[]
  }
  
  // 区域性能数据
  regionalPerformance: RegionalPerformance[]
}

// Removed old view types - now using standard GIS/List/Report views

export interface SmallParcelFilters {
  dateRange: {
    start: string
    end: string
  }
  carriers: string[]
  statuses: string[]
  warehouses: string[]
  regions: string[]
  serviceTypes: string[]
}