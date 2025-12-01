# 📦 Purchase Order 模块详细设计文档（扩展版）

## 📋 文档信息

- **设计时间**: 2024-12
- **版本**: v2.0 - 详细扩展版
- **目标**: 深入展开 PO 模块的所有设计细节

---

## 🎨 一、UI/UX 详细设计

### 1.1 PO 列表页详细设计

#### 1.1.1 页面布局结构

```
┌─────────────────────────────────────────────────────────────┐
│ 📦 Purchase Orders                    [+ New PO] [⚙️ Filter] │ ← Header
├─────────────────────────────────────────────────────────────┤
│ [All(25)] [Draft(3)] [Confirmed(8)] [Ready(5)] [Shipped(9)] │ ← Status Tabs
├─────────────────────────────────────────────────────────────┤
│ 🔍 Search PO...                    [📊 View Mode: Cards/List] │ ← Search Bar
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 📦 PO-2024-001              [Confirmed] [ETA: Dec 15] │ │ ← PO Card
│ │ Shenzhen Mfg Co.                                        │ │
│ │ ────────────────────────────────────────────────────── │ │
│ │ Quantity: 5,000 units  │  Value: $47,500              │ │
│ │ Items: 3 SKUs          │  Created: Nov 1, 2024       │ │
│ │ ────────────────────────────────────────────────────── │ │
│ │ Items Preview:                                         │ │
│ │ • SKU-001: Product A (2,000 units) @ $9.50            │ │
│ │ • SKU-002: Product B (2,000 units) @ $9.50            │ │
│ │ • SKU-003: Product C (1,000 units) @ $9.50            │ │
│ │ ────────────────────────────────────────────────────── │ │
│ │ 🚢 Related: SHIP-2024-001 (In Transit)               │ │
│ │ ────────────────────────────────────────────────────── │ │
│ │ [🗺️ View on Map] [↗️ Details] [📋 Copy PO#] [⋯ More] │ │ ← Actions
│ └─────────────────────────────────────────────────────────┘ │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 📦 PO-2024-002              [Ready] [ETA: Dec 20]     │ │
│ │ ...                                                      │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

#### 1.1.2 PO 卡片状态颜色规范

| 状态 | 卡片边框颜色 | 状态徽章颜色 | 图标颜色 |
|------|------------|------------|---------|
| Draft | 灰色 (#E5E7EB) | 灰色 (#6B7280) | 灰色 |
| Confirmed | 蓝色 (#3B82F6) | 蓝色 (#2563EB) | 蓝色 |
| Ready | 绿色 (#10B981) | 绿色 (#059669) | 绿色 |
| Shipped | 紫色 (#8B5CF6) | 紫色 (#7C3AED) | 紫色 |
| In Transit | 橙色 (#F97316) | 橙色 (#EA580C) | 橙色 |
| Delivered | 深绿 (#059669) | 深绿 (#047857) | 深绿 |
| Cancelled | 红色 (#EF4444) | 红色 (#DC2626) | 红色 |

#### 1.1.3 交互细节

**卡片悬停效果**:
- 鼠标悬停：卡片阴影加深，轻微上浮（transform: translateY(-2px)）
- 过渡动画：0.2s ease-in-out
- 边框颜色加深 10%

**快速操作按钮**:
- **🗺️ View on Map**: 
  - 点击后：切换到 Dashboard Map 视图
  - 自动定位到供应商位置
  - 显示 PO 详情弹窗
  - 高亮相关 Shipment 路径

- **↗️ Details**: 
  - 跳转到 `/pos/{poId}` 详情页
  - 保持当前筛选状态（通过 URL params）

- **📋 Copy PO#**: 
  - 复制 PO Number 到剪贴板
  - Toast 提示："PO Number copied!"

- **⋯ More**: 
  - 下拉菜单：
    - Export PO
    - View Timeline
    - View Exceptions
    - Cancel PO (if status allows)

### 1.2 PO 详情页详细设计

#### 1.2.1 页面布局（完整版）

```
┌─────────────────────────────────────────────────────────────┐
│ ← Back to PO List              [🗺️ View on Map] [⋯ Actions] │ ← Header
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 📦 PO-2024-001              [Confirmed]                │ │ ← Title Bar
│ │ Shenzhen Mfg Co.                                        │ │
│ │ Created: Nov 1, 2024  │  ETA: Dec 15, 2024            │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│ │ 📦 Qty   │ │ 💰 Value │ │ 📅 Date  │ │ ⏰ ETA    │      │ ← Summary Cards
│ │ 5,000    │ │ $47,500  │ │ Nov 1    │ │ Dec 15   │      │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
├─────────────────────────────────────────────────────────────┤
│ [📋 Items] [📊 Timeline] [🗺️ Route] [🚢 Shipments] [⚠️ Exceptions] │ ← Tabs
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Items Table                                             │ │
│ │ ┌──────┬──────────────┬──────┬────────┬──────────┐    │ │
│ │ │ SKU  │ Product Name │ Qty  │ Price  │ Total    │    │ │
│ │ ├──────┼──────────────┼──────┼────────┼──────────┤    │ │
│ │ │ SKU- │ Product A    │ 2,000│ $9.50  │ $19,000  │    │ │
│ │ │ 001  │              │      │        │          │    │ │
│ │ │ SKU- │ Product B    │ 2,000│ $9.50  │ $19,000  │    │ │
│ │ │ 002  │              │      │        │          │    │ │
│ │ │ SKU- │ Product C    │ 1,000│ $9.50  │ $9,500   │    │ │
│ │ │ 003  │              │      │        │          │    │ │
│ │ └──────┴──────────────┴──────┴────────┴──────────┘    │ │
│ │                                    Total: $47,500       │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ Related Shipments (2)                                       │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 🚢 SHIP-2024-001  [In Transit]  [🗺️] [↗️]            │ │
│ │ Route: Shenzhen → Los Angeles                          │ │
│ │ ETA: Dec 12, 2024                                      │ │
│ └─────────────────────────────────────────────────────────┘ │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 🚢 SHIP-2024-002  [Shipped]  [🗺️] [↗️]               │ │
│ │ Route: Shenzhen → Los Angeles                          │ │
│ │ ETA: Dec 18, 2024                                      │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

