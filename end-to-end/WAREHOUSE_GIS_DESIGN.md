# Warehouse, Inbound & Outbound GIS 地图显示设计文档

## 📋 概述

本文档设计 Warehouse（仓库）、Inbound（入库）和 Outbound（出库）模块在 GIS 地图上的可视化展示方案。

## 🎯 设计目标

1. **可视化仓库位置**：在地图上清晰展示所有仓库位置
2. **入库路线展示**：显示从供应商到仓库的入库运输路线
3. **出库路线展示**：显示从仓库到客户的出库配送路线
4. **状态可视化**：通过颜色和图标区分不同状态
5. **交互体验**：支持点击查看详情、筛选和聚合显示

## 🗺️ GIS 地图元素设计

### 1. 仓库标记（Warehouse Markers）

#### 1.1 标记样式
- **图标**：🏢 Warehouse 图标（蓝色）
- **大小**：中等大小（比普通标记大）
- **颜色**：
  - 正常状态：蓝色 (#3b82f6)
  - 有异常：红色 (#ef4444)
  - 高库存：绿色 (#10b981)
- **动画**：有活动的 Inbound/Outbound 时显示脉动动画

#### 1.2 标记信息
- **显示内容**：
  - 仓库名称
  - Inbound 数量（待入库）
  - Outbound 数量（待出库）
  - 库存状态（可选）
- **点击交互**：
  - 显示仓库详情面板
  - 高亮该仓库相关的所有路线

#### 1.3 聚合显示
- **多仓库聚合**：当缩放级别较小时，按区域聚合显示
- **聚合标记**：显示该区域的仓库数量和活动数量

### 2. Inbound（入库）路线展示

#### 2.1 路线样式
- **路线类型**：从供应商位置到仓库位置的直线或曲线
- **颜色方案**：
  - `Planned`：灰色虚线 (#9ca3af)
  - `In Transit`：橙色实线 (#f97316)
  - `Arrived`：绿色实线 (#10b981)
  - `Receiving`：蓝色实线 (#3b82f6)
  - `Exception`：红色实线 (#ef4444)
- **线宽**：根据数量动态调整（数量越多线越粗）
- **动画**：In Transit 状态显示流动动画

#### 2.2 起点标记（供应商）
- **图标**：🏭 Factory 图标（橙色）
- **显示信息**：
  - 供应商名称
  - PO 数量
  - 计划到达时间
- **点击交互**：显示供应商相关的所有 Inbound Plans

#### 2.3 终点标记（仓库）
- **图标**：🏢 Warehouse 图标（蓝色）
- **显示信息**：
  - 仓库名称
  - 待接收数量
  - 预计到达时间

#### 2.4 运输中位置标记（可选）
- **图标**：🚚 Truck 图标（橙色，脉动动画）
- **显示信息**：
  - 当前位置
  - 预计到达时间
  - 运输进度

### 3. Outbound（出库）路线展示

#### 3.1 路线样式
- **路线类型**：从仓库位置到客户地址的路线
- **颜色方案**：
  - `Planned`：灰色虚线 (#9ca3af)
  - `Allocated`：黄色实线 (#eab308)
  - `Picking`：蓝色实线 (#3b82f6)
  - `Packing`：紫色实线 (#a855f7)
  - `Ready`：绿色实线 (#10b981)
  - `Shipped`：深绿色实线 (#059669)
  - `Exception`：红色实线 (#ef4444)
- **线宽**：根据订单数量动态调整
- **动画**：Picking/Packing/Ready 状态显示流动动画

#### 3.2 起点标记（仓库）
- **图标**：🏢 Warehouse 图标（蓝色）
- **显示信息**：
  - 仓库名称
  - 待出库数量
  - 预计发货时间

#### 3.3 终点标记（客户）
- **图标**：🏠 Home 图标（绿色）
- **聚合显示**：同一区域的多个订单聚合显示
- **显示信息**：
  - 客户区域
  - 订单数量
  - 预计送达时间

#### 3.4 配送中位置标记（可选）
- **图标**：🚚 Truck 图标（绿色，脉动动画）
- **显示信息**：
  - 当前位置
  - 预计送达时间
  - 配送进度

### 4. 路线聚合显示

#### 4.1 Inbound 路线聚合
- **按供应商聚合**：同一供应商的多条路线合并显示
- **按仓库聚合**：同一仓库的多条路线合并显示
- **聚合标记**：显示路线数量和总数量

#### 4.2 Outbound 路线聚合
- **按仓库聚合**：同一仓库的多条路线合并显示
- **按客户区域聚合**：同一区域的多条路线合并显示
- **聚合标记**：显示订单数量和总数量

## 🎨 交互设计

### 1. 地图交互

#### 1.1 点击仓库标记
- **显示仓库详情面板**：
  - 仓库基本信息
  - Inbound Plans 列表
  - Outbound Plans 列表
  - 库存概览（可选）
- **高亮相关路线**：
  - 高亮所有 Inbound 路线（橙色）
  - 高亮所有 Outbound 路线（绿色）
  - 其他路线变淡

#### 1.2 点击 Inbound 路线
- **显示 Inbound Plan 详情面板**：
  - Plan Number
  - PO Number
  - 供应商信息
  - 仓库信息
  - 状态和进度
  - 预计到达时间
- **高亮相关元素**：
  - 高亮起点（供应商）
  - 高亮终点（仓库）
  - 其他路线变淡

#### 1.3 点击 Outbound 路线
- **显示 Outbound Plan 详情面板**：
  - Plan Number
  - Sales Order IDs
  - 仓库信息
  - 客户信息
  - 状态和进度
  - 预计发货时间
- **高亮相关元素**：
  - 高亮起点（仓库）
  - 高亮终点（客户）
  - 其他路线变淡

### 2. 筛选和过滤

#### 2.1 状态筛选
- **Inbound 状态筛选**：
  - All / Planned / In Transit / Arrived / Receiving / QC / Putaway / Completed / Exception
- **Outbound 状态筛选**：
  - All / Planned / Allocated / Picking / Packing / Ready / Shipped / Exception
- **筛选效果**：只显示符合筛选条件的路线和标记

#### 2.2 仓库筛选
- **选择特定仓库**：只显示该仓库相关的路线
- **多仓库选择**：支持选择多个仓库

#### 2.3 时间范围筛选
- **按计划时间筛选**：显示指定时间范围内的 Plans
- **按实际时间筛选**：显示指定时间范围内的实际活动

### 3. 图层控制

#### 3.1 图层开关
- **Inbound 图层**：显示/隐藏所有 Inbound 路线
- **Outbound 图层**：显示/隐藏所有 Outbound 路线
- **Warehouse 图层**：显示/隐藏所有仓库标记

#### 3.2 图层优先级
- **默认显示**：所有图层都显示
- **点击切换**：可以单独显示某个图层
- **组合显示**：可以组合显示多个图层

## 📊 详情面板设计

### 1. Warehouse 详情面板

```
┌─────────────────────────────────────────┐
│ 🏢 Los Angeles Distribution Center [×] │
├─────────────────────────────────────────┤
│ Warehouse ID: W-001                    │
│ Location: Los Angeles, CA               │
│ Coordinates: 33.74°N, 118.24°W         │
├─────────────────────────────────────────┤
│ 📦 Inbound Plans                        │
│ • IN-2024-001 (In Transit)             │
│ • IN-2024-002 (Arrived)                 │
│ • IN-2024-003 (Planned)                 │
│ [View All Inbound Plans]               │
├─────────────────────────────────────────┤
│ 🚚 Outbound Plans                       │
│ • OUT-2024-001 (Picking)                │
│ • OUT-2024-002 (Ready)                  │
│ • OUT-2024-003 (Shipped)                │
│ [View All Outbound Plans]               │
├─────────────────────────────────────────┤
│ 📊 Statistics                           │
│ • Total Inbound: 12                     │
│ • Total Outbound: 25                    │
│ • Inventory Value: $125K                │
└─────────────────────────────────────────┘
```

### 2. Inbound Plan 详情面板

```
┌─────────────────────────────────────────┐
│ 📦 IN-2024-001                    [×]  │
├─────────────────────────────────────────┤
│ Plan Number: IN-2024-001               │
│ PO Number: PO-2024-001                 │
│ Status: In Transit              [75%]  │
├─────────────────────────────────────────┤
│ Supplier:                              │
│ ABC Supplier                           │
│ Shenzhen, Guangdong, China             │
│ 🏭 [114.07, 22.62]                     │
├─────────────────────────────────────────┤
│ Warehouse:                             │
│ Los Angeles Distribution Center        │
│ Los Angeles, CA                        │
│ 🏢 [-118.24, 33.74]                    │
├─────────────────────────────────────────┤
│ Items:                                 │
│ • SKU-001: Wireless Mouse (1000 units) │
│ • SKU-002: USB Cable (500 units)       │
│ Total: 1,500 units                     │
├─────────────────────────────────────────┤
│ Timeline:                              │
│ ✓ Planned (Dec 1)                      │
│ ✓ In Transit (Dec 8)                   │
│ → Arrived (Dec 10)                     │
│ ○ Receiving (TBD)                       │
│ ○ QC (TBD)                             │
│ ○ Putaway (TBD)                        │
│ ○ Completed (TBD)                      │
├─────────────────────────────────────────┤
│ [View Full Details] [View on Map]     │
└─────────────────────────────────────────┘
```

### 3. Outbound Plan 详情面板

```
┌─────────────────────────────────────────┐
│ 🚚 OUT-2024-001                   [×]   │
├─────────────────────────────────────────┤
│ Plan Number: OUT-2024-001              │
│ Status: Picking                  [60%]  │
├─────────────────────────────────────────┤
│ Warehouse:                             │
│ Los Angeles Distribution Center        │
│ Los Angeles, CA                        │
│ 🏢 [-118.24, 33.74]                    │
├─────────────────────────────────────────┤
│ Sales Orders:                          │
│ • SO-001, SO-002, SO-003               │
│ Total: 3 orders                        │
├─────────────────────────────────────────┤
│ Items:                                 │
│ • SKU-001: Wireless Mouse (50 units)   │
│ • SKU-002: USB Cable (30 units)        │
│ Total: 80 units                        │
├─────────────────────────────────────────┤
│ Progress:                              │
│ Picked: 50/80 (62%)                    │
│ Packed: 30/80 (38%)                    │
│ Shipped: 0/80 (0%)                     │
├─────────────────────────────────────────┤
│ Timeline:                              │
│ ✓ Planned (Dec 5)                      │
│ ✓ Allocated (Dec 6)                    │
│ → Picking (Dec 8)                      │
│ ○ Packing (TBD)                        │
│ ○ Ready (TBD)                          │
│ ○ Shipped (TBD)                        │
├─────────────────────────────────────────┤
│ [View Full Details] [View on Map]      │
└─────────────────────────────────────────┘
```

## 🔄 状态流转可视化

### 1. Inbound 状态流转

```
Planned (灰色虚线)
    ↓
In Transit (橙色实线，流动动画)
    ↓
Arrived (绿色实线)
    ↓
Receiving (蓝色实线)
    ↓
QC (蓝色实线)
    ↓
Putaway (蓝色实线)
    ↓
Completed (深绿色实线)
```

### 2. Outbound 状态流转

```
Planned (灰色虚线)
    ↓
Allocated (黄色实线)
    ↓
Picking (蓝色实线，流动动画)
    ↓
Packing (紫色实线，流动动画)
    ↓
Ready (绿色实线)
    ↓
Shipped (深绿色实线)
```

## 🎯 实现方案

### 1. 数据准备

#### 1.1 Inbound Plan 数据扩展
```typescript
interface InboundPlan {
  // ... 现有字段
  supplierLocation?: {
    city: string
    state?: string
    country: string
    coordinates: [number, number]
  }
  warehouseCoordinates?: [number, number]
  route?: {
    from: [number, number]
    to: [number, number]
    waypoints?: [number, number][]
  }
}
```

#### 1.2 Outbound Plan 数据扩展
```typescript
interface OutboundPlan {
  // ... 现有字段
  warehouseCoordinates?: [number, number]
  customerLocations?: Array<{
    city: string
    state?: string
    country: string
    coordinates: [number, number]
    salesOrderIds: string[]
  }>
  routes?: Array<{
    from: [number, number]
    to: [number, number]
    waypoints?: [number, number][]
  }>
}
```

### 2. 地图组件扩展

#### 2.1 ShipmentMap 组件扩展
- **添加 Inbound 路线渲染**：
  - 根据 Inbound Plans 数据渲染路线
  - 根据状态设置路线颜色和样式
  - 添加供应商和仓库标记

- **添加 Outbound 路线渲染**：
  - 根据 Outbound Plans 数据渲染路线
  - 根据状态设置路线颜色和样式
  - 添加仓库和客户标记

- **添加仓库标记渲染**：
  - 渲染所有仓库位置
  - 显示仓库活动状态
  - 支持点击交互

#### 2.2 详情面板组件
- **WarehousePanel**：仓库详情面板
- **InboundPlanPanel**：Inbound Plan 详情面板（已存在，需要扩展）
- **OutboundPlanPanel**：Outbound Plan 详情面板（已存在，需要扩展）

### 3. 状态管理

#### 3.1 地图状态
```typescript
interface MapState {
  // Inbound 相关
  showInboundLayer: boolean
  inboundStatusFilter: InboundStatus | 'all'
  selectedInboundId: string | null
  
  // Outbound 相关
  showOutboundLayer: boolean
  outboundStatusFilter: OutboundStatus | 'all'
  selectedOutboundId: string | null
  
  // Warehouse 相关
  showWarehouseLayer: boolean
  selectedWarehouseId: string | null
  
  // 通用
  zoomLevel: number
  center: [number, number]
}
```

### 4. 性能优化

#### 4.1 路线聚合
- **缩放级别控制**：根据缩放级别决定是否聚合显示
- **数量阈值**：超过一定数量时自动聚合
- **区域聚合**：按地理区域聚合显示

#### 4.2 渲染优化
- **虚拟化渲染**：只渲染可见区域的路线
- **LOD（细节层次）**：根据缩放级别调整渲染细节
- **防抖处理**：地图操作时防抖处理

## 📋 实施计划

### Phase 1: 基础显示（1-2 周）
1. ✅ 仓库标记显示
2. ✅ Inbound 路线基础显示
3. ✅ Outbound 路线基础显示
4. ✅ 基础交互（点击显示详情）

### Phase 2: 状态可视化（1 周）
1. ⏳ 状态颜色和样式
2. ⏳ 状态动画效果
3. ⏳ 进度显示

### Phase 3: 高级功能（1-2 周）
1. ⏳ 路线聚合显示
2. ⏳ 筛选和过滤功能
3. ⏳ 图层控制
4. ⏳ 性能优化

### Phase 4: 集成和优化（1 周）
1. ⏳ 与现有模块集成
2. ⏳ 用户体验优化
3. ⏳ 测试和修复

## 🎨 视觉设计规范

### 颜色方案
- **Inbound 路线**：
  - Planned: #9ca3af (灰色)
  - In Transit: #f97316 (橙色)
  - Arrived: #10b981 (绿色)
  - Receiving: #3b82f6 (蓝色)
  - Exception: #ef4444 (红色)

- **Outbound 路线**：
  - Planned: #9ca3af (灰色)
  - Allocated: #eab308 (黄色)
  - Picking: #3b82f6 (蓝色)
  - Packing: #a855f7 (紫色)
  - Ready: #10b981 (绿色)
  - Shipped: #059669 (深绿色)
  - Exception: #ef4444 (红色)

- **仓库标记**：
  - 正常: #3b82f6 (蓝色)
  - 异常: #ef4444 (红色)
  - 高库存: #10b981 (绿色)

### 图标规范
- **仓库**：🏢 Warehouse 图标
- **供应商**：🏭 Factory 图标
- **客户**：🏠 Home 图标
- **运输中**：🚚 Truck 图标

## ✅ 验收标准

### 功能验收
- ✅ 仓库标记正确显示
- ✅ Inbound 路线正确显示
- ✅ Outbound 路线正确显示
- ✅ 状态颜色正确
- ✅ 点击交互正常
- ✅ 详情面板正确显示

### 性能验收
- ✅ 100+ 路线流畅显示
- ✅ 地图缩放流畅
- ✅ 筛选响应时间 < 200ms

### 用户体验验收
- ✅ 信息清晰易懂
- ✅ 交互流畅自然
- ✅ 视觉美观统一

---

**设计日期**: 2024-12-08  
**设计者**: Supply Chain Tech Team  
**版本**: v1.0


