/**
 * Drayage Types - 拖车模块类型定义
 */

export type DrayageTaskType = 'Pickup' | 'Return' | 'Transfer'
export type DrayageTaskStatus = 
  | 'Pending'           // 待分配
  | 'Assigned'          // 已分配
  | 'Accepted'          // 司机已接受
  | 'In Transit'         // 运输中
  | 'Picked Up'          // 已提柜
  | 'Delivered'          // 已交付
  | 'Completed'          // 已完成
  | 'Cancelled'          // 已取消
  | 'Exception'          // 异常

export type DrayageEventType = 
  | 'Task Created'
  | 'Assigned'
  | 'Accepted'
  | 'Departed Origin'
  | 'Arrived at Terminal'
  | 'Pickup Started'
  | 'Pickup Completed'
  | 'Departed Terminal'
  | 'In Transit'
  | 'Arrived at Destination'
  | 'Delivery Started'
  | 'Delivery Completed'
  | 'Exception'
  | 'Completed'
  | 'Cancelled'

export interface DrayageTrackingEvent {
  id: string
  taskId: string
  eventType: DrayageEventType
  timestamp: string
  location?: {
    coordinates: [number, number]
    address?: string
  }
  description?: string
  driverNotes?: string
  photos?: string[]
}

export interface DrayageTask {
  id: string
  taskNumber: string              // DRAY-2024-001
  
  // 任务类型
  taskType: DrayageTaskType
  
  // 关联信息
  terminalAppointmentId?: string
  terminalAppointmentNumber?: string
  shipmentId?: string
  shipmentNumber?: string
  containerId?: string
  containerNumber: string
  containerType: string           // 20GP, 40HQ, etc.
  poId?: string
  poNumber?: string
  
  // 起点信息（港口/码头）
  originPortId: string
  originPortName: string
  originTerminalId?: string
  originTerminalName?: string
  originLocation: string
  originCoordinates?: [number, number]
  originGateNumber?: string
  
  // 终点信息（仓库/目的地）
  destinationWarehouseId?: string
  destinationWarehouseName?: string
  destinationLocation: string
  destinationCoordinates?: [number, number]
  destinationAddress?: string
  
  // 路线信息
  routeDistance?: number           // 距离（公里）
  estimatedDuration?: number       // 预计时长（分钟）
  actualDuration?: number          // 实际时长（分钟）
  
  // 时间信息
  requestedPickupDate: string
  requestedPickupTime?: string
  scheduledPickupDate?: string
  scheduledPickupTime?: string
  actualPickupDate?: string
  actualPickupTime?: string
  requestedDeliveryDate: string
  requestedDeliveryTime?: string
  scheduledDeliveryDate?: string
  scheduledDeliveryTime?: string
  actualDeliveryDate?: string
  actualDeliveryTime?: string
  
  // 拖车资源
  drayageCompanyId?: string
  drayageCompanyName?: string
  driverId?: string
  driverName?: string
  driverPhone?: string
  truckId?: string
  truckNumber?: string
  truckType?: string
  
  // 状态
  status: DrayageTaskStatus
  
  // 费用信息
  baseRate?: number
  distanceRate?: number
  totalCost?: number
  currency?: string
  invoiceNumber?: string
  paidDate?: string
  
  // 跟踪信息
  currentLocation?: {
    coordinates: [number, number]
    address?: string
    timestamp?: string
  }
  trackingEvents?: DrayageTrackingEvent[]
  
  // 异常信息
  exceptionReason?: string
  exceptionType?: 'Delay' | 'Damage' | 'Missing' | 'Other'
  delayMinutes?: number
  
  // 备注
  notes?: string[]
  internalNotes?: string[]
  
  // 时间戳
  createdAt: string
  updatedAt: string
  assignedAt?: string
  acceptedAt?: string
  startedAt?: string
  completedAt?: string
  cancelledAt?: string
}

export interface DrayageCompany {
  id: string
  name: string
  contactPerson?: string
  phone?: string
  email?: string
  address?: string
  
  // 能力信息
  availableTrucks?: number
  totalTrucks?: number
  serviceAreas?: string[]           // 服务区域（港口ID列表）
  
  // 评级信息
  rating?: number                   // 1-5星
  totalTasks?: number
  completedTasks?: number
  onTimeRate?: number               // 准时率
  
  // 费率信息
  baseRate?: number
  distanceRate?: number             // 每公里费率
  
  // 状态
  status: 'Active' | 'Inactive' | 'Suspended'
  
  createdAt: string
  updatedAt: string
}

export interface Driver {
  id: string
  name: string
  phone: string
  email?: string
  licenseNumber?: string
  
  // 所属公司
  drayageCompanyId: string
  drayageCompanyName: string
  
  // 状态
  status: 'Available' | 'Assigned' | 'In Transit' | 'Off Duty'
  currentTaskId?: string
  
  // 评级信息
  rating?: number
  totalTasks?: number
  completedTasks?: number
  onTimeRate?: number
  
  // 当前位置
  currentLocation?: {
    coordinates: [number, number]
    timestamp?: string
  }
  
  createdAt: string
  updatedAt: string
}

export interface Truck {
  id: string
  truckNumber: string
  truckType: string
  
  // 所属公司
  drayageCompanyId: string
  drayageCompanyName: string
  
  // 当前司机
  currentDriverId?: string
  currentDriverName?: string
  
  // 状态
  status: 'Available' | 'Assigned' | 'In Transit' | 'Maintenance'
  currentTaskId?: string
  
  // 当前位置
  currentLocation?: {
    coordinates: [number, number]
    timestamp?: string
  }
  
  createdAt: string
  updatedAt: string
}