#### 1.2.2 Timeline Tab 详细设计

```
┌─────────────────────────────────────────────────────────────┐
│ Status Timeline                                             │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ● Draft                                                     │
│    Nov 1, 2024 10:30 AM                                     │
│    PO created by John Doe                                    │
│    ──────────────────────────────────────────────────────── │
│                                                              │
│  ● Confirmed                                                 │
│    Nov 3, 2024 2:15 PM                                       │
│    Confirmed by Shenzhen Mfg Co.                             │
│    ──────────────────────────────────────────────────────── │
│                                                              │
│  ● Ready                                                     │
│    Nov 15, 2024 9:00 AM                                      │
│    Cargo ready for pickup                                    │
│    ──────────────────────────────────────────────────────── │
│                                                              │
│  ● Shipped                                                   │
│    Nov 20, 2024 3:45 PM                                      │
│    Shipped via SHIP-2024-001                                │
│    Container: CMAU1234567                                    │
│    ──────────────────────────────────────────────────────── │
│                                                              │
│  ○ In Transit (Current)                                      │
│    Expected: Dec 5, 2024                                      │
│    Current Location: Pacific Ocean                          │
│    ──────────────────────────────────────────────────────── │
│                                                              │
│  ○ Arrived                                                   │
│    Expected: Dec 10, 2024                                    │
│    ──────────────────────────────────────────────────────── │
│                                                              │
│  ○ Delivered                                                 │
│    Expected: Dec 15, 2024                                    │
│    ──────────────────────────────────────────────────────── │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Timeline 视觉设计**:
- 已完成节点：蓝色实心圆点 + 蓝色连接线
- 当前节点：橙色脉动动画圆点 + 橙色虚线
- 未来节点：灰色空心圆点 + 灰色虚线
- 每个节点显示：时间、操作人、详细信息

---

## 🗺️ 二、GIS 地图交互详细设计

### 2.1 PO 在地图上的标记系统

#### 2.1.1 标记点类型与样式

```
供应商位置标记 (Origin Marker):
┌─────────┐
│   🏭    │  ← 工厂图标
│ PO-001  │  ← PO Number
│[Blue]   │  ← 状态颜色
└─────────┘

