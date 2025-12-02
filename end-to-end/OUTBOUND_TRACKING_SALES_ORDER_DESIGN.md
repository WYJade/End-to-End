# Outbound Tracking for Sales Order 设计文档

## 📋 概述

设计 Outbound Tracking 模块中的 **LTL/FTL** 和 **Last Mile** 子模块，主要目标是帮助用户跟踪 **Sales Order 的出库订单**。

## 🎯 业务目标

### 核心价值
- **端到端跟踪**: 从 Sales Order 出库 → LTL/FTL 运输 → Last Mile 配送的完整链路跟踪
- **实时可视化**: 在地图上实时查看订单出库后的运输状态和位置
- **异常预警**: 及时发现运输延误、异常情况
- **状态同步**: Sales Order 状态与 Outbound Tracking 状态实时同步

## 🔄 业务流程

### 1. Sales Order 出库流程

```
Sales Order (Shipped)
    ↓
创建 LTL/FTL Shipment
    ↓
仓库装货 → 发车
    ↓
LTL/FTL In Transit
    ↓
到达配送中心 (At Hub)
    ↓
创建 Last Mile Delivery
    ↓
Out for Delivery
    ↓
Delivered
    ↓
更新 Sales Order 状态为 Delivered
```

### 2. 状态流转

| Sales Order 状态 | LTL/FTL 状态 | Last Mile 状态 | 说明 |
|-----------------|-------------|---------------|------|
| Processing | - | - | 订单处理中，尚未出库 |
| Shipped | Pending / In Transit | - | 已出库，创建 LTL/FTL |
| Shipped | At Hub | Pending / In Transit | LTL/FTL 到达配送中心，创建 Last Mile |
| Shipped | Delivered | Out for Delivery | Last Mile 配送中 |
| Delivered | Delivered | Delivered | 全部完成 |

## 📊 数据模型设计

### 1. Sales Order 扩展

```typescript
export interface SalesOrder {
  // ... 现有字段
  
  // Outbound Tracking 关联
  outboundLTLFTLId?: string        // 关联的 LTL/FTL Shipment ID
  outboundLTLFTLIds?: string[]      // 关联的多个 LTL/FTL Shipment IDs
  outboundLastMileId?: string       // 关联的 Last Mile Delivery ID
  outboundLastMileIds?: string[]    // 关联的多个 Last Mile Delivery IDs
  
  // 出库信息
  outboundWarehouse?: {
    id: string
    name: string
    location: string
    coordinates: [number, number]
  }
  
  // 出库时间
  outboundDate?: string             // 出库日期
  outboundTime?: string             // 出库时间
}
```

### 2. LTL/FTL Shipment 扩展

```typescript
export interface LTLFTLShipment {
  // ... 现有字段
  
  // Sales Order 关联
  salesOrderIds: string[]           // 关联的 Sales Order IDs
  salesOrderCount: number           // 关联的订单数量
  totalPackages?: number            // 总包裹数
  totalWeight?: number              // 总重量
  
  // 出库信息
  outboundDate?: string             // 出库日期
  outboundWarehouse: {
    id: string
    name: string
    city: string
    state: string
    coordinates: [number, number]
  }
  
  // 关联的 Last Mile Deliveries
  lastMileDeliveryIds?: string[]    // 关联的 Last Mile Delivery IDs
}
```

### 3. Last Mile Delivery 扩展

```typescript
export interface LastMileDelivery {
  // ... 现有字段
  
  // Sales Order 关联
  salesOrderIds: string[]           // 关联的 Sales Order IDs
  salesOrderCount: number           // 关联的订单数量
  
  // LTL/FTL 关联
  ltlftlShipmentId?: string         // 关联的 LTL/FTL Shipment ID
  
  // 配送信息
  packages?: number                 // 包裹数量
  weight?: number                   // 重量
}
```

## 🎨 UI/UX 设计

### 1. Sales Order 详情页 - Outbound Tracking 标签页

