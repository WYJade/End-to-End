# 📦 Purchase Order 模块产品设计方案

## 📋 文档信息

- **设计时间**: 2024-12
- **产品专家**: AI Assistant
- **版本**: v1.0
- **目标**: 设计完整的 PO 模块及与 GIS 地图的交互方案

---

## 🎯 一、产品定位与核心价值

### 1.1 产品定位

**Purchase Order（采购订单）模块**是供应链可视化 Portal 的核心入口，它连接了：
- **上游**: Marketplace 销量预测 → 补货需求
- **下游**: PO → Shipment → Customs → Warehouse → Marketplace 库存回流

### 1.2 核心价值主张

1. **端到端可视化**: 从 PO 创建到最终入库的完整链路追踪
2. **实时状态同步**: PO 状态与 Shipment、Warehouse 状态实时联动
3. **地理空间可视化**: 在 GIS 地图上直观展示 PO 的物流路径
4. **异常预警**: 基于 PO ETA 和实际进度，提前预警延误风险

---

## 🏗️ 二、PO 模块功能架构

### 2.1 核心功能模块

```
PO 模块
├── PO 列表页 (POList)
│   ├── 状态筛选 (Draft/Confirmed/Ready/Shipped/Delivered)
│   ├── 搜索与过滤
│   ├── 批量操作
│   └── 快速预览卡片
│
├── PO 详情页 (PODetail)
│   ├── 基本信息卡片
│   ├── Items 明细表
│   ├── 状态时间线 (Timeline)
│   ├── 关联 Shipment 列表
│   ├── 成本明细 (Cost Breakdown)
│   └── 异常记录 (Exceptions)
│
├── PO GIS 地图视图
│   ├── PO 在地图上的位置标记
│   ├── 关联 Shipment 路径可视化
│   ├── 供应商位置标记
│   ├── 目的地仓库标记
│   └── 实时位置追踪
│
└── PO 搜索集成
    ├── 统一搜索框支持
    ├── 智能搜索建议
    └── 快速跳转 GIS 地图
```

### 2.2 PO 状态机设计

```mermaid
stateDiagram-v2
    [*] --> Draft: 创建PO
    Draft --> Confirmed: 供应商确认
    Confirmed --> Ready: 货物备妥
    Ready --> Shipped: 已发货
    Shipped --> In_Transit: 运输中
    In_Transit --> Arrived: 到达目的港
    Arrived --> Customs_Clearance: 清关中
    Customs_Clearance --> Customs_Released: 清关完成
    Customs_Released --> Delivered: 已送达仓库
    Delivered --> Putaway_Completed: 上架完成
    Putaway_Completed --> [*]
    
    Confirmed --> Cancelled: 取消订单
    Ready --> Cancelled: 取消订单
    Cancelled --> [*]
    
    In_Transit --> Exception: 异常发生
    Customs_Clearance --> Exception: 清关异常
    Exception --> In_Transit: 异常解决
    Exception --> Customs_Clearance: 异常解决
```

---

## 🗺️ 三、PO 与 GIS 地图交互设计

### 3.1 交互场景矩阵

| 场景 | 触发方式 | GIS 地图行为 | 弹窗内容 |
|------|---------|-------------|---------|
| **PO 列表点击** | 点击 PO 卡片 | 切换到 Map 视图，定位到供应商位置 | 显示 PO 基本信息卡片 |
| **PO 详情页查看** | 点击"在地图上查看"按钮 | 切换到 Map 视图，显示完整路径 | 显示 PO 详情弹窗（含 Timeline） |
| **搜索框选择 PO** | 在统一搜索框中选择 PO | 自动定位并显示弹窗 | PO 详情 + 关联 Shipment |
| **Shipment 关联 PO** | 在 Shipment 详情中点击 PO | 切换到 PO 视图，高亮显示 | PO 详情弹窗 |
| **异常关联 PO** | 点击异常记录中的 PO | 定位到异常发生位置 | PO 详情 + 异常信息 |

### 3.2 GIS 地图上的 PO 可视化

#### 3.2.1 PO 标记点设计