目的地仓库标记 (Destination Marker):
┌─────────┐
│   📦    │  ← 仓库图标
│ WH-LA   │  ← 仓库代码
│[Green]  │  ← 固定绿色
└─────────┘

当前位置标记 (Current Location Marker):
┌─────────┐
│   📍    │  ← 位置图标
│ Current │  ← 文字标签
│[Orange] │  ← 橙色（动画）
└─────────┘
```

#### 2.1.2 标记交互行为

**点击供应商标记**:
1. 显示该供应商的所有 PO 列表（弹窗）
2. 高亮所有相关运输路径
3. 显示供应商信息卡片

**点击 PO 标记**:
1. 打开 PO 详情弹窗
2. 高亮该 PO 的运输路径
3. 如果有关联 Shipment，同时显示 Shipment 标记

**悬停效果**:
- 标记放大 1.2 倍
- 显示 Tooltip：PO Number + Status + ETA
- 路径线条加粗并高亮

### 2.2 PO 详情弹窗详细设计

#### 2.2.1 弹窗布局（完整版）

```
┌─────────────────────────────────────────────────────────────┐
│ 📦 PO-2024-001                    [↗️ Details] [× Close]   │ ← Header
│ Electronics Components                                      │
│ [Confirmed] [ETA: Dec 15, 2024] [⚠️ 1 Exception]          │ ← Status Bar
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 📊 Summary                                               │ │
│ │ ────────────────────────────────────────────────────── │ │
│ │ Supplier:     Shenzhen Mfg Co.                          │ │
│ │ Quantity:     5,000 units                               │ │
│ │ Total Value:  $47,500                                   │ │
│ │ Order Date:   Nov 1, 2024                               │ │
│ │ Confirmed:    Nov 3, 2024                               │ │
│ │ Ready Date:   Nov 15, 2024                              │ │
│ │ Shipped Date: Nov 20, 2024                              │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 🗺️ Route                                                 │ │
│ │ ────────────────────────────────────────────────────── │ │
│ │ Origin:       Shenzhen, China                           │ │
│ │               [121.47, 31.23]                           │ │
│ │                                                          │ │
│ │ Destination: Los Angeles, CA                            │ │
│ │               [-118.24, 33.74]                          │ │
│ │                                                          │ │
│ │ Current:      In Transit                                │ │
│ │               Pacific Ocean                              │ │
│ │               [150.00, 25.00]                           │ │
│ │                                                          │ │
│ │ Distance:     6,500 miles                               │ │
│ │ Progress:     ████████░░ 65%                            │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 📋 Status Timeline (Collapsible)                         │ │
│ │ ────────────────────────────────────────────────────── │ │
│ │ ● Draft (Nov 1)                                         │ │
│ │ ● Confirmed (Nov 3)                                     │ │
│ │ ● Ready (Nov 15)                                        │ │
│ │ ● Shipped (Nov 20)                                      │ │
│ │ ○ In Transit (Current)                                  │ │
│ │ ○ Arrived                                               │ │
│ │ ○ Delivered                                             │ │
│ │                                                          │ │
│ │ [Show Full Timeline →]                                  │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 🚢 Related Shipments (2)                                │ │
│ │ ────────────────────────────────────────────────────── │ │
│ │ • SHIP-2024-001 [In Transit] [🗺️] [↗️]                │ │
│ │   Container: CMAU1234567                                │ │
│ │   ETA: Dec 12, 2024                                    │ │
│ │                                                          │ │
│ │ • SHIP-2024-002 [Shipped] [🗺️] [↗️]                   │ │
│ │   Container: MSCU7890123                                │ │
│ │   ETA: Dec 18, 2024                                    │ │
│ │                                                          │ │
│ │ [View All Shipments →]                                  │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ ⚠️ Exceptions (1)                                        │ │
│ │ ────────────────────────────────────────────────────── │ │
│ │ • Customs Delay [High] [View]                           │ │
│ │   Expected: Dec 10 → Actual: Dec 12                    │ │
│ │                                                          │ │
│ │ [View All Exceptions →]                                 │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

