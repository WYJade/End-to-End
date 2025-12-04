# Drayage Module Design (拖车模块设计)

## 📋 业务概述

Drayage（拖车）是港口提柜的核心业务，负责从港口/码头提取集装箱并运输到指定目的地（通常是仓库）。这是供应链中连接港口和仓库的关键环节。

## 🎯 业务目标

1. **提柜管理**：管理从港口提柜到交付的完整流程
2. **资源调度**：优化拖车公司、司机、车辆的分配
3. **实时跟踪**：实时跟踪拖车位置和任务状态
4. **成本控制**：管理和优化拖车费用
5. **时效管理**：确保按时提柜和交付，避免滞港/滞箱费用

## 🔄 业务流程

### 1. 提柜任务创建流程

```
Terminal Appointment 确认
    ↓
创建 Drayage Task（提柜任务）
    ↓
选择拖车公司（或自动分配）
    ↓
分配司机和车辆
    ↓
任务状态：Pending → Assigned
    ↓
司机接受任务
    ↓
任务状态：Assigned → Accepted
    ↓
司机前往港口
    ↓
任务状态：Accepted → In Transit (To Terminal)
    ↓
到达港口，提柜
    ↓
任务状态：In Transit → Picked Up
    ↓
运输到目的地
    ↓
任务状态：Picked Up → In Transit (To Warehouse)
    ↓
到达目的地，交付
    ↓
任务状态：In Transit → Delivered
    ↓
任务完成确认
    ↓
任务状态：Delivered → Completed
```

### 2. 还空箱流程（可选）

```
空箱需要归还
    ↓
创建 Return Task（还箱任务）
    ↓
分配拖车和司机
    ↓
从仓库提取空箱
    ↓
运输到指定还箱地点
    ↓
还箱完成
    ↓
任务完成
```

## 📊 数据模型设计

### 1. DrayageTask（拖车任务）

```typescript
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

export interface DrayageTask {
  id: string
  taskNumber: string              // DRAY-2024-001
  
  // 任务类型
  taskType: DrayageTaskType
  
  // 关联信息
  terminalAppointmentId?: string  // 关联的港口预约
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
  requestedPickupDate: string     // 要求提柜日期
  requestedPickupTime?: string     // 要求提柜时间
  scheduledPickupDate?: string     // 计划提柜日期
  scheduledPickupTime?: string     // 计划提柜时间
  actualPickupDate?: string        // 实际提柜日期
  actualPickupTime?: string        // 实际提柜时间
  requestedDeliveryDate: string    // 要求交付日期
  requestedDeliveryTime?: string   // 要求交付时间
  scheduledDeliveryDate?: string   // 计划交付日期
  scheduledDeliveryTime?: string   // 计划交付时间
  actualDeliveryDate?: string      // 实际交付日期
  actualDeliveryTime?: string      // 实际交付时间
  
  // 拖车资源
  drayageCompanyId?: string
  drayageCompanyName?: string
  driverId?: string
  driverName?: string
  driverPhone?: string
  truckId?: string
  truckNumber?: string
  truckType?: string               // Truck, Chassis, etc.
  
  // 状态
  status: DrayageTaskStatus
  
  // 费用信息
  baseRate?: number                 // 基础费率
  distanceRate?: number             // 距离费率
  totalCost?: number                // 总费用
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
```

### 2. DrayageTrackingEvent（跟踪事件）

```typescript
export interface DrayageTrackingEvent {
  id: string
  taskId: string
  eventType: 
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
  
  timestamp: string
  location?: {
    coordinates: [number, number]
    address?: string
  }
  description?: string
  driverNotes?: string
  photos?: string[]                 // 照片URL
}
```

### 3. DrayageCompany（拖车公司）

```typescript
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
```

### 4. Driver（司机）

```typescript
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
```

### 5. Truck（车辆）

```typescript
export interface Truck {
  id: string
  truckNumber: string               // 车牌号
  truckType: string                 // Truck, Chassis, etc.
  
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
```

## 🎨 UI/UX 设计

### 视图模式

1. **GIS View（地图视图）**
   - 显示港口、仓库位置
   - 显示拖车实时位置
   - 显示任务路线
   - 标记任务状态
   - 点击标记查看详情

2. **List View（列表视图）**
   - 任务列表
   - 筛选和搜索
   - 状态统计
   - 任务详情卡片

### 核心功能

1. **任务管理**
   - 创建任务
   - 分配拖车/司机
   - 状态更新
   - 任务取消

2. **实时跟踪**
   - GPS位置跟踪
   - 状态更新
   - 事件记录
   - 预计到达时间

3. **费用管理**
   - 费用计算
   - 发票管理
   - 付款跟踪

4. **异常处理**
   - 延迟预警
   - 异常记录
   - 处理流程

## 🔗 与其他模块的关联

1. **Terminal Appointment**：从港口预约创建拖车任务
2. **Shipment**：关联Shipment信息
3. **Container**：关联集装箱信息
4. **Warehouse**：关联仓库信息
5. **Demurrage & Detention**：避免滞港/滞箱费用
6. **Exception**：异常情况触发异常记录

## 📈 KPI指标

1. **时效指标**
   - 平均提柜时间
   - 平均交付时间
   - 准时率

2. **成本指标**
   - 平均拖车费用
   - 费用节省（避免滞港/滞箱）

3. **效率指标**
   - 任务完成率
   - 异常率
   - 资源利用率


