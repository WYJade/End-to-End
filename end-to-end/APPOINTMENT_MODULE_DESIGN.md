# Appointment（预约）模块设计文档

## 📋 业务背景

Appointment（预约）模块是供应链管理系统中的关键组件，负责管理仓库入库预约和港口提柜预约，确保货物能够按时、有序地进入仓库或从港口提取，避免延误和额外费用。

### 业务价值

1. **时间窗口管理**：通过预约系统，仓库和港口可以合理安排接收/提柜时间，避免拥堵
2. **成本控制**：避免因未预约导致的等待时间、滞港/滞箱费用
3. **效率提升**：提前规划，减少现场等待时间，提高操作效率
4. **异常预警**：及时发现预约冲突、延误等异常情况
5. **可视化追踪**：通过 GIS 地图可视化预约位置和时间，便于管理

### 业务痛点

1. **预约冲突**：多个 ASN 预约同一时间窗口，导致仓库无法处理
2. **预约延误**：货物未按时到达，预约时间已过，需要重新预约
3. **预约缺失**：未提前预约，到达后需要等待或产生额外费用
4. **信息不透明**：无法实时查看预约状态和可用时间窗口
5. **协调困难**：供应商、仓库、港口之间的预约协调困难

## 🎯 模块定位

### 在整体系统中的位置

```
供应链管理系统
├── Purchase Order (采购订单)
│   └── 生成 ASN
├── Shipment Tracking (运输跟踪)
│   └── 到达港口/仓库前触发预约需求
├── Appointment Management (预约管理) ⭐ 本模块
│   ├── Warehouse Inbound Appointment (仓库入库预约)
│   │   ├── ASN → Appointment
│   │   ├── 预约时间窗口
│   │   ├── 预约确认
│   │   └── 预约执行
│   └── Terminal Appointment (港口提柜预约)
│       ├── Container Arrival → Appointment
│       ├── 预约提柜时间
│       ├── 预约确认
│       └── 预约执行
├── Warehouse Management (仓库管理)
│   └── 接收预约的货物
└── Port & Drayage (港口和拖车)
    └── 执行提柜预约
```

### 与其他模块的关系

- **ASN → Warehouse Appointment**：ASN 创建后，需要预约仓库接收时间
- **Shipment Arrival → Terminal Appointment**：货物到达港口后，需要预约提柜时间
- **Appointment → Inbound Plan**：预约确认后，创建 Inbound Plan
- **Appointment → Drayage**：Terminal Appointment 确认后，安排拖车提柜
- **Appointment → Exception**：预约冲突、延误等触发异常

## 🏗️ 功能架构设计

### 1. Warehouse Inbound Appointment（仓库入库预约）

#### 1.1 核心功能

**1.1.1 预约创建（Appointment Creation）**
- 从 ASN 自动创建预约需求
- 手动创建预约
- 选择仓库和预约类型
- 设置预计到达时间（ETA）
- 选择可用时间窗口

**1.1.2 时间窗口管理（Time Slot Management）**
- 查看仓库可用时间窗口
- 时间窗口容量管理
- 时间窗口冲突检测
- 时间窗口优先级设置

**1.1.3 预约确认（Appointment Confirmation）**
- 仓库确认预约
- 发送预约确认通知
- 更新预约状态
- 生成预约凭证

**1.1.4 预约修改和取消（Appointment Modification & Cancellation）**
- 修改预约时间
- 取消预约
- 重新预约
- 记录修改历史

**1.1.5 预约执行（Appointment Execution）**
- 预约到达提醒
- 预约签到
- 预约完成确认
- 实际到达时间记录

#### 1.2 业务流程

```
ASN 创建
    ↓
检查是否需要预约
    ↓
选择可用时间窗口
    ↓
提交预约请求
    ↓
仓库审核确认
    ↓
预约确认通知
    ↓
货物到达前提醒
    ↓
预约签到
    ↓
货物接收
    ↓
预约完成
```

#### 1.3 预约状态流转

