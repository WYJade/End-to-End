# Warehouse Inbound / Outbound 模块设计

## 📋 业务背景

Warehouse Inbound/Outbound 模块是供应链管理系统的核心组件，负责管理仓库的入库和出库流程，确保库存准确性和订单及时履约。

### 业务价值

1. **库存准确性**：实时跟踪库存变化，确保系统库存与实际库存一致
2. **订单履约**：快速处理出库订单，提高订单履约效率
3. **可视化追踪**：通过 GIS 地图可视化货物流动，提升管理效率
4. **异常预警**：及时发现和处理入库/出库异常，降低损失

## 🎯 模块定位

### 在整体系统中的位置

```
供应链管理系统
├── Purchase Order (采购订单)
│   └── 生成 Inbound 需求
├── Warehouse Management (仓库管理) ⭐ 本模块
│   ├── Inbound (入库)
│   │   ├── 接收 PO 货物
│   │   ├── 质检和上架
│   │   └── 库存更新
│   └── Outbound (出库)
│       ├── 接收 Sales Order
│       ├── 拣货和打包
│       ├── 出库确认
│       └── 关联 LTL/FTL/Last Mile
├── Sales Order (销售订单)
│   └── 触发 Outbound 流程
└── Outbound Tracking (出库跟踪)
    └── 关联 Outbound 记录
```

### 与其他模块的关系

- **Purchase Order → Inbound**：PO 收货后创建 Inbound 记录
- **Sales Order → Outbound**：SO 发货前创建 Outbound 记录
- **Outbound → LTL/FTL/Last Mile**：Outbound 完成后关联运输跟踪
- **Inventory**：Inbound/Outbound 直接影响库存变化

## 🏗️ 功能架构设计

### 1. Inbound（入库）模块

#### 1.1 核心功能

**1.1.1 入库计划（Inbound Planning）**
- 接收 PO 发货通知（ASN - Advanced Shipping Notice）
- 创建入库计划（Inbound Plan）
- 分配仓库和库位
- 预计到达时间（ETA）管理

**1.1.2 货物接收（Receiving）**
- 扫描 ASN/PO 号接收货物
- 核对货物数量和质量
- 记录实际收货数量
- 处理差异（短缺/多收）

**1.1.3 质检和上架（QC & Putaway）**
- 质量检查（QC）流程
- 不合格品处理
- 库位分配和上架
- 库存更新

**1.1.4 入库完成（Inbound Completion）**
- 确认入库完成
- 更新库存
- 通知相关系统
- 生成入库报告

#### 1.2 业务流程

```
PO 发货通知 (ASN)
    ↓
创建入库计划
    ↓
货物到达仓库
    ↓
扫描接收货物
    ↓
质检和上架
    ↓
入库完成
    ↓
库存更新
```

#### 1.3 数据模型

```typescript
// 入库计划
interface InboundPlan {
  id: string
  planNumber: string
  poId: string
  poNumber: string
  warehouseId: string
  warehouseName: string
  supplierId: string
  supplierName: string
  status: 'Planned' | 'In Transit' | 'Arrived' | 'Receiving' | 'QC' | 'Putaway' | 'Completed' | 'Exception'
  plannedArrivalDate: string
  actualArrivalDate?: string
  items: InboundPlanItem[]
  totalQuantity: number
  receivedQuantity: number
  qcPassedQuantity: number
  putawayQuantity: number
  createdAt: string
  updatedAt: string
}

// 入库计划明细
interface InboundPlanItem {
  id: string
  sku: string
  productName: string
  plannedQuantity: number
  receivedQuantity: number
  qcPassedQuantity: number
  putawayQuantity: number
  unitPrice: number
  location?: string // 库位
  status: 'Pending' | 'Received' | 'QC_Passed' | 'QC_Failed' | 'Putaway' | 'Completed'
}

// 入库记录
interface InboundRecord {
  id: string
  inboundNumber: string
  inboundPlanId: string
  warehouseId: string
  warehouseName: string
  poId: string
  poNumber: string
  status: 'Receiving' | 'QC' | 'Putaway' | 'Completed' | 'Exception'
  receivedDate: string
  qcDate?: string
  putawayDate?: string
  completedDate?: string
  items: InboundRecordItem[]
  operator: string
  notes?: string
}

// 入库记录明细
interface InboundRecordItem {
  id: string
  sku: string
  productName: string
  receivedQuantity: number
  qcPassedQuantity: number
  qcFailedQuantity: number
  putawayQuantity: number
  location: string
  batchNumber?: string
  expiryDate?: string
}
```

### 2. Outbound（出库）模块

