# Sales Order Map / List 视图设计文档

## 📋 业务背景

Sales Order（销售订单）模块是供应链管理系统中的核心组件，负责管理从订单创建到最终交付的完整流程。通过 Map 和 List 两种视图模式，用户可以直观地查看和管理所有销售订单。

### 业务价值

1. **可视化追踪**：通过 GIS 地图实时查看订单的运输路径和当前位置
2. **批量管理**：通过列表视图快速筛选、排序和管理大量订单
3. **状态监控**：实时了解订单状态，及时发现异常
4. **效率提升**：快速定位订单，减少查找时间
5. **决策支持**：通过地图视图了解订单地理分布，优化配送策略

### 业务痛点

1. **订单分散**：订单分布在多个平台，难以统一管理
2. **状态不透明**：无法实时了解订单运输状态和位置
3. **查找困难**：大量订单中难以快速找到目标订单
4. **地理信息缺失**：无法直观了解订单的地理分布
5. **异常发现滞后**：订单异常发现不及时

## 🎯 模块定位

### 在整体系统中的位置

```
供应链管理系统
├── Purchase Order (采购订单)
├── Shipment Tracking (运输跟踪)
├── Warehouse Management (仓库管理)
├── Sales Order Management (销售订单管理) ⭐ 本模块
│   ├── Map View (地图视图)
│   │   ├── 订单位置标记
│   │   ├── 运输路线显示
│   │   ├── 状态可视化
│   │   └── 详情面板
│   └── List View (列表视图)
│       ├── 订单列表展示
│       ├── 筛选和排序
│       ├── 批量操作
│       └── 详情查看
├── Outbound Tracking (出库跟踪)
│   └── LTL/FTL 和 Last Mile 关联
└── Exception Management (异常管理)
```

### 与其他模块的关系

- **Sales Order → Outbound Tracking**：已出库订单关联 LTL/FTL 和 Last Mile 运输
- **Sales Order → Shipment**：订单可能关联多个 Shipment
- **Sales Order → Exception**：订单异常触发异常记录
- **Sales Order → Warehouse**：订单从仓库出库

## 🏗️ 功能架构设计

### 1. Map View（地图视图）

#### 1.1 核心功能

**1.1.1 订单标记显示**
- 显示所有订单的起点（仓库）和终点（客户地址）
- 根据订单状态使用不同颜色的标记
- 支持标记聚合（相同位置的订单自动聚合）
- 显示订单数量徽章

**1.1.2 运输路线显示**
- 显示从仓库到客户的运输路线
- 根据订单状态使用不同样式的路线（实线/虚线）
- 显示当前运输位置（如果订单在运输中）
- 支持显示/隐藏路线

**1.1.3 状态可视化**
- 不同状态使用不同颜色：
  - Processing: 灰色
  - Shipped: 蓝色
  - In Transit: 橙色
  - Out for Delivery: 黄色
  - Delivered: 绿色
  - Cancelled: 红色

**1.1.4 交互功能**
- 点击标记显示订单详情面板
- 悬停显示订单基本信息 Tooltip
- 缩放控制（放大/缩小/重置）
- 统计信息面板（总订单数、各状态订单数）

**1.1.5 筛选和搜索**
- 按平台筛选（Amazon US, Shopify, eBay 等）
- 按状态筛选
- 按日期范围筛选
- 搜索订单号、客户名称、Tracking#

#### 1.2 地图组件结构

```
SalesOrderMapView
├── Statistics Panel (统计面板)
│   ├── Total Orders
│   ├── By Status
│   └── By Platform
├── Toolbar (工具栏)
│   ├── Show/Hide Routes
│   ├── Show/Hide Legend
│   └── Zoom Controls
├── Map (地图)
│   ├── Geographies (地理边界)
│   ├── Routes (运输路线)
│   ├── Origin Markers (起点标记 - 仓库)
│   ├── Destination Markers (终点标记 - 客户地址)
│   └── Current Location Markers (当前位置标记)
├── Legend (图例)
│   ├── Status Colors
│   └── Marker Types
├── Tooltip (悬停提示)
└── Detail Panel (详情面板)
    └── SalesOrderPanel
```

### 2. List View（列表视图）

#### 2.1 核心功能

**2.1.1 订单列表展示**
- 表格形式展示订单信息
- 支持排序（按日期、金额、状态等）
- 支持分页或虚拟滚动
- 响应式设计（移动端友好）

**2.1.2 订单信息显示**
- 订单号（带平台图标）
- 平台名称
- 客户信息
- 订单日期
- 状态（带状态徽章）
- 金额
- 预计交付日期（ETA）
- Tracking#
- 操作按钮（查看详情、跟踪等）