```
Pending (待确认)
    ↓
Confirmed (已确认)
    ↓
Scheduled (已安排)
    ↓
In Progress (进行中)
    ↓
Completed (已完成)
    ↓
Cancelled (已取消)
    ↓
Rescheduled (已重新安排)
```

### 2. Terminal Appointment（港口提柜预约）

#### 2.1 核心功能

**2.1.1 预约创建（Appointment Creation）**
- 从 Container Arrival 自动创建预约需求
- 手动创建预约
- 选择港口和码头
- 设置预计提柜时间
- 选择可用时间窗口

**2.1.2 时间窗口管理（Time Slot Management）**
- 查看港口可用时间窗口
- 时间窗口容量管理
- 时间窗口冲突检测
- 优先时间窗口设置

**2.1.3 预约确认（Appointment Confirmation）**
- 港口确认预约
- 发送预约确认通知
- 更新预约状态
- 生成提柜凭证

**2.1.4 预约修改和取消（Appointment Modification & Cancellation）**
- 修改预约时间
- 取消预约
- 重新预约
- 记录修改历史

**2.1.5 预约执行（Appointment Execution）**
- 预约到达提醒
- 预约签到
- 提柜完成确认
- 实际提柜时间记录

#### 2.2 业务流程

```
Container Arrival
    ↓
检查是否需要预约
    ↓
选择可用时间窗口
    ↓
提交预约请求
    ↓
港口审核确认
    ↓
预约确认通知
    ↓
安排拖车
    ↓
预约到达提醒
    ↓
预约签到
    ↓
提柜执行
    ↓
预约完成
```

#### 2.3 预约状态流转

```
Pending (待确认)
    ↓
Confirmed (已确认)
    ↓
Scheduled (已安排)
    ↓
Drayage Assigned (拖车已安排)
    ↓
In Progress (进行中)
    ↓
Completed (已完成)
    ↓
Cancelled (已取消)
    ↓
Rescheduled (已重新安排)
```

## 📊 数据模型设计

### 1. Warehouse Inbound Appointment

```typescript
// 仓库入库预约
interface WarehouseAppointment {
  id: string
  appointmentNumber: string // APT-WH-2024-001
  type: 'Inbound' | 'Outbound' | 'Return'
  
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
  status: 'Pending' | 'Confirmed' | 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled' | 'Rescheduled'
  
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

// 时间窗口
interface TimeSlot {
  id: string
  warehouseId: string
  date: string // ISO 日期
  startTime: string // HH:mm
  endTime: string // HH:mm
  capacity: number // 可预约数量
  bookedCount: number // 已预约数量
  availableCount: number // 可用数量
  status: 'Available' | 'Full' | 'Closed'
  priority?: 'High' | 'Medium' | 'Low'
}
```

### 2. Terminal Appointment

```typescript
// 港口提柜预约
interface TerminalAppointment {
  id: string
  appointmentNumber: string // APT-TERM-2024-001
  type: 'Pickup' | 'Return'
  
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
  status: 'Pending' | 'Confirmed' | 'Scheduled' | 'Drayage Assigned' | 'In Progress' | 'Completed' | 'Cancelled' | 'Rescheduled'
  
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

// 港口时间窗口
interface TerminalTimeSlot {
  id: string
  terminalId: string
  date: string
  startTime: string
  endTime: string
  capacity: number
  bookedCount: number
  availableCount: number
  status: 'Available' | 'Full' | 'Closed'
  priority?: 'High' | 'Medium' | 'Low'
}
```

## 🎨 UI/UX 设计

### 1. Appointment 主页面 - 视图切换

#### 1.1 页面布局（支持三种视图）