#### 2.1 核心功能

**2.1.1 出库计划（Outbound Planning）**
- 接收 Sales Order 发货需求
- 创建出库计划（Outbound Plan）
- 库存分配（Allocation）
- 拣货任务生成

**2.1.2 拣货和打包（Picking & Packing）**
- 生成拣货单（Pick List）
- 拣货任务分配
- 扫描拣货确认
- 打包和称重
- 生成运单号

**2.1.3 出库确认（Outbound Confirmation）**
- 扫描出库确认
- 更新库存
- 关联运输跟踪（LTL/FTL/Last Mile）
- 生成出库报告

**2.1.4 异常处理（Exception Handling）**
- 库存不足处理
- 拣货差异处理
- 打包错误处理
- 出库延迟处理

#### 2.2 业务流程

```
Sales Order 发货需求
    ↓
创建出库计划
    ↓
库存分配
    ↓
生成拣货单
    ↓
拣货和打包
    ↓
出库确认
    ↓
关联运输跟踪
    ↓
库存更新
```

#### 2.3 数据模型

```typescript
// 出库计划
interface OutboundPlan {
  id: string
  planNumber: string
  warehouseId: string
  warehouseName: string
  status: 'Planned' | 'Allocated' | 'Picking' | 'Packing' | 'Ready' | 'Shipped' | 'Exception'
  plannedShipDate: string
  actualShipDate?: string
  salesOrderIds: string[]
  salesOrderCount: number
  items: OutboundPlanItem[]
  totalQuantity: number
  pickedQuantity: number
  packedQuantity: number
  shippedQuantity: number
  createdAt: string
  updatedAt: string
}

// 出库计划明细
interface OutboundPlanItem {
  id: string
  sku: string
  productName: string
  plannedQuantity: number
  allocatedQuantity: number
  pickedQuantity: number
  packedQuantity: number
  shippedQuantity: number
  location: string // 库位
  status: 'Pending' | 'Allocated' | 'Picking' | 'Picked' | 'Packing' | 'Packed' | 'Shipped'
}

// 出库记录
interface OutboundRecord {
  id: string
  outboundNumber: string
  outboundPlanId: string
  warehouseId: string
  warehouseName: string
  salesOrderIds: string[]
  status: 'Picking' | 'Packing' | 'Ready' | 'Shipped' | 'Exception'
  shipDate: string
  items: OutboundRecordItem[]
  packages: Package[]
  carrier?: string
  trackingNumber?: string
  ltlftlShipmentId?: string
  lastMileDeliveryId?: string
  operator: string
  notes?: string
}

// 出库记录明细
interface OutboundRecordItem {
  id: string
  sku: string
  productName: string
  pickedQuantity: number
  packedQuantity: number
  shippedQuantity: number
  location: string
  batchNumber?: string
}

// 包裹信息
interface Package {
  id: string
  packageNumber: string
  weight: number
  dimensions: {
    length: number
    width: number
    height: number
  }
  items: PackageItem[]
  trackingNumber?: string
}

// 包裹明细
interface PackageItem {
  sku: string
  quantity: number
}
```

## 🗺️ GIS 集成设计

### 1. Inbound GIS 展示

#### 1.1 入库路线可视化

**PO → Warehouse 路线**
- 起点：供应商位置（PO 的 supplierLocation）
- 终点：目标仓库（warehouseCoordinates）
- 路线样式：橙色实线
- 标记：
  - 🏭 供应商位置
  - 🏢 仓库位置
  - 🚚 运输中位置（如果有实时跟踪）

**状态展示**
- Planned：灰色虚线（计划路线）
- In Transit：橙色实线（运输中）
- Arrived：绿色实线（已到达）
- Exception：红色实线（异常）

#### 1.2 入库计划聚合

**区域聚合**
- 按供应商区域聚合显示
- 显示该区域的入库计划数量
- 点击展开查看详情

**仓库聚合**
- 按目标仓库聚合显示
- 显示该仓库的待入库数量
- 显示预计到达时间

### 2. Outbound GIS 展示

#### 2.1 出库路线可视化

**Warehouse → Customer 路线**
- 起点：仓库位置（warehouseCoordinates）
- 终点：客户地址（customer.coordinates）
- 路线样式：绿色虚线（Last Mile）
- 标记：
  - 🏢 仓库位置
  - 🏠 客户位置
  - 🚚 配送中位置（如果有实时跟踪）

**与现有模块集成**
- Outbound → LTL/FTL：蓝色实线（批量运输）
- Outbound → Last Mile：绿色虚线（最后一公里）
- 已在 Outbound Tracking 模块中实现