```
PO 在地图上的标记点类型：

1. 供应商位置 (Origin)
   - 图标: 🏭 Factory/Supplier
   - 颜色: 蓝色 (Blue)
   - 状态: 根据 PO 状态变化
   - 显示: PO Number + Status Badge

2. 目的地仓库 (Destination)
   - 图标: 📦 Warehouse
   - 颜色: 绿色 (Green)
   - 显示: 目标仓库名称

3. 运输路径 (Route)
   - 线条: 从供应商到仓库
   - 颜色: 根据运输状态
     - Draft/Confirmed: 灰色虚线
     - Ready/Shipped: 蓝色实线
     - In Transit: 蓝色动画线条
     - Delivered: 绿色实线
   - 显示: Container/Shipment 信息

4. 当前位置 (Current Location)
   - 图标: 📍 动态位置标记
   - 颜色: 橙色 (Orange)
   - 显示: 实时位置（如果已发货）
```

#### 3.2.2 PO 详情弹窗设计

```
┌─────────────────────────────────────────┐
│ 📦 PO-2024-001          [↗️] [×]        │ ← 标题栏
│ Electronics Components                  │
│ [Confirmed] [ETA: Dec 15, 2024]        │ ← 状态与 ETA
├─────────────────────────────────────────┤
│ 📊 Summary                              │
│ • Total Quantity: 5,000 units           │
│ • Total Value: $47,500                 │
│ • Supplier: Shenzhen Mfg Co.           │
│ • Order Date: Nov 1, 2024              │
├─────────────────────────────────────────┤
│ 🗺️ Route                                │
│ Origin: Shenzhen, China                │
│ Destination: Los Angeles, CA           │
│ Current: In Transit (Pacific Ocean)   │
├─────────────────────────────────────────┤
│ 📋 Status Timeline                      │
│ ● Draft (Nov 1)                        │
│ ● Confirmed (Nov 3)                    │
│ ● Ready (Nov 15)                       │
│ ● Shipped (Nov 20)                     │
│ ○ In Transit (Current)                │
│ ○ Arrived                              │
│ ○ Delivered                            │
├─────────────────────────────────────────┤
│ 🚢 Related Shipments (2)               │
│ • SHIP-2024-001 [View]                 │
│ • SHIP-2024-002 [View]                 │
├─────────────────────────────────────────┤
│ ⚠️ Exceptions (1)                       │
│ • Customs Delay [View]                 │
└─────────────────────────────────────────┘
```

### 3.3 交互流程设计

#### 场景 1: 从 PO 列表跳转到 GIS 地图

```
用户操作流程：
┌─────────────────────────────────┐
│ 1. 在 PO List 页面              │
│ 2. 点击某个 PO 卡片             │
│ 3. 点击"在地图上查看"按钮        │
└─────────────────────────────────┘
           ↓
┌─────────────────────────────────┐
│ GIS 地图自动切换：               │
│ • 切换到 Map 视图                │
│ • 定位到供应商位置                │
│ • 显示 PO 详情弹窗               │
│ • 高亮显示运输路径                │
└─────────────────────────────────┘
```

#### 场景 2: 从统一搜索框选择 PO

```
用户操作流程：
┌─────────────────────────────────┐
│ 1. 点击搜索框                    │
│ 2. 切换到 "Purchase Order" Tab  │
│ 3. 搜索或选择 PO                 │
│ 4. 点击 🗺️ 按钮                  │
└─────────────────────────────────┘
           ↓
┌─────────────────────────────────┐
│ GIS 地图自动响应：               │
│ • 搜索框自动关闭                  │
│ • 地图定位到 PO 相关位置          │
│ • 显示 PO 详情弹窗               │
│ • 如果有关联 Shipment，同时显示   │
└─────────────────────────────────┘
```

#### 场景 3: PO 状态变化时的地图更新

```
PO 状态变化 → GIS 地图自动更新：

Draft → Confirmed:
  • 供应商位置标记变为蓝色实心
  • 显示"Confirmed"状态徽章

Ready → Shipped:
  • 运输路径从虚线变为实线
  • 显示 Shipment 信息
  • 添加当前位置标记

In Transit:
  • 路径线条变为动画效果
  • 当前位置标记实时更新
  • 显示预计到达时间

Delivered:
  • 路径变为绿色
  • 目的地仓库标记高亮
  • 显示"Delivered"状态
```

---

## 🎨 四、UI/UX 设计规范

### 4.1 PO 列表页设计

#### 4.1.1 卡片式布局