**2.1.3 筛选和搜索**
- 多条件筛选：
  - 平台筛选
  - 状态筛选
  - 日期范围筛选
  - 金额范围筛选
- 搜索功能：
  - 订单号
  - 客户名称
  - Tracking#
  - 产品名称/SKU

**2.1.4 批量操作**
- 批量选择订单
- 批量导出
- 批量状态更新（如果支持）

**2.1.5 详情查看**
- 点击订单行展开详情
- 或打开详情面板
- 显示完整订单信息、运输信息、时间线等

#### 2.2 列表组件结构

```
SalesOrderListView
├── Header (头部)
│   ├── Title
│   ├── Statistics Summary
│   └── Actions (Export, Refresh)
├── Filters (筛选器)
│   ├── Search Bar
│   ├── Platform Filter
│   ├── Status Filter
│   ├── Date Range Filter
│   └── Clear Filters
├── Table (表格)
│   ├── Table Header (可排序)
│   ├── Table Rows
│   │   ├── Order Info
│   │   ├── Customer Info
│   │   ├── Status Badge
│   │   ├── Amount
│   │   ├── ETA
│   │   └── Actions
│   └── Pagination / Virtual Scroll
└── Detail Panel (详情面板)
    └── SalesOrderPanel
```

## 📊 数据模型设计

### 1. Sales Order 数据结构

```typescript
export interface SalesOrder {
  id: string
  orderNumber: string
  platform: 'Amazon US' | 'Amazon EU' | 'Shopify' | 'eBay' | 'Walmart'
  sku: string
  productName: string
  quantity: number
  unitPrice: number
  totalAmount: number
  status: SalesOrderStatus
  orderDate: string
  expectedShipDate: string
  actualShipDate?: string
  trackingNumber?: string
  
  // 客户信息
  customer?: {
    name: string
    address: string
    coordinates?: [number, number] // GIS坐标
  }
  
  // 仓库信息
  warehouseLocation?: string
  warehouseCoordinates?: [number, number]
  
  // GIS位置信息
  originLocation?: {
    city: string
    state?: string
    country: string
    coordinates: [number, number]
  }
  destinationLocation?: {
    city: string
    state?: string
    country: string
    coordinates: [number, number]
  }
  currentLocation?: {
    city: string
    state?: string
    country: string
    coordinates: [number, number]
  }
  
  // 运输关联
  shipmentId?: string
  shipmentIds?: string[]
  lastMileShipment?: {
    id: string
    shipmentNumber: string
    carrier: string
    status: string
    trackingNumber: string
  }
  lastMileShipments?: Array<{
    id: string
    shipmentNumber: string
    carrier: string
    status: string
    trackingNumber: string
  }>
  
  // Outbound Tracking 关联
  outboundLTLFTLId?: string
  outboundLTLFTLIds?: string[]
  outboundLastMileId?: string
  outboundLastMileIds?: string[]
  
  // 其他信息
  fulfillmentMethod: 'FBA' | 'FBM' | 'Dropship'
  carrier?: string
  eta?: string
}
```

### 2. 筛选器数据结构

```typescript
export interface SalesOrderFilters {
  platform: 'all' | 'Amazon US' | 'Amazon EU' | 'Shopify' | 'eBay' | 'Walmart'
  status: 'all' | SalesOrderStatus
  dateRange?: {
    start: Date
    end: Date
  }
  amountRange?: {
    min: number
    max: number
  }
  searchQuery?: string
  warehouse?: string
}
```

### 3. 视图状态

```typescript
export type SalesOrderViewMode = 'map' | 'list'

export interface SalesOrderViewState {
  viewMode: SalesOrderViewMode
  filters: SalesOrderFilters
  selectedOrder: SalesOrder | null
  mapCenter: [number, number]
  mapScale: number
}
```

## 🎨 UI/UX 设计

### 1. Map View UI 设计

#### 1.1 布局结构

```
┌─────────────────────────────────────────────────────────┐
│ Statistics Panel │ Toolbar │ Legend                     │
├─────────────────────────────────────────────────────────┤
│                                                           │
│                    Map Area                               │
│                                                           │
│                                                           │
│                                                           │
├─────────────────────────────────────────────────────────┤
│ Detail Panel (when order selected)                       │
└─────────────────────────────────────────────────────────┘
```

#### 1.2 统计面板

- **位置**：左上角
- **内容**：
  - Total Orders: 总订单数
  - By Status: 各状态订单数（Processing, Shipped, Delivered 等）
  - By Platform: 各平台订单数
- **样式**：白色背景，圆角卡片，阴影

#### 1.3 工具栏