#### 2.2.2 弹窗交互细节

**弹窗位置策略**:
```typescript
// 智能位置计算算法
function calculatePanelPosition(poCoordinates: [number, number], mapBounds: Bounds) {
  const [lng, lat] = poCoordinates
  const { left, right, top, bottom } = mapBounds
  
  // 如果 PO 在左侧，弹窗显示在右侧
  if (lng < (left + right) / 2) {
    return 'top-right'
  }
  // 如果 PO 在右侧，弹窗显示在左侧
  else {
    return 'top-left'
  }
  
  // 如果 PO 在上方，弹窗显示在下方
  if (lat > (top + bottom) / 2) {
    return 'bottom-left'
  }
}
```

**弹窗动画**:
- 打开：从标记位置滑入，0.3s ease-out
- 关闭：滑出并淡出，0.2s ease-in
- 拖拽：支持桌面端拖拽移动

**弹窗响应式**:
- Desktop (>1024px): 固定宽度 400px，可拖拽
- Tablet (768-1024px): 宽度 350px，可拖拽
- Mobile (<768px): 全屏模态框，底部滑入

### 2.3 运输路径可视化详细设计

#### 2.3.1 路径线条样式

```
路径状态与颜色映射：

Draft/Confirmed:
  ─ ─ ─ ─ ─ ─ ─  (灰色虚线，2px)
  Color: #9CA3AF
  Opacity: 0.5

Ready:
  ───────────────  (蓝色实线，2px)
  Color: #3B82F6
  Opacity: 0.7

Shipped:
  ───────────────  (蓝色实线，3px)
  Color: #2563EB
  Opacity: 1.0

In Transit:
  ═══════════════  (橙色动画线条，3px)
  Color: #F97316
  Animation: 流动动画效果
  Opacity: 1.0

Arrived:
  ───────────────  (绿色实线，3px)
  Color: #10B981
  Opacity: 1.0

Delivered:
  ═══════════════  (深绿粗线，4px)
  Color: #059669
  Opacity: 1.0
```

#### 2.3.2 路径动画效果

**流动动画** (In Transit 状态):
```css
@keyframes flowAnimation {
  0% {
    stroke-dashoffset: 0;
  }
  100% {
    stroke-dashoffset: -20px;
  }
}

.path-in-transit {
  stroke-dasharray: 10px 5px;
  animation: flowAnimation 1s linear infinite;
}
```

**进度指示器**:
- 在路径上显示一个移动的点，表示当前位置
- 根据实际进度计算位置百分比
- 实时更新位置

---

## 🔄 三、数据流与状态同步详细设计

### 3.1 PO 状态同步机制

#### 3.1.1 状态同步流程图

```
Shipment 状态变化
    ↓
触发 WebSocket/Event
    ↓
PO Service 检查关联 PO
    ↓
更新 PO 状态
    ↓
触发地图更新事件
    ↓
GIS 组件接收更新
    ↓
更新标记、路径、弹窗
```

#### 3.1.2 状态映射规则

```typescript
// PO 状态与 Shipment 状态映射
const statusMapping = {
  'Shipment.Booked': 'PO.Confirmed',
  'Shipment.GateIn': 'PO.Ready',
  'Shipment.Loaded': 'PO.Shipped',
  'Shipment.InTransit': 'PO.InTransit',
  'Shipment.Arrived': 'PO.Arrived',
  'Shipment.Delivered': 'PO.Delivered',
  'Shipment.Exception': 'PO.Exception'
}

// 多 Shipment 情况下的状态计算
function calculatePOStatus(shipments: Shipment[]): POStatus {
  // 如果所有 Shipment 都已完成，PO 状态为 Delivered
  if (shipments.every(s => s.status === 'Delivered')) {
    return 'Delivered'
  }
  
  // 如果至少有一个 Shipment 在运输中，PO 状态为 In Transit
  if (shipments.some(s => s.status === 'InTransit')) {
    return 'InTransit'
  }
  
  // 其他情况...
}
```