#### 2.2 出库计划聚合

**仓库聚合**
- 按出库仓库聚合显示
- 显示该仓库的待出库数量
- 显示预计发货时间

**客户区域聚合**
- 按客户区域聚合显示
- 显示该区域的出库订单数量
- 支持批量配送优化

## 🎨 UI/UX 设计

### 1. Inbound 页面设计

#### 1.1 入库计划列表页

```
┌─────────────────────────────────────────────────┐
│  Inbound Management                    [+ New]  │
├─────────────────────────────────────────────────┤
│  [搜索] [状态▼] [仓库▼] [日期范围] [筛选]      │
├─────────────────────────────────────────────────┤
│  ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │ Planned  │ │ In Transit│ │ Arrived  │      │
│  │    12    │ │    8      │ │    5     │      │
│  └──────────┘ └──────────┘ └──────────┘      │
├─────────────────────────────────────────────────┤
│  Plan#    PO#      Warehouse    Status    ETA  │
│  ────────────────────────────────────────────  │
│  IN-001   PO-001   LA Warehouse Planned  12/10│
│  IN-002   PO-002   NY Warehouse Transit  12/11│
│  IN-003   PO-003   LA Warehouse Arrived  12/09│
└─────────────────────────────────────────────────┘
```

#### 1.2 入库详情页

```
┌─────────────────────────────────────────────────┐
│  Inbound Plan: IN-001                    [×]    │
├─────────────────────────────────────────────────┤
│  [Summary] [Items] [Timeline] [GIS]            │
├─────────────────────────────────────────────────┤
│  Plan Number: IN-001                            │
│  PO Number: PO-001                              │
│  Warehouse: LA Warehouse                        │
│  Supplier: ABC Supplier                         │
│  Status: In Transit                             │
│  Planned Arrival: 2024-12-10                   │
│  ────────────────────────────────────────────  │
│  Items:                                          │
│  SKU-001  Product A  100/100  Received          │
│  SKU-002  Product B  50/50   QC                │
│  ────────────────────────────────────────────  │
│  [GIS Map showing PO → Warehouse route]         │
└─────────────────────────────────────────────────┘
```

### 2. Outbound 页面设计

#### 2.1 出库计划列表页

```
┌─────────────────────────────────────────────────┐
│  Outbound Management                   [+ New]  │
├─────────────────────────────────────────────────┤
│  [搜索] [状态▼] [仓库▼] [日期范围] [筛选]      │
├─────────────────────────────────────────────────┤
│  ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │ Planned  │ │ Picking   │ │ Ready    │      │
│  │    25    │ │    15     │ │    8     │      │
│  └──────────┘ └──────────┘ └──────────┘      │
├─────────────────────────────────────────────────┤
│  Plan#    SO#      Warehouse    Status    Ship │
│  ────────────────────────────────────────────  │
│  OUT-001  SO-001   LA Warehouse Picking  12/10│
│  OUT-002  SO-002   NY Warehouse Packing  12/11│
│  OUT-003  SO-003   LA Warehouse Ready    12/09│
└─────────────────────────────────────────────────┘
```

#### 2.2 出库详情页

```
┌─────────────────────────────────────────────────┐
│  Outbound Plan: OUT-001                  [×]    │
├─────────────────────────────────────────────────┤
│  [Summary] [Items] [Packages] [Timeline] [GIS] │
├─────────────────────────────────────────────────┤
│  Plan Number: OUT-001                           │
│  Sales Orders: SO-001, SO-002                  │
│  Warehouse: LA Warehouse                        │
│  Status: Picking                                │
│  Planned Ship: 2024-12-10                      │
│  ────────────────────────────────────────────  │
│  Items:                                          │
│  SKU-001  Product A  50/50   Picked            │
│  SKU-002  Product B  30/30   Picking           │
│  ────────────────────────────────────────────  │
│  Packages:                                       │
│  PKG-001  5.2kg  [Tracking: 1Z999...]         │
│  ────────────────────────────────────────────  │
│  [GIS Map showing Warehouse → Customer routes]  │
└─────────────────────────────────────────────────┘
```

### 3. Dashboard 集成

#### 3.1 Warehouse Dashboard

```
┌─────────────────────────────────────────────────┐
│  Warehouse Dashboard                            │
├─────────────────────────────────────────────────┤
│  ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │ Inbound  │ │ Outbound │ │ Inventory│      │
│  │   12     │ │    25    │ │   1,234  │      │
│  └──────────┘ └──────────┘ └──────────┘      │
├─────────────────────────────────────────────────┤
│  [GIS Map showing all warehouse activities]    │
│  - Inbound routes (orange)                      │
│  - Outbound routes (green)                      │
│  - Warehouse locations                          │
└─────────────────────────────────────────────────┘
```