```
┌─────────────────────────────────────────────┐
│ 📦 PO-2024-001              [Confirmed]     │
│ Shenzhen Mfg Co.                             │
├─────────────────────────────────────────────┤
│ Quantity: 5,000  │  Value: $47,500          │
│ Items: 3 SKUs   │  ETA: Dec 15, 2024       │
├─────────────────────────────────────────────┤
│ Items Preview:                               │
│ • SKU-001: Product A (2,000 units)          │
│ • SKU-002: Product B (2,000 units)          │
│ • SKU-003: Product C (1,000 units)          │
├─────────────────────────────────────────────┤
│ [🗺️ View on Map] [↗️ View Details]          │
└─────────────────────────────────────────────┘
```

#### 4.1.2 快速操作按钮

- **🗺️ View on Map**: 跳转到 GIS 地图，显示 PO 位置
- **↗️ View Details**: 跳转到 PO 详情页
- **📊 View Timeline**: 在弹窗中显示状态时间线
- **⚠️ View Exceptions**: 如果有异常，显示异常信息

### 4.2 PO 详情页设计

#### 4.2.1 页面布局

```
┌─────────────────────────────────────────────┐
│ ← Back to PO List                           │
├─────────────────────────────────────────────┤
│ 📦 PO-2024-001              [Confirmed]     │
│ Shenzhen Mfg Co.                             │
├─────────────────────────────────────────────┤
│ [Summary Cards: Quantity, Value, Date, ETA] │
├─────────────────────────────────────────────┤
│ [🗺️ View on Map] [📊 Timeline] [⚠️ Exceptions]│
├─────────────────────────────────────────────┤
│ Items Table                                  │
│ ┌─────────────────────────────────────────┐ │
│ │ SKU │ Product │ Qty │ Price │ Total    │ │
│ ├─────────────────────────────────────────┤ │
│ │ ... │ ...     │ ... │ ...   │ ...      │ │
│ └─────────────────────────────────────────┘ │
├─────────────────────────────────────────────┤
│ Related Shipments                            │
│ • SHIP-2024-001 [View]                      │
│ • SHIP-2024-002 [View]                      │
└─────────────────────────────────────────────┘
```

### 4.3 GIS 地图上的 PO 弹窗设计

#### 4.3.1 弹窗位置策略

- **默认位置**: 地图左上角（避免遮挡地图内容）
- **自适应**: 如果 PO 位置在左上角，弹窗自动调整到右上角
- **响应式**: 移动端全屏显示，桌面端固定宽度（400px）

#### 4.3.2 弹窗交互

- **关闭**: 点击 × 按钮或点击地图空白区域
- **跳转详情**: 点击 ↗️ 按钮跳转到 PO 详情页
- **查看 Shipment**: 点击关联 Shipment 链接，切换显示 Shipment 详情
- **拖拽**: 支持拖拽移动位置（桌面端）

---

## 🔄 五、数据流与状态同步

### 5.1 PO 数据模型

```typescript
interface PurchaseOrder {
  id: string
  poNumber: string
  supplier: {
    name: string
    location: {
      city: string
      country: string
      coordinates: [number, number]  // GIS 坐标
    }
  }
  status: 'Draft' | 'Confirmed' | 'Ready' | 'Shipped' | 'Delivered' | 'Cancelled'
  items: Array<{
    sku: string
    productName: string
    quantity: number
    unitPrice: number
  }>
  totalQuantity: number
  totalValue: number
  createdAt: Date
  confirmedAt?: Date
  readyAt?: Date
  shippedAt?: Date
  eta: Date  // 预计到达时间
  actualArrivalAt?: Date
  destinationWarehouse: {
    name: string
    location: {
      city: string
      country: string
      coordinates: [number, number]
    }
  }
  shipmentIds: string[]  // 关联的 Shipment IDs
  exceptions: ExceptionRecord[]
  timeline: TimelineEvent[]
}
```

### 5.2 PO 与 Shipment 关联

```
PO ←→ Shipment 关联关系：

1. 一个 PO 可以关联多个 Shipment（分批运输）
2. 一个 Shipment 可以包含多个 PO（合并运输）
3. PO 状态自动同步 Shipment 状态：
   - Shipment Shipped → PO Shipped
   - Shipment Arrived → PO In Transit
   - Shipment Delivered → PO Delivered
```

### 5.3 实时更新机制