- **位置**：顶部中间
- **按钮**：
  - Show/Hide Routes（显示/隐藏路线）
  - Show/Hide Legend（显示/隐藏图例）
  - Zoom In / Zoom Out / Reset View（缩放控制）
- **样式**：白色背景，圆角按钮，图标+文字

#### 1.4 图例

- **位置**：右上角（可折叠）
- **内容**：
  - Status Colors（状态颜色说明）
  - Marker Types（标记类型说明：起点、终点、当前位置）
- **样式**：白色背景，圆角卡片，可折叠

#### 1.5 地图标记

- **起点标记（仓库）**：
  - 图标：📦 或仓库图标
  - 颜色：根据订单状态
  - 大小：根据订单数量（聚合时显示数量徽章）
  - 动画：Pending/In Transit 状态有脉冲动画

- **终点标记（客户地址）**：
  - 图标：📍 或客户图标
  - 颜色：根据订单状态
  - 大小：根据订单数量（聚合时显示数量徽章）
  - 动画：Pending/In Transit 状态有脉冲动画

- **当前位置标记（运输中）**：
  - 图标：🚚 或卡车图标
  - 颜色：橙色（In Transit）
  - 动画：持续移动动画

#### 1.6 运输路线

- **样式**：
  - Processing: 灰色虚线
  - Shipped: 蓝色实线
  - In Transit: 橙色实线（较粗）
  - Out for Delivery: 黄色实线
  - Delivered: 绿色实线（较细）
  - Cancelled: 红色虚线

- **方向箭头**：In Transit 和 Out for Delivery 状态显示方向箭头

#### 1.7 详情面板

- **位置**：底部（可拖拽调整位置）
- **内容**：使用现有的 `SalesOrderPanel` 组件
- **触发**：点击地图标记时显示

### 2. List View UI 设计

#### 2.1 布局结构

```
┌─────────────────────────────────────────────────────────┐
│ Header: Sales Orders │ Statistics │ Actions              │
├─────────────────────────────────────────────────────────┤
│ Search │ Platform Filter │ Status Filter │ Date Filter   │
├─────────────────────────────────────────────────────────┤
│ Order# │ Platform │ Customer │ Status │ Amount │ ETA │  │
├─────────────────────────────────────────────────────────┤
│ SO-001 │ Amazon   │ John Doe │ Shipped│ $100  │ ... │  │
│ SO-002 │ Shopify  │ Jane Doe │ Deliv. │ $200  │ ... │  │
│ ...                                                      │
├─────────────────────────────────────────────────────────┤
│ Pagination                                               │
└─────────────────────────────────────────────────────────┘
```

#### 2.2 表格列设计

| 列名 | 宽度 | 内容 | 可排序 |
|------|------|------|--------|
| Order# | 120px | 订单号 + 平台图标 | ✓ |
| Platform | 100px | 平台名称 | ✓ |
| Customer | 150px | 客户名称 | ✓ |
| Product | 200px | 产品名称（可展开） | - |
| Quantity | 80px | 数量 | ✓ |
| Amount | 100px | 金额 | ✓ |
| Status | 100px | 状态徽章 | ✓ |
| Order Date | 120px | 订单日期 | ✓ |
| ETA | 120px | 预计交付日期 | ✓ |
| Tracking# | 120px | 追踪号（如果有） | - |
| Actions | 100px | 查看详情、跟踪等 | - |

#### 2.3 筛选器设计

- **搜索框**：
  - 占位符：`Search orders, customer, tracking#...`
  - 图标：搜索图标
  - 实时搜索

- **平台筛选**：
  - 下拉选择框
  - 选项：All, Amazon US, Amazon EU, Shopify, eBay, Walmart

- **状态筛选**：
  - 下拉选择框
  - 选项：All, Processing, Shipped, In Transit, Out for Delivery, Delivered, Cancelled

- **日期范围筛选**：
  - 日期选择器
  - 开始日期和结束日期

- **清除筛选**：
  - 按钮：Clear Filters
  - 重置所有筛选条件

#### 2.4 订单行交互

- **悬停效果**：行高亮
- **点击行**：展开详情或打开详情面板
- **选中状态**：复选框（如果支持批量操作）
- **状态徽章**：颜色编码，易于识别

## 🔄 交互流程设计

### 1. Map View 交互流程

```
用户进入 Sales Order 页面
    ↓
默认显示 Map View
    ↓
地图自动居中到所有订单的中心点
    ↓
显示所有订单的起点和终点标记
    ↓
用户点击标记
    ↓
显示订单详情面板
    ↓
用户可以：
- 查看订单详情
- 查看运输信息
- 切换到 List View
- 关闭详情面板
```

### 2. List View 交互流程

