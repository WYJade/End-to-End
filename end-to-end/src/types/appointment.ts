/**
 * Appointment Types
 */

export type AppointmentType = 'Warehouse' | 'Terminal'
export type AppointmentSubType = 'Inbound' | 'Outbound' | 'Return' | 'Pickup' | 'Return'
export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled' | 'Rescheduled'
export type AppointmentViewMode = 'map' | 'calendar' | 'list' | 'report'
export type CalendarViewMode = 'month' | 'week' | 'day'

// 仓库入库预约
export interface WarehouseAppointment {
  id: string
  appointmentNumber: string // APT-WH-2024-001
  type: 'Warehouse'
  subType: 'Inbound' | 'Outbound' | 'Return'
  
  // 关联信息
  asnId?: string
  asnNumber?: string
  poId?: string
  poNumber?: string
  inboundPlanId?: string
  
  // 仓库信息
  warehouseId: string
  warehouseName: string
  warehouseLocation: string
  warehouseCoordinates?: [number, number]
  
  // 预约时间
  requestedDate: string // ISO 日期
  requestedTimeSlot: string // 09:00-12:00
  confirmedDate?: string
  confirmedTimeSlot?: string
  actualArrivalTime?: string
  actualCompletionTime?: string
  
  // 预约详情
  appointmentType: 'Standard' | 'Express' | 'Scheduled'
  dockNumber?: string // 码头号
  doorNumber?: string // 门号
  
  // 货物信息
  containerCount?: number
  palletCount?: number
  estimatedDuration: number // 预计时长（分钟）
  actualDuration?: number
  
  // 状态
  status: AppointmentStatus
  
  // 联系人信息
  contactPerson?: string
  contactPhone?: string
  contactEmail?: string
  
  // 备注和异常
  notes?: string[]
  exceptionReason?: string
  
  // 时间戳
  createdAt: string
  updatedAt: string
  confirmedAt?: string
  completedAt?: string
  cancelledAt?: string
}

// 港口提柜预约
export interface TerminalAppointment {
  id: string
  appointmentNumber: string // APT-TERM-2024-001
  type: 'Terminal'
  subType: 'Pickup' | 'Return'
  
  // 关联信息
  containerId?: string
  containerNumber?: string
  shipmentId?: string
  shipmentNumber?: string
  mbl?: string
  hbl?: string
  
  // 港口信息
  portId: string
  portName: string
  terminalId: string
  terminalName: string
  portLocation: string
  portCoordinates?: [number, number]
  
  // 预约时间
  requestedDate: string
  requestedTimeSlot: string
  confirmedDate?: string
  confirmedTimeSlot?: string
  actualArrivalTime?: string
  actualPickupTime?: string
  
  // 预约详情
  appointmentType: 'Standard' | 'Express' | 'Scheduled'
  gateNumber?: string // 闸口号
  
  // 集装箱信息
  containerCount: number
  containerTypes: string[] // 20GP, 40HQ, etc.
  estimatedDuration: number // 预计时长（分钟）
  actualDuration?: number
  
  // 拖车信息
  drayageId?: string
  drayageCompany?: string
  driverName?: string
  driverPhone?: string
  truckNumber?: string
  
  // 状态
  status: AppointmentStatus
  
  // 联系人信息
  contactPerson?: string
  contactPhone?: string
  contactEmail?: string
  
  // 备注和异常
  notes?: string[]
  exceptionReason?: string
  
  // 时间戳
  createdAt: string
  updatedAt: string
  confirmedAt?: string
  completedAt?: string
  cancelledAt?: string
}

// 联合类型
export type Appointment = WarehouseAppointment | TerminalAppointment

// 时间窗口
export interface TimeSlot {
  id: string
  warehouseId?: string
  terminalId?: string
  date: string // ISO 日期
  startTime: string // HH:mm
  endTime: string // HH:mm
  capacity: number // 可预约数量
  bookedCount: number // 已预约数量
  availableCount: number // 可用数量
  status: 'Available' | 'Full' | 'Closed'
  priority?: 'High' | 'Medium' | 'Low'
}

// 预约筛选条件
export interface AppointmentFilters {
  type: 'all' | 'warehouse' | 'terminal'
  status: 'all' | AppointmentStatus
  warehouse?: 'all' | string // Warehouse名称筛选
  dateRange?: {
    start: Date
    end: Date
  }
  searchQuery?: string
}

// 预约视图状态
export interface AppointmentViewState {
  viewMode: AppointmentViewMode
  calendarViewMode?: CalendarViewMode
  selectedDate?: Date | null
  filters: AppointmentFilters
  selectedAppointment: Appointment | null
}