```
数据更新流程：

1. Shipment 状态变化
   ↓
2. 触发 PO 状态更新检查
   ↓
3. 更新 PO 状态和时间线
   ↓
4. 通知 GIS 地图更新标记和路径
   ↓
5. 如果 PO 弹窗打开，自动刷新内容
```

---

## 🚀 六、实现优先级

### Phase 1: 核心功能（MVP）
- ✅ PO 列表页（已有）
- ✅ PO 详情页（已有）
- 🔄 PO 在 GIS 地图上的标记显示
- 🔄 PO 详情弹窗
- 🔄 从 PO 列表跳转到地图

### Phase 2: 增强功能
- 🔄 PO 状态时间线可视化
- 🔄 PO 与 Shipment 关联显示
- 🔄 统一搜索框集成
- 🔄 异常关联显示

### Phase 3: 高级功能
- 🔄 实时位置追踪
- 🔄 批量 PO 地图显示
- 🔄 PO 路径动画效果
- 🔄 预测性分析（ETA 预测）

---

## 📊 七、关键指标（KPI）

### 7.1 用户体验指标

- **PO 查看效率**: 从列表到地图查看的平均时间 < 2秒
- **地图定位准确率**: PO 位置标记准确率 > 95%
- **状态同步延迟**: PO 状态与 Shipment 状态同步延迟 < 5秒

### 7.2 功能使用指标

- **GIS 地图使用率**: 至少 60% 的用户会使用地图查看 PO
- **搜索框使用率**: 至少 40% 的用户通过搜索框查找 PO
- **详情页跳转率**: 从地图弹窗跳转到详情页的比例 > 30%

---

## 🎯 八、设计原则

### 8.1 一致性原则

- PO 模块的设计风格与 Shipment 模块保持一致
- GIS 地图交互模式统一（弹窗、标记、路径）
- 状态徽章和颜色规范统一

### 8.2 可发现性原则

- 所有 PO 相关操作都有明确的视觉提示
- "在地图上查看"按钮明显且易用
- 搜索框支持 PO 搜索，智能提示

### 8.3 反馈性原则

- PO 状态变化时，地图标记实时更新
- 加载状态有明确的 Loading 提示
- 错误情况有友好的错误提示

---

## 📝 九、技术实现建议

### 9.1 组件结构

```
src/
├── pages/
│   ├── POList.tsx          # PO 列表页
│   └── PODetail.tsx        # PO 详情页
├── components/
│   ├── POPanel.tsx         # PO 地图弹窗组件
│   ├── POMarker.tsx        # PO 地图标记组件
│   ├── PORoute.tsx         # PO 路径可视化组件
│   └── POTimeline.tsx      # PO 状态时间线组件
└── hooks/
    ├── usePOData.ts        # PO 数据获取 Hook
    └── usePOGIS.ts         # PO GIS 交互 Hook
```

### 9.2 状态管理

```typescript
// PO GIS 状态管理
interface POGISState {
  selectedPO: PO | null
  showPOPanel: boolean
  panelPosition: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  highlightedRoute: string | null
  relatedShipments: Shipment[]
}
```

---

## ✅ 十、验收标准

### 10.1 功能验收

- [ ] PO 列表页可以正常显示和筛选
- [ ] PO 详情页信息完整准确
- [ ] PO 在地图上可以正确标记和显示
- [ ] PO 弹窗可以正常打开和关闭
- [ ] PO 与 Shipment 关联正确显示
- [ ] 搜索框可以搜索和选择 PO
- [ ] PO 状态变化时地图自动更新

### 10.2 性能验收

- [ ] PO 列表加载时间 < 1秒
- [ ] 地图标记渲染时间 < 500ms
- [ ] 弹窗打开动画流畅（60fps）
- [ ] 状态同步延迟 < 5秒

### 10.3 兼容性验收

- [ ] 支持 Chrome、Firefox、Safari、Edge
- [ ] 响应式设计支持移动端
- [ ] 地图在不同分辨率下正常显示

---

## 📚 十一、参考文档

- [统一搜索功能](./UNIFIED_SEARCH_FEATURE.md)
- [PO & Sales Order 地图集成](./PO_SALES_ORDER_MAP_INTEGRATION.md)
- [Shipment 地图集成](./UNIFIED_SEARCH_MAP_INTEGRATION.md)
- [项目范围文档](./scope.md)

---

**文档版本**: v1.0  
**最后更新**: 2024-12  
**维护者**: Product Team