```
┌─────────────────────────────────────────────────────────┐
│ Appointment Management                    [+ New] [Filter] │
├─────────────────────────────────────────────────────────┤
│ [🗺️ Map] [📅 Calendar] [📋 List]  [All] [Warehouse] [Terminal] │
├─────────────────────────────────────────────────────────┤
│                                                         │
│              [根据选择的视图显示内容]                    │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

#### 1.2 视图切换功能

- **地图视图（Map View）**：在地图上显示所有预约位置
- **日历视图（Calendar View）**：以日历形式显示预约时间
- **列表视图（List View）**：以列表形式显示预约详情

### 2. 日历视图（Calendar View）⭐ 新增

#### 2.1 日历布局

```
┌─────────────────────────────────────────────────────────┐
│ 📅 Calendar View                    [Today] [< Dec >]   │
├─────────────────────────────────────────────────────────┤
│ [Month] [Week] [Day]                                    │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Sun    Mon    Tue    Wed    Thu    Fri    Sat         │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐       │
│ │ 1  │ │ 2  │ │ 3  │ │ 4  │ │ 5  │ │ 6  │ │ 7  │       │
│ │    │ │    │ │    │ │    │ │    │ │    │ │    │       │
│ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘       │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐       │
│ │ 8  │ │ 9  │ │10  │ │11  │ │12  │ │13  │ │14  │       │
│ │    │ │    │ │    │ │    │ │    │ │    │ │    │       │
│ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘       │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐       │
│ │15  │ │16  │ │17  │ │18  │ │19  │ │20  │ │21  │       │
│ │    │ │    │ │📅  │ │📅  │ │    │ │    │ │    │       │
│ │    │ │    │ │APT │ │APT │ │    │ │    │ │    │       │
│ │    │ │    │ │WH  │ │TERM│ │    │ │    │ │    │       │
│ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘       │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐       │
│ │22  │ │23  │ │24  │ │25  │ │26  │ │27  │ │28  │       │
│ │    │ │    │ │    │ │    │ │    │ │    │ │    │       │
│ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘       │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐       │
│ │29  │ │30  │ │31  │ │    │ │    │ │    │ │    │       │
│ │    │ │    │ │    │ │    │ │    │ │    │ │    │       │
│ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘       │
└─────────────────────────────────────────────────────────┘
```

#### 2.2 日历单元格设计

每个日期单元格显示：
- **日期数字**：显示日期
- **预约标记**：显示该日期的预约数量
- **颜色编码**：
  - 蓝色：Warehouse Appointment
  - 紫色：Terminal Appointment
  - 绿色：今日
  - 红色：有冲突的预约
- **点击交互**：点击日期显示该日期的所有预约

#### 2.3 日历视图 - 月视图（Month View）

```
┌─────────────────────────────────────────────────────────┐
│ December 2024                    [Today] [<] [>]       │
├─────────────────────────────────────────────────────────┤
│ Sun  Mon  Tue  Wed  Thu  Fri  Sat                      │
├─────────────────────────────────────────────────────────┤
│     1    2    3    4    5    6                         │
│                                                         │
│  7    8    9   10   11   12   13                       │
│                                                         │
│ 14   15   16   17   18   19   20                       │
│              📅 2   📅 1                               │
│              APT-WH APT-TERM                           │
│              09:00  14:00                              │
│                                                         │
│ 21   22   23   24   25   26   27                       │
│                                                         │
│ 28   29   30   31                                      │
└─────────────────────────────────────────────────────────┘
```

#### 2.4 日历视图 - 周视图（Week View）

```
┌─────────────────────────────────────────────────────────┐
│ Week of Dec 16-22, 2024              [Today] [<] [>]   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Sun Dec 16                                            │
│  ┌─────────────────────────────────────────────────┐   │
│  │ No appointments                                  │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  Mon Dec 17                                            │
│  ┌─────────────────────────────────────────────────┐   │
│  │ 📅 APT-WH-2024-001                              │   │
│  │ 09:00 - 12:00  Los Angeles DC                   │   │
│  │ Status: Confirmed                                │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  Tue Dec 18                                            │
│  ┌─────────────────────────────────────────────────┐   │
│  │ 📅 APT-TERM-2024-001                            │   │
│  │ 14:00 - 17:00  LA Port Terminal                 │   │
│  │ Status: Scheduled                                │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  Wed Dec 19                                            │
│  ┌─────────────────────────────────────────────────┐   │
│  │ No appointments                                  │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

#### 2.5 日历视图 - 日视图（Day View）