#### 布局设计
```
┌─────────────────────────────────────────────────┐
│ Sales Order Details                             │
├─────────────────────────────────────────────────┤
│ [Order Info] [Shipping Request] [Shipment] [Outbound Tracking] │
├─────────────────────────────────────────────────┤
│                                                 │
│  Outbound Tracking Status                       │
│  ┌─────────────────────────────────────────┐   │
│  │ Status: In Transit                      │   │
│  │ Progress: ████████░░ 80%               │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  LTL/FTL Shipment                                │
│  ┌─────────────────────────────────────────┐   │
│  │ Shipment: LTL-2024-001                 │   │
│  │ Status: At Hub                          │   │
│  │ Origin: Los Angeles Warehouse           │   │
│  │ Destination: Phoenix Distribution Hub  │   │
│  │ Current: Phoenix, AZ                    │   │
│  │ [View on Map] [View Details]           │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  Last Mile Delivery                              │
│  ┌─────────────────────────────────────────┐   │
│  │ Delivery: LM-2024-001                  │   │
│  │ Status: Out for Delivery               │   │
│  │ Tracking: 1Z999AA10123456784          │   │
│  │ Origin Hub: Phoenix Distribution Hub  │   │
│  │ Destination: John Smith, Tucson, AZ   │   │
│  │ Current: Tucson, AZ                    │   │
│  │ [View on Map] [Track Package]         │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  Timeline                                        │
│  ┌─────────────────────────────────────────┐   │
│  │ ✓ Outbound from Warehouse (Dec 8, 10:00)│   │
│  │ ✓ In Transit (Dec 8, 14:30)             │   │
│  │ ✓ Arrived at Hub (Dec 9, 08:00)         │   │
│  │ → Out for Delivery (Dec 9, 10:00)       │   │
│  │ ○ Delivered (Expected: Dec 9, 17:00)    │   │
│  └─────────────────────────────────────────┘   │
└─────────────────────────────────────────────────┘
```

### 2. LTL/FTL Summary Panel - Sales Order 关联

#### 功能增强
- **显示关联的 Sales Orders**: 每个 LTL/FTL shipment 卡片显示关联的订单数量和订单号
- **筛选功能**: 可以按 Sales Order Number 筛选
- **快速跳转**: 点击订单号跳转到 Sales Order 详情页

#### 卡片设计
```
┌─────────────────────────────────────────┐
│ LTL-2024-001                    [LTL] │
│ Status: In Transit              [75%]  │
│                                         │
│ LA Warehouse → Phoenix Hub             │
│                                         │
│ 📦 5 Sales Orders                      │
│ SO-001, SO-002, SO-003, ...           │
│ [View All Orders]                      │
└─────────────────────────────────────────┘
```

### 3. Last Mile Summary Panel - Sales Order 关联

#### 功能增强
- **显示关联的 Sales Orders**: 每个 Last Mile delivery 显示关联的订单
- **订单详情**: 显示订单号、客户名称、产品信息
- **批量操作**: 可以批量查看多个订单的状态

#### 卡片设计
```
┌─────────────────────────────────────────┐
│ LM-2024-001                            │
│ Status: Out for Delivery        [95%]  │
│                                         │
│ Phoenix Hub → Tucson, AZ                │
│ Tracking: 1Z999AA10123456784           │
│                                         │
│ 📦 2 Sales Orders                       │
│ • SO-001 - John Smith                   │
│ • SO-002 - John Smith                   │
│ [View Orders]                           │
└─────────────────────────────────────────┘
```

## 🗺️ GIS 地图集成

### 1. 从 Sales Order 查看 Outbound Tracking

#### 交互流程
1. 用户在 Sales Order 详情页点击 "View Outbound Tracking on Map"
2. 地图自动切换到 Outbound Tracking 视图
3. 显示关联的 LTL/FTL 路线和 Last Mile 路线
4. 高亮显示当前订单的运输路径

#### 路线显示
- **LTL/FTL 路线**: 蓝色实线（仓库 → 配送中心）
- **Last Mile 路线**: 绿色虚线（配送中心 → 客户地址）
- **完整路径**: 显示从仓库到客户的完整路径

### 2. 从 LTL/FTL 查看关联的 Sales Orders

#### 交互流程
1. 用户点击 LTL/FTL shipment 卡片
2. 地图显示该 shipment 的路线
3. 显示关联的 Sales Orders 列表
4. 点击订单号，跳转到 Sales Order 详情页

### 3. 从 Last Mile 查看关联的 Sales Orders

#### 交互流程
1. 用户点击 Last Mile delivery 卡片
2. 地图显示该 delivery 的路线
3. 显示关联的 Sales Orders 列表
4. 可以查看每个订单的详细信息

## 📱 功能特性

### 1. 实时状态同步