## 🔄 业务流程设计

### 1. Inbound 完整流程

```
1. PO 创建 → 生成 ASN
2. ASN 到达 → 创建 Inbound Plan
3. 货物运输 → 更新状态为 "In Transit"
4. 货物到达 → 更新状态为 "Arrived"
5. 扫描接收 → 创建 Inbound Record
6. 质检流程 → 更新 QC 状态
7. 上架流程 → 分配库位，更新库存
8. 完成入库 → 更新状态为 "Completed"
```

### 2. Outbound 完整流程

```
1. Sales Order 创建 → 检查库存
2. 库存充足 → 创建 Outbound Plan
3. 库存分配 → 更新状态为 "Allocated"
4. 生成拣货单 → 更新状态为 "Picking"
5. 拣货完成 → 更新状态为 "Picked"
6. 打包流程 → 创建 Package，更新状态为 "Packing"
7. 打包完成 → 更新状态为 "Ready"
8. 出库确认 → 更新状态为 "Shipped"
9. 关联运输 → 创建 LTL/FTL 或 Last Mile 记录
10. 库存更新 → 减少库存数量
```

## 📊 关键指标（KPIs）

### Inbound KPIs

- **入库及时率**：按时到达的入库计划比例
- **收货准确率**：实际收货数量与计划数量的一致性
- **质检通过率**：QC 通过的货物比例
- **上架效率**：平均上架时间
- **异常率**：入库异常的比例

### Outbound KPIs

- **出库及时率**：按时发货的出库计划比例
- **拣货准确率**：拣货数量与计划数量的一致性
- **打包效率**：平均打包时间
- **发货及时率**：按时发货的比例
- **异常率**：出库异常的比例

## 🔗 系统集成点

### 1. 与 Purchase Order 集成

- **数据同步**：PO 状态变化自动更新 Inbound Plan
- **ASN 接收**：接收 PO 的 ASN 数据
- **状态回写**：Inbound 完成状态回写到 PO

### 2. 与 Sales Order 集成

- **订单触发**：SO 发货需求触发 Outbound Plan
- **状态同步**：Outbound 状态同步到 SO
- **发货通知**：Outbound 完成通知 SO 系统

### 3. 与 Outbound Tracking 集成

- **运输关联**：Outbound 完成后创建运输跟踪记录
- **状态同步**：运输状态同步到 Outbound
- **GIS 展示**：在地图上展示完整流程

### 4. 与 Inventory 集成

- **库存更新**：Inbound/Outbound 自动更新库存
- **库存检查**：Outbound 前检查库存可用性
- **库位管理**：管理库位分配和可用性

## 🎯 实现优先级

### Phase 1: 核心功能（必须）

1. ✅ Inbound Plan 创建和管理
2. ✅ Outbound Plan 创建和管理
3. ✅ 基础状态流转
4. ✅ 列表和详情页面
5. ✅ 基础 GIS 展示

### Phase 2: 完整流程（重要）

1. ⏳ 收货和质检流程
2. ⏳ 拣货和打包流程
3. ⏳ 库存更新集成
4. ⏳ 异常处理
5. ⏳ 报表和统计

### Phase 3: 高级功能（可选）

1. ⏳ 自动化工作流
2. ⏳ 批量操作
3. ⏳ 移动端支持
4. ⏳ 预测和优化
5. ⏳ AI 辅助决策

## 💡 设计原则

1. **数据一致性**：确保 Inbound/Outbound 与库存数据一致
2. **流程可追溯**：每个操作都有记录和审计日志
3. **异常可处理**：完善的异常处理机制
4. **性能可扩展**：支持大量订单的高效处理
5. **用户体验**：简洁直观的操作界面

## 📝 技术考虑

### 1. 数据一致性

- 使用事务确保库存更新的原子性
- 使用乐观锁防止并发冲突
- 定期对账确保数据准确性

### 2. 性能优化

- 分页加载大量数据
- 缓存常用数据
- 异步处理耗时操作

### 3. 可扩展性

- 模块化设计，易于扩展
- 支持多仓库管理
- 支持多种业务规则配置

## ✅ 总结

Warehouse Inbound/Outbound 模块是连接采购、销售和运输的关键环节，通过完善的流程设计、GIS 可视化和系统集成，能够有效提升仓库管理效率和订单履约能力。

---

**设计日期**: 2024-12-08  
**设计者**: Supply Chain Tech Team