```
┌─────────────────────────────────────────────────────────┐
│ December 17, 2024                    [Today] [<] [>]   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  00:00                                                 │
│  ────────────────────────────────────────────────────  │
│  06:00                                                 │
│  ────────────────────────────────────────────────────  │
│  09:00 ┌───────────────────────────────────────────┐   │
│        │ 📅 APT-WH-2024-001                        │   │
│        │ Warehouse Inbound                         │   │
│        │ Los Angeles DC                            │   │
│        │ 09:00 - 12:00 (3 hours)                  │   │
│        │ Status: Confirmed                         │   │
│        │ [View Details]                            │   │
│  12:00 └───────────────────────────────────────────┘   │
│  ────────────────────────────────────────────────────  │
│  14:00                                                 │
│  ────────────────────────────────────────────────────  │
│  18:00                                                 │
│  ────────────────────────────────────────────────────  │
│  21:00                                                 │
│  ────────────────────────────────────────────────────  │
│  24:00                                                 │
└─────────────────────────────────────────────────────────┘
```

#### 2.6 日历上的预约卡片设计

**小型卡片（月视图）**：
```
┌─────────────┐
│ 📅 APT-WH   │
│ 09:00-12:00 │
│ LA DC       │
└─────────────┘
```

**中型卡片（周视图）**：
```
┌─────────────────────────────┐
│ 📅 APT-WH-2024-001          │
│ Warehouse Inbound            │
│ 09:00 - 12:00               │
│ Los Angeles DC              │
│ Status: Confirmed            │
└─────────────────────────────┘
```

**大型卡片（日视图）**：
```
┌─────────────────────────────────────────┐
│ 📅 APT-WH-2024-001                      │
│ Warehouse Inbound                        │
│                                          │
│ Date: Dec 17, 2024                      │
│ Time: 09:00 - 12:00                     │
│ Warehouse: Los Angeles DC               │
│ Dock: Dock 3                            │
│                                          │
│ Status: Confirmed                        │
│ ASN: ASN-2024-001                        │
│                                          │
│ [View Details] [Reschedule] [Cancel]    │
└─────────────────────────────────────────┘
```

### 3. 列表视图（List View）

#### 3.1 列表布局