### 3.2 实时位置更新

#### 3.2.1 位置数据源

```
位置数据来源优先级：

1. Shipment 实时位置（最高优先级）
   - 来自 Carrier API
   - 更新频率：每 15 分钟
   
2. 港口位置（中等优先级）
   - 当 Shipment 在港口时
   - 使用港口坐标
   
3. 路径插值（最低优先级）
   - 根据 ETD/ETA 和当前时间
   - 计算预计位置
```

#### 3.2.2 位置更新策略

```typescript
// 位置更新策略
class LocationUpdateStrategy {
  // 如果距离上次更新 < 1km，不更新（避免抖动）
  shouldUpdate(newLocation: Coordinates, lastLocation: Coordinates): boolean {
    const distance = calculateDistance(newLocation, lastLocation)
    return distance > 1.0 // km
  }
  
  // 平滑移动动画
  animateLocationTransition(
    from: Coordinates,
    to: Coordinates,
    duration: number = 1000
  ) {
    // 使用贝塞尔曲线平滑过渡
    // 避免标记突然跳跃
  }
}
```

---

## 🎯 四、用户场景详细设计

### 场景 1: 运营人员查看 PO 运输进度

**用户角色**: 运营人员 (Ops)  
**目标**: 快速了解 PO 的当前运输状态和预计到达时间

**操作流程**:
1. 打开 Dashboard，看到 PO 列表
2. 点击某个 PO 卡片的"在地图上查看"按钮
3. 地图自动切换到 Map 视图
4. 显示 PO 详情弹窗，包含：
   - 当前状态：In Transit
   - 当前位置：Pacific Ocean
   - 预计到达：Dec 12, 2024
   - 运输路径：高亮显示
5. 点击"Related Shipments"查看详细 Shipment 信息
6. 点击 Shipment 链接，切换到 Shipment 详情

**关键信息展示**:
- ✅ 当前状态清晰可见
- ✅ 位置信息准确
- ✅ ETA 突出显示
- ✅ 异常情况明显标识

### 场景 2: 客户查看订单状态

**用户角色**: 客户/品牌方  
**目标**: 了解采购订单的执行情况

**操作流程**:
1. 登录 Portal，进入 PO 列表页
2. 使用搜索框搜索 PO Number
3. 在搜索结果中点击 PO
4. 地图自动定位并显示 PO 详情
5. 查看 Timeline Tab，了解完整执行历史
6. 如果有异常，查看 Exceptions Tab

**关键信息展示**:
- ✅ 时间线清晰展示
- ✅ 异常情况详细说明
- ✅ 预计时间准确
- ✅ 历史记录完整

### 场景 3: 财务人员查看 PO 成本

**用户角色**: 财务人员 (Finance)  
**目标**: 了解 PO 的成本构成和费用明细

**操作流程**:
1. 打开 PO 详情页
2. 查看 Summary Cards 中的 Total Value
3. 切换到 Cost Breakdown Tab（如果实现）
4. 查看各项费用明细：
   - 商品成本
   - 运输费用
   - 保险费用
   - 清关费用
   - 仓储费用

**关键信息展示**:
- ✅ 成本明细清晰
- ✅ 费用分类明确
- ✅ 总计准确
- ✅ 可导出报表

---

## 🛠️ 五、技术实现详细方案

### 5.1 组件架构设计

