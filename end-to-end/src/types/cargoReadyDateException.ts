// Cargo Ready Date Exception Types (货物准备日期异常)
export type CargoReadyDateExceptionType =
  | 'EARLY_READY'           // 提前准备
  | 'DELAYED_READY'         // 延迟准备
  | 'MISSING_DATE'          // 日期缺失
  | 'DATE_MISMATCH'         // 日期不匹配
  | 'SCHEDULE_CONFLICT'     // 计划冲突
  | 'DOCUMENTATION_ISSUE'   // 文档问题

export type CargoReadyDateExceptionSeverity = 'Critical' | 'High' | 'Medium' | 'Low'
export type CargoReadyDateExceptionStatus = 'Open' | 'In_Progress' | 'Resolved' | 'Closed'

export interface CargoReadyDateException {
  exceptionId: string
  poNumber: string
  poId: string
  shipmentNumber?: string
  shipmentId?: string
  containerNumber?: string
  containerId?: string
  exceptionType: CargoReadyDateExceptionType
  severity: CargoReadyDateExceptionSeverity
  status: CargoReadyDateExceptionStatus
  
  // 日期信息
  plannedReadyDate: string        // 计划准备日期
  actualReadyDate?: string         // 实际准备日期
  scheduledPickupDate?: string     // 计划提货日期
  scheduledShipDate?: string        // 计划发货日期
  
  // 异常详情
  delayDays?: number               // 延迟天数（负数表示提前）
  title: string
  description: string
  
  // 影响信息
  affectedQuantity?: number        // 受影响数量
  financialImpact?: number         // 财务影响
  affectedContainers?: string[]    // 受影响集装箱列表
  
  // 位置信息
  location?: {
    coordinates: [number, number]  // [longitude, latitude]
    locationName: string
    locationType: 'supplier' | 'factory' | 'warehouse' | 'port' | 'distribution_center'
  }
  
  // 关联信息
  supplier?: string
  carrier?: string
  warehouse?: string
  
  // 时间戳
  createdAt: string
  updatedAt: string
  resolvedAt?: string
  
  // 处理信息
  assignedTo?: string
  relatedPOs?: string[]           // 相关PO号列表
  relatedShipments?: string[]      // 相关Shipment号列表
  notes?: string[]
  
  // 风险评估
  riskLevel?: 'High' | 'Medium' | 'Low'
  impactOnSchedule?: 'Critical' | 'Significant' | 'Minor' | 'None'
  mitigationPlan?: string          // 缓解计划
}