```
┌─────────────────────────────────────────────────────────┐
│ 📋 List View                    [+ New] [Filter]        │
├─────────────────────────────────────────────────────────┤
│ [All] [Warehouse] [Terminal] [Pending] [Today] [Week]  │
├─────────────────────────────────────────────────────────┤
│ ┌───────────────────────────────────────────────────┐ │
│ │ APT-WH-2024-001    Warehouse Inbound              │ │
│ │ Los Angeles DC     Dec 17, 2024  09:00-12:00     │ │
│ │ Status: Confirmed  ASN: ASN-2024-001            │ │
│ │ [View] [Reschedule] [Cancel]                    │ │
│ └───────────────────────────────────────────────────┘ │
│ ┌───────────────────────────────────────────────────┐ │
│ │ APT-TERM-2024-001  Terminal Pickup               │ │
│ │ LA Port Terminal   Dec 18, 2024  14:00-17:00    │ │
│ │ Status: Scheduled  Container: CONT-001           │ │
│ │ [View] [Reschedule] [Cancel]                    │ │
│ └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

#### 1.2 筛选和搜索

- **类型筛选**：All / Warehouse / Terminal
- **状态筛选**：All / Pending / Confirmed / Scheduled / In Progress / Completed / Cancelled
- **时间筛选**：Today / This Week / This Month / Custom Range
- **搜索**：按 Appointment Number、ASN Number、PO Number、Container Number 搜索

### 2. Appointment 详情页面

#### 2.1 Warehouse Appointment 详情

```
┌─────────────────────────────────────────────────────────┐
│ APT-WH-2024-001                    [Edit] [Cancel] [×] │
├─────────────────────────────────────────────────────────┤
│ Status: Confirmed                                      │
│ Type: Warehouse Inbound                                │
├─────────────────────────────────────────────────────────┤
│ Appointment Details                                    │
│ • Date: Dec 17, 2024                                   │
│ • Time Slot: 09:00 - 12:00                            │
│ • Warehouse: Los Angeles Distribution Center          │
│ • Dock: Dock 3                                         │
│ • Duration: ~180 minutes                              │
├─────────────────────────────────────────────────────────┤
│ Related Information                                    │
│ • ASN: ASN-2024-001                                   │
│ • PO: PO-2024-001                                     │
│ • Inbound Plan: IN-2024-001                           │
├─────────────────────────────────────────────────────────┤
│ Timeline                                               │
│ ✓ Created (Dec 10, 2024)                              │
│ ✓ Confirmed (Dec 11, 2024)                            │
│ → Scheduled (Dec 17, 2024 09:00)                      │
│ ○ In Progress                                         │
│ ○ Completed                                           │
├─────────────────────────────────────────────────────────┤
│ Contact Information                                    │
│ • Contact: John Smith                                 │
│ • Phone: +1-234-567-8900                              │
│ • Email: john@example.com                             │
└─────────────────────────────────────────────────────────┘
```

#### 2.2 Terminal Appointment 详情

```
┌─────────────────────────────────────────────────────────┐
│ APT-TERM-2024-001                  [Edit] [Cancel] [×] │
├─────────────────────────────────────────────────────────┤
│ Status: Scheduled                                      │
│ Type: Terminal Pickup                                  │
├─────────────────────────────────────────────────────────┤
│ Appointment Details                                    │
│ • Date: Dec 18, 2024                                   │
│ • Time Slot: 14:00 - 17:00                            │
│ • Port: Los Angeles Port                               │
│ • Terminal: Terminal A                                 │
│ • Gate: Gate 5                                         │
│ • Duration: ~120 minutes                              │
├─────────────────────────────────────────────────────────┤
│ Container Information                                  │
│ • Container Count: 2                                  │
│ • Container Types: 40HQ, 20GP                        │
│ • Container Numbers: CONT-001, CONT-002               │
├─────────────────────────────────────────────────────────┤
│ Drayage Information                                    │
│ • Drayage Company: ABC Logistics                      │
│ • Driver: Mike Johnson                                │
│ • Truck Number: TRK-12345                             │
│ • Phone: +1-234-567-8901                              │
├─────────────────────────────────────────────────────────┤
│ Related Information                                    │
│ • Shipment: SHIP-2024-001                             │
│ • MBL: MBL-2024-001                                   │
│ • HBL: HBL-2024-001                                   │
├─────────────────────────────────────────────────────────┤
│ Timeline                                               │
│ ✓ Created (Dec 15, 2024)                              │
│ ✓ Confirmed (Dec 16, 2024)                            │
│ ✓ Drayage Assigned (Dec 17, 2024)                     │
│ → Scheduled (Dec 18, 2024 14:00)                      │
│ ○ In Progress                                         │
│ ○ Completed                                           │
└─────────────────────────────────────────────────────────┘
```

### 3. Appointment 创建/编辑页面

#### 3.1 创建 Warehouse Appointment

```
┌─────────────────────────────────────────────────────────┐
│ Create Warehouse Appointment                           │
├─────────────────────────────────────────────────────────┤
│ Step 1: Select ASN                                     │
│ [Search ASN...]                                        │
│ • ASN-2024-001 (PO-2024-001)                          │
│ • ASN-2024-002 (PO-2024-002)                          │
├─────────────────────────────────────────────────────────┤
│ Step 2: Select Warehouse                              │
│ • Los Angeles Distribution Center                     │
│ • New York Warehouse                                   │
├─────────────────────────────────────────────────────────┤
│ Step 3: Select Time Slot                               │
│ Calendar View:                                         │
│ ┌─────────────────────────────────────────────────┐   │
│ │ Dec 17, 2024                                    │   │
│ │ [09:00-12:00] Available (3 slots)              │   │
│ │ [14:00-17:00] Available (2 slots)              │   │
│ │ [18:00-21:00] Full                              │   │
│ └─────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────┤
│ Step 4: Additional Information                        │
│ • Dock Number: [Select...]                            │
│ • Contact Person: [Enter...]                          │
│ • Contact Phone: [Enter...]                           │
│ • Notes: [Enter...]                                   │
├─────────────────────────────────────────────────────────┤
│ [Cancel] [Previous] [Submit]                          │
└─────────────────────────────────────────────────────────┘
```

### 4. Dashboard 集成

#### 4.1 Appointment Summary Panel

```
┌─────────────────────────────────────────────────────────┐
│ Appointments                              [View All] [×]│
├─────────────────────────────────────────────────────────┤
│ Today's Appointments (3)                               │
│ ┌───────────────────────────────────────────────────┐  │
│ │ APT-WH-2024-001                                   │  │
│ │ 09:00 - 12:00  Los Angeles DC                    │  │
│ │ Status: In Progress                              │  │
│ └───────────────────────────────────────────────────┘  │
│ ┌───────────────────────────────────────────────────┐  │
│ │ APT-TERM-2024-001                                 │  │
│ │ 14:00 - 17:00  LA Port Terminal                  │  │
│ │ Status: Scheduled                                 │  │
│ └───────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────┤
│ Upcoming (5)                                            │
│ • Tomorrow: 2 appointments                            │
│ • This Week: 3 appointments                           │
└─────────────────────────────────────────────────────────┘
```

## 🔄 视图切换设计

### 1. 视图切换功能

#### 1.1 三种视图模式

- **地图视图（Map View）**：
  - 在地图上显示所有预约位置
  - 使用标记和路线可视化预约
  - 适合查看地理分布和路线规划

- **日历视图（Calendar View）**：
  - 以日历形式显示预约时间
  - 支持月视图、周视图、日视图
  - 适合查看时间安排和冲突检测

- **列表视图（List View）**：
  - 以列表形式显示预约详情
  - 支持排序、筛选、搜索
  - 适合查看详细信息和批量操作

#### 1.2 视图切换交互

```
点击 Appointment 按钮
    ↓