```
src/
├── pages/
│   ├── POList.tsx                    # PO 列表页
│   └── PODetail.tsx                 # PO 详情页
│
├── components/
│   ├── po/
│   │   ├── POPanel.tsx              # PO 地图弹窗组件
│   │   ├── POMarker.tsx             # PO 地图标记组件
│   │   ├── PORoute.tsx              # PO 路径可视化组件
│   │   ├── POTimeline.tsx           # PO 状态时间线组件
│   │   ├── POCard.tsx               # PO 卡片组件
│   │   ├── POStatusBadge.tsx        # PO 状态徽章组件
│   │   └── POItemsTable.tsx         # PO Items 表格组件
│   │
│   └── shared/
│       ├── MapContainer.tsx         # 地图容器组件
│       └── DetailPanel.tsx          # 通用详情弹窗组件
│
├── hooks/
│   ├── usePOData.ts                 # PO 数据获取 Hook
│   ├── usePOGIS.ts                  # PO GIS 交互 Hook
│   ├── usePOStatus.ts               # PO 状态管理 Hook
│   └── usePOLocation.ts             # PO 位置追踪 Hook
│
├── services/
│   ├── poService.ts                 # PO API 服务
│   └── locationService.ts           # 位置服务
│
└── types/
    └── po.ts                        # PO 类型定义
```

### 5.2 核心组件实现示例

#### 5.2.1 POPanel 组件

```typescript
interface POPanelProps {
  po: PurchaseOrder
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  onClose: () => void
  onViewDetails: () => void
  onViewShipment: (shipmentId: string) => void
}

export function POPanel({
  po,
  position = 'top-left',
  onClose,
  onViewDetails,
  onViewShipment
}: POPanelProps) {
  const [activeTab, setActiveTab] = useState<'summary' | 'timeline' | 'shipments'>('summary')
  
  return (
    <Card className={`po-panel po-panel-${position}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h3>{po.poNumber}</h3>
            <p>{po.supplier.name}</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={onViewDetails} variant="ghost" size="sm">
              <ExternalLink className="w-4 h-4" />
            </Button>
            <Button onClick={onClose} variant="ghost" size="sm">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <StatusBadge status={po.status} />
          <span className="text-sm text-gray-500">ETA: {formatDate(po.eta)}</span>
        </div>
      </CardHeader>
      
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="summary">Summary</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="shipments">Shipments</TabsTrigger>
          </TabsList>
          
          <TabsContent value="summary">
            <POSummary po={po} />
          </TabsContent>
          
          <TabsContent value="timeline">
            <POTimeline timeline={po.timeline} />
          </TabsContent>
          
          <TabsContent value="shipments">
            <POShipments 
              shipments={po.shipmentIds} 
              onViewShipment={onViewShipment}
            />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
```

#### 5.2.2 usePOGIS Hook

```typescript
export function usePOGIS() {
  const [selectedPO, setSelectedPO] = useState<PO | null>(null)
  const [panelPosition, setPanelPosition] = useState<PanelPosition>('top-left')
  const [highlightedRoute, setHighlightedRoute] = useState<string | null>(null)
  
  // 选择 PO 并显示在地图上
  const selectPO = useCallback((po: PO) => {
    setSelectedPO(po)
    
    // 计算弹窗位置
    const position = calculatePanelPosition(po.supplier.location.coordinates)
    setPanelPosition(position)
    
    // 高亮相关路径
    if (po.shipmentIds.length > 0) {
      setHighlightedRoute(po.shipmentIds[0])
    }
  }, [])
  
  // 清除选择
  const clearSelection = useCallback(() => {
    setSelectedPO(null)
    setHighlightedRoute(null)
  }, [])
  
  // 查看 Shipment
  const viewShipment = useCallback((shipmentId: string) => {
    // 切换到 Shipment 视图
    // 实现逻辑...
  }, [])
  
  return {
    selectedPO,
    panelPosition,
    highlightedRoute,
    selectPO,
    clearSelection,
    viewShipment
  }
}
```

### 5.3 性能优化策略

#### 5.3.1 地图渲染优化

```typescript
// 使用 React.memo 优化标记组件
export const POMarker = React.memo(({ po, onClick }: POMarkerProps) => {
  // 组件实现
}, (prevProps, nextProps) => {
  // 自定义比较函数
  return prevProps.po.id === nextProps.po.id &&
         prevProps.po.status === nextProps.po.status
})

// 虚拟化长列表
import { useVirtualizer } from '@tanstack/react-virtual'