#### Sales Order → Outbound Tracking
- Sales Order 状态更新时，自动更新关联的 LTL/FTL 和 Last Mile 状态
- 显示状态变更时间戳

#### Outbound Tracking → Sales Order
- LTL/FTL 到达配送中心时，自动创建 Last Mile delivery
- Last Mile 配送完成时，自动更新 Sales Order 状态为 Delivered

### 2. 异常处理

#### 延误预警
- LTL/FTL 延误：显示延误时间和原因
- Last Mile 延误：显示预计延迟送达时间
- 自动发送通知给相关用户

#### 异常状态
- 货物丢失
- 地址错误
- 客户拒收
- 配送失败

### 3. 批量跟踪

#### 功能
- 可以同时跟踪多个 Sales Orders 的出库状态
- 在地图上显示所有订单的运输路径
- 支持按状态、日期、地区筛选

### 4. 历史记录

#### 功能
- 查看历史出库记录
- 查看历史运输路径
- 分析运输时效和成本

## 🔍 搜索和筛选

### 1. 按 Sales Order 搜索

#### 功能
- 在 LTL/FTL Summary Panel 中搜索 Sales Order Number
- 在 Last Mile Summary Panel 中搜索 Sales Order Number
- 显示匹配的 shipment/delivery

### 2. 筛选功能

#### LTL/FTL 筛选
- 按 Sales Order 状态筛选
- 按出库日期筛选
- 按仓库筛选
- 按配送中心筛选

#### Last Mile 筛选
- 按 Sales Order 状态筛选
- 按客户地址筛选
- 按承运商筛选
- 按配送状态筛选

## 📊 统计和报表

### 1. Dashboard 统计

#### 指标
- 今日出库订单数
- 在途订单数
- 待配送订单数
- 已送达订单数
- 平均配送时效

### 2. 报表功能

#### 报表类型
- 出库订单报表
- 运输时效报表
- 承运商表现报表
- 异常情况报表

## 🎯 用户场景

### 场景 1: 查看订单出库状态

**用户**: 客服人员  
**需求**: 客户询问订单出库后的运输状态

**流程**:
1. 搜索 Sales Order Number
2. 打开 Sales Order 详情页
3. 切换到 "Outbound Tracking" 标签页
4. 查看 LTL/FTL 和 Last Mile 状态
5. 在地图上查看实时位置
6. 告知客户当前状态和预计送达时间

### 场景 2: 跟踪批量出库订单

**用户**: 仓库管理员  
**需求**: 跟踪一批订单的出库运输情况

**流程**:
1. 进入 Outbound Tracking → LTL/FTL
2. 查看所有 LTL/FTL shipments
3. 查看每个 shipment 关联的订单
4. 在地图上查看所有运输路径
5. 识别异常情况（延误、异常状态）

### 场景 3: 处理配送异常

**用户**: 物流协调员  
**需求**: 处理 Last Mile 配送异常

**流程**:
1. 在 Last Mile Summary Panel 中查看异常状态
2. 查看关联的 Sales Orders
3. 联系承运商或客户
4. 更新状态和处理结果
5. 通知相关订单的客户

## 📝 实现优先级

### Phase 1: 核心功能（高优先级）
1. ✅ Sales Order 与 LTL/FTL/Last Mile 数据关联
2. ✅ Sales Order 详情页添加 Outbound Tracking 标签页
3. ✅ LTL/FTL Summary Panel 显示关联的 Sales Orders
4. ✅ Last Mile Summary Panel 显示关联的 Sales Orders
5. ✅ GIS 地图显示关联的运输路径

### Phase 2: 增强功能（中优先级）
1. ⏳ 实时状态同步
2. ⏳ 异常预警和通知
3. ⏳ 批量跟踪功能
4. ⏳ 搜索和筛选增强

### Phase 3: 高级功能（低优先级）
1. ⏳ 历史记录和分析
2. ⏳ 统计报表
3. ⏳ 导出功能
4. ⏳ API 集成

## 🔗 相关文档

- [Outbound Tracking GIS 设计](./OUTBOUND_TRACKING_GIS_DESIGN.md)
- [Sales Order 模块设计](./PO_SALES_ORDER_MAP_INTEGRATION.md)
- [PO 模块 BA 设计](./PO_MODULE_BA_DESIGN.md)

---

**最后更新**: 2024-12-08  
**设计者**: Supply Chain Tech Team