显示视图切换工具栏
    ↓
用户选择视图（Map / Calendar / List）
    ↓
切换视图并保持筛选条件
    ↓
更新显示内容
```

#### 1.3 视图状态管理

```typescript
type AppointmentViewMode = 'map' | 'calendar' | 'list'
type CalendarViewMode = 'month' | 'week' | 'day'

interface AppointmentViewState {
  viewMode: AppointmentViewMode
  calendarViewMode?: CalendarViewMode
  selectedDate?: Date
  filters: {
    type: 'all' | 'warehouse' | 'terminal'
    status: 'all' | 'pending' | 'confirmed' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
    dateRange?: {
      start: Date
      end: Date
    }
  }
}
```

### 2. 日历视图详细设计

#### 2.1 日历功能特性

- **多视图支持**：
  - 月视图：显示整月的预约
  - 周视图：显示一周的详细预约
  - 日视图：显示单日的详细时间轴

- **交互功能**：
  - 点击日期：显示该日期的所有预约
  - 拖拽预约：修改预约时间（如果允许）
  - 双击预约：打开详情面板
  - 右键菜单：快速操作（修改、取消等）

- **视觉设计**：
  - 颜色编码：不同类型预约使用不同颜色
  - 状态指示：不同状态使用不同样式
  - 冲突提示：冲突的预约高亮显示
  - 今日标记：当前日期特殊标记

#### 2.2 日历上的预约显示规则

**月视图**：
- 显示预约数量标记（如 "📅 3"）
- 鼠标悬停显示预约列表
- 点击日期切换到日视图

**周视图**：
- 显示预约卡片（中型）
- 按时间顺序排列
- 显示时间范围

**日视图**：
- 显示时间轴（00:00 - 24:00）
- 预约以时间块形式显示
- 显示完整预约信息

#### 2.3 日历冲突检测

- **时间冲突**：同一时间窗口有多个预约
- **资源冲突**：同一仓库/港口同一时间有多个预约
- **冲突提示**：红色边框或背景高亮
- **冲突解决**：建议调整时间或资源

### 3. 视图切换实现方案

#### 3.1 组件结构

```
AppointmentPage
├── AppointmentViewSwitcher (视图切换工具栏)
│   ├── [🗺️ Map] 按钮
│   ├── [📅 Calendar] 按钮
│   └── [📋 List] 按钮
├── AppointmentMapView (地图视图)
│   └── 使用 ShipmentMap 组件显示预约位置
├── AppointmentCalendarView (日历视图)
│   ├── CalendarHeader (日历头部：年月选择、视图切换)
│   ├── CalendarViewSwitcher (月/周/日视图切换)
│   ├── MonthView (月视图)
│   │   ├── CalendarGrid (日历网格)
│   │   └── AppointmentBadge (预约标记)
│   ├── WeekView (周视图)
│   │   ├── WeekHeader (周头部)
│   │   └── AppointmentCard (预约卡片)
│   └── DayView (日视图)
│       ├── TimeAxis (时间轴)
│       └── AppointmentTimeBlock (预约时间块)
└── AppointmentListView (列表视图)
    ├── AppointmentFilters (筛选器)
    └── AppointmentCard (预约卡片列表)