export function POList({ pos }: { pos: PO[] }) {
  const parentRef = useRef<HTMLDivElement>(null)
  
  const virtualizer = useVirtualizer({
    count: pos.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 200, // 每个卡片高度
    overscan: 5
  })
  
  return (
    <div ref={parentRef} className="h-full overflow-auto">
      {virtualizer.getVirtualItems().map((virtualItem) => (
        <POCard 
          key={pos[virtualItem.index].id}
          po={pos[virtualItem.index]}
          style={{
            height: `${virtualItem.size}px`,
            transform: `translateY(${virtualItem.start}px)`
          }}
        />
      ))}
    </div>
  )
}
```

#### 5.3.2 数据加载优化

```typescript
// 使用 React Query 进行数据缓存和预加载
export function usePOData(poId: string) {
  return useQuery({
    queryKey: ['po', poId],
    queryFn: () => poService.getPO(poId),
    staleTime: 5 * 60 * 1000, // 5 分钟
    cacheTime: 10 * 60 * 1000, // 10 分钟
  })
}

// 预加载相关数据
export function usePOPrefetch(poId: string) {
  const queryClient = useQueryClient()
  
  useEffect(() => {
    // 预加载关联 Shipment 数据
    const po = queryClient.getQueryData<PO>(['po', poId])
    if (po?.shipmentIds) {
      po.shipmentIds.forEach(shipmentId => {
        queryClient.prefetchQuery({
          queryKey: ['shipment', shipmentId],
          queryFn: () => shipmentService.getShipment(shipmentId)
        })
      })
    }
  }, [poId, queryClient])
}
```

---

## 📊 六、测试用例设计

### 6.1 功能测试用例

#### TC-PO-001: PO 列表显示
- **前置条件**: 用户已登录，有 PO 数据
- **测试步骤**:
  1. 访问 `/pos` 页面
  2. 验证 PO 列表正确显示
  3. 验证状态筛选功能正常
- **预期结果**: 所有 PO 正确显示，筛选功能正常

#### TC-PO-002: PO 地图跳转
- **前置条件**: 用户在 PO 列表页
- **测试步骤**:
  1. 点击某个 PO 的"在地图上查看"按钮
  2. 验证页面切换到 Map 视图
  3. 验证 PO 详情弹窗显示
  4. 验证地图定位到正确位置
- **预期结果**: 成功跳转并显示 PO 信息

#### TC-PO-003: PO 搜索功能
- **前置条件**: 用户在 Dashboard 搜索框
- **测试步骤**:
  1. 输入 PO Number
  2. 选择 PO
  3. 点击地图按钮
  4. 验证地图显示 PO
- **预期结果**: 搜索成功，地图正确显示

### 6.2 性能测试用例

#### TC-PO-PERF-001: 大量 PO 渲染性能
- **测试数据**: 1000 个 PO
- **测试指标**: 
  - 列表渲染时间 < 1秒
  - 地图标记渲染时间 < 500ms
  - 滚动流畅度 > 60fps
- **预期结果**: 所有指标达标

---

## 📝 七、后续优化方向

### 7.1 短期优化（1-2个月）

1. **批量操作功能**
   - 批量选择 PO
   - 批量导出
   - 批量状态更新

2. **高级筛选**
   - 按供应商筛选
   - 按日期范围筛选
   - 按金额范围筛选

3. **导出功能**
   - 导出 PO 列表为 Excel
   - 导出 PO 详情为 PDF

### 7.2 中期优化（3-6个月）

1. **预测性分析**
   - ETA 预测算法
   - 延误风险预警
   - 成本预测

2. **移动端优化**
   - 响应式设计优化
   - 移动端专用界面
   - 推送通知

3. **协作功能**
   - PO 评论功能
   - 任务分配
   - 通知系统

### 7.3 长期优化（6个月以上）

1. **AI 功能**
   - 智能异常检测
   - 自动状态更新
   - 智能推荐

2. **高级可视化**
   - 3D 地图视图
   - AR 位置追踪
   - 数据大屏

---

**文档版本**: v2.0 - 详细扩展版  
**最后更新**: 2024-12  
**维护者**: Product Team