```
用户切换到 List View
    ↓
显示订单列表（默认按日期倒序）
    ↓
用户可以使用筛选器筛选订单
    ↓
用户点击订单行
    ↓
展开订单详情或打开详情面板
    ↓
用户可以：
- 查看完整订单信息
- 查看运输跟踪
- 切换到 Map View
- 关闭详情
```

### 3. 视图切换流程

```
用户在 Map View
    ↓
点击 List 按钮
    ↓
切换到 List View
    ↓
保持当前筛选条件
    ↓
如果之前选中了订单，在列表中高亮显示
```

## 📱 响应式设计

### 1. 桌面端（≥1024px）

- Map View：全屏显示，统计面板、工具栏、图例都在地图上
- List View：完整表格，所有列都显示

### 2. 平板端（768px - 1023px）

- Map View：统计面板和图例可折叠
- List View：部分列隐藏，重要列保留

### 3. 移动端（<768px）

- Map View：统计面板和图例默认折叠，点击展开
- List View：卡片式布局，每行一个订单卡片

## 🎯 技术实现要点

### 1. Map View 实现

- **地图库**：使用 `react-simple-maps`
- **标记聚合**：相同位置的订单自动聚合，显示数量
- **路线渲染**：使用 `Line` 组件连接起点和终点
- **性能优化**：
  - 使用 `useMemo` 缓存计算结果
  - 标记聚合减少渲染数量
  - 虚拟化或按需加载

### 2. List View 实现

- **表格组件**：使用 HTML table 或虚拟滚动库（如 `react-window`）
- **排序**：客户端排序或服务端排序
- **筛选**：使用 `useMemo` 缓存筛选结果
- **分页**：使用分页组件或虚拟滚动

### 3. 状态管理

- **视图状态**：使用 React `useState`
- **筛选状态**：使用 `useState` 管理筛选条件
- **选中订单**：使用 `useState` 管理当前选中的订单

### 4. 数据获取

- **Mock 数据**：使用现有的 `mockDataExtended.ts` 中的 Sales Order 数据
- **数据筛选**：在组件内部使用 `useMemo` 进行筛选
- **未来扩展**：可以接入 API，使用 `useQuery` 等数据获取库

## 📝 组件清单

### 需要创建的组件

1. **SalesOrders.tsx** - 主页面组件
   - 管理视图切换（Map/List）
   - 管理筛选状态
   - 管理选中订单状态

2. **SalesOrderMapView.tsx** - 地图视图组件
   - 地图渲染
   - 标记显示
   - 路线显示
   - 统计面板
   - 工具栏
   - 图例

3. **SalesOrderListView.tsx** - 列表视图组件
   - 表格渲染
   - 筛选器
   - 排序功能
   - 分页

### 可复用的组件

1. **SalesOrderPanel.tsx** - 订单详情面板（已存在）
2. **StatusBadge.tsx** - 状态徽章（已存在）
3. **Card.tsx** - 卡片组件（已存在）

## 🚀 实施计划

### Phase 1: 基础结构
1. 创建 `SalesOrders.tsx` 主页面
2. 实现视图切换（Map/List）
3. 实现基础筛选功能

### Phase 2: Map View
1. 创建 `SalesOrderMapView.tsx`
2. 实现地图渲染和标记显示
3. 实现路线显示
4. 实现统计面板和工具栏

### Phase 3: List View
1. 创建 `SalesOrderListView.tsx`
2. 实现表格渲染
3. 实现筛选和排序
4. 实现分页

### Phase 4: 集成和优化
1. 集成到 Dashboard
2. 性能优化
3. 响应式优化
4. 测试和 Bug 修复

## 📋 验收标准

### Map View
- ✅ 地图正确显示所有订单的起点和终点
- ✅ 标记颜色正确反映订单状态
- ✅ 路线正确连接起点和终点
- ✅ 点击标记显示订单详情
- ✅ 统计面板显示正确的统计数据
- ✅ 筛选功能正常工作

### List View
- ✅ 表格正确显示所有订单信息
- ✅ 排序功能正常工作
- ✅ 筛选功能正常工作
- ✅ 分页功能正常工作
- ✅ 点击订单行显示详情
- ✅ 响应式设计在不同屏幕尺寸下正常显示

## 🔗 参考

- Appointment 模块设计：`APPOINTMENT_MODULE_DESIGN.md`
- Appointment Map View 实现：`src/components/AppointmentMapView.tsx`
- Appointment List View 实现：`src/components/AppointmentListView.tsx`
- Appointment 主页面：`src/pages/Appointments.tsx`
- Sales Order Panel：`src/components/SalesOrderPanel.tsx`
- Outbound Tracking 设计：`OUTBOUND_TRACKING_SALES_ORDER_DESIGN.md`