```

#### 3.2 状态共享

```typescript
// 使用 React Context 或状态管理库
interface AppointmentViewContext {
  viewMode: 'map' | 'calendar' | 'list'
  calendarViewMode: 'month' | 'week' | 'day'
  selectedDate: Date | null
  filters: AppointmentFilters
  appointments: Appointment[]
  selectedAppointment: Appointment | null
  setViewMode: (mode: 'map' | 'calendar' | 'list') => void
  setCalendarViewMode: (mode: 'month' | 'week' | 'day') => void
  setSelectedDate: (date: Date | null) => void
  setFilters: (filters: AppointmentFilters) => void
  setSelectedAppointment: (appointment: Appointment | null) => void
}
```

#### 3.3 视图切换逻辑

```typescript
// 切换视图时的处理逻辑
const handleViewSwitch = (newView: 'map' | 'calendar' | 'list') => {
  // 1. 保存当前视图的状态（如果需要）
  // 2. 切换视图模式
  setViewMode(newView)
  
  // 3. 根据新视图调整布局
  if (newView === 'calendar') {
    // 如果是切换到日历视图，默认显示月视图
    setCalendarViewMode('month')
    // 如果没有选中日期，设置为今天
    if (!selectedDate) {
      setSelectedDate(new Date())
    }
  }
  
  // 4. 保持筛选条件不变
  // filters 保持不变
  
  // 5. 更新 URL（如果需要）
  // updateURL({ view: newView })
}
```

#### 3.4 日历视图交互设计

**月视图交互**：
- 点击日期：切换到日视图并选中该日期
- 鼠标悬停：显示该日期的预约数量提示
- 拖拽预约：修改预约日期（如果允许）

**周视图交互**：
- 点击预约卡片：打开详情面板
- 拖拽预约：修改预约时间（如果允许）
- 双击预约：打开编辑页面

**日视图交互**：
- 点击时间块：在该时间创建新预约
- 点击预约：打开详情面板
- 拖拽预约：修改预约时间（如果允许）
- 右键菜单：快速操作（修改、取消等）

#### 3.5 日历视图性能优化

- **虚拟滚动**：月视图只渲染可见的日期单元格
- **懒加载**：按需加载预约数据
- **缓存策略**：缓存已加载的预约数据
- **防抖处理**：日期切换时防抖处理

## 🗺️ GIS 集成设计（地图视图）

### 1. Appointment 在地图上的显示

#### 1.1 Warehouse Appointment 标记

- **位置**：仓库坐标
- **图标**：📅 Calendar 图标（蓝色）
- **颜色**：
  - Pending: 灰色 (#9ca3af)
  - Confirmed: 蓝色 (#3b82f6)
  - Scheduled: 绿色 (#10b981)
  - In Progress: 橙色 (#f97316)
  - Completed: 深绿色 (#059669)
  - Cancelled: 红色 (#ef4444)
- **动画**：Scheduled/In Progress 状态显示脉动动画
- **信息**：显示 Appointment Number、时间、状态

#### 1.2 Terminal Appointment 标记

- **位置**：港口/码头坐标
- **图标**：🚢 Ship 图标（紫色）
- **颜色**：同上
- **动画**：同上
- **信息**：显示 Appointment Number、时间、Container Number

### 2. 点击交互

#### 2.1 点击 Warehouse Appointment 标记

- 显示 Appointment 详情面板
- 高亮相关仓库
- 显示相关 ASN/PO 信息

#### 2.2 点击 Terminal Appointment 标记

- 显示 Appointment 详情面板
- 高亮相关港口
- 显示相关 Container/Shipment 信息

### 3. 路线显示

#### 3.1 Warehouse Appointment 路线

- **起点**：供应商位置（如果已知）
- **终点**：仓库位置
- **样式**：虚线，颜色根据状态变化
- **显示时机**：当 Appointment 状态为 Scheduled 或 In Progress 时

#### 3.2 Terminal Appointment 路线

- **起点**：港口位置
- **终点**：仓库位置（如果已安排拖车）
- **样式**：虚线，颜色根据状态变化
- **显示时机**：当 Appointment 状态为 Scheduled 或 In Progress 时

## 🔄 业务流程设计

### 1. Warehouse Appointment 完整流程

```
1. ASN 创建
   ↓
2. 检查是否需要预约
   ↓
3. 查看可用时间窗口
   ↓
4. 选择时间窗口并提交预约
   ↓
5. 仓库审核预约请求
   ↓
6. 预约确认/拒绝
   ↓
7. 发送确认通知
   ↓
8. 预约前提醒（24小时前）
   ↓
9. 货物到达，预约签到
   ↓
10. 开始接收货物
    ↓
11. 接收完成，预约完成
    ↓
12. 更新 Inbound Plan 状态
```

### 2. Terminal Appointment 完整流程

```
1. Container Arrival
   ↓
2. 检查是否需要预约
   ↓
3. 查看可用时间窗口
   ↓
4. 选择时间窗口并提交预约
   ↓
5. 港口审核预约请求
   ↓
6. 预约确认/拒绝
   ↓
7. 发送确认通知
   ↓
8. 安排拖车
   ↓
9. 预约前提醒（24小时前）
   ↓
10. 拖车到达，预约签到
    ↓
11. 开始提柜
    ↓
12. 提柜完成，预约完成
    ↓
13. 更新 Container 状态
```

## 📈 KPI 和报表

### 1. Appointment KPI

- **预约准时率**：按时到达的预约比例
- **预约完成率**：成功完成的预约比例
- **预约取消率**：取消的预约比例
- **平均等待时间**：从提交到确认的平均时间
- **时间窗口利用率**：时间窗口的使用率
- **预约冲突次数**：预约冲突的次数

### 2. 报表

- **Appointment 日报**：每日预约统计
- **Appointment 周报**：每周预约统计
- **仓库预约分析**：各仓库预约情况分析
- **港口预约分析**：各港口预约情况分析
- **异常预约报告**：异常预约的详细报告

## ✅ 验收标准

### 功能验收

- ✅ 可以创建 Warehouse Appointment
- ✅ 可以创建 Terminal Appointment
- ✅ 可以查看可用时间窗口
- ✅ 可以确认/修改/取消预约
- ✅ 可以查看预约详情
- ✅ **可以在地图上显示预约位置（地图视图）**
- ✅ **可以在日历上显示预约信息（日历视图）**
- ✅ **可以切换视图模式（地图/日历/列表）**
- ✅ **日历视图支持月/周/日三种视图切换**
- ✅ **日历视图支持冲突检测和提示**
- ✅ **日历视图支持点击日期查看预约详情**
- ✅ **日历视图支持拖拽修改预约时间（如果允许）**
- ✅ 可以接收预约提醒

### 性能验收

- ✅ 预约列表加载时间 < 2秒
- ✅ 时间窗口查询响应时间 < 1秒
- ✅ 地图标记渲染流畅
- ✅ **日历视图渲染流畅（支持虚拟滚动）**
- ✅ **视图切换响应时间 < 500ms**

### 用户体验验收

- ✅ 界面清晰易懂
- ✅ 操作流程顺畅
- ✅ 信息完整准确
- ✅ 异常处理友好

---

**设计日期**: 2024-12-08  
**设计者**: Supply Chain Tech Team  
**版本**: v1.0

