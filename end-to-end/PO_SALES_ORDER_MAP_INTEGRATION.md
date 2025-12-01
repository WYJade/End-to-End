# 📦 PO & Sales Order GIS 地图集成

## 更新时间
2024-11-27

## 🎯 功能概述

现在 **Purchase Order** 和 **Sales Order** 也支持和 Shipment 一样的交互效果：
1. ✅ 在 GIS 地图上显示详情框
2. ✅ 跳转到详情页面
3. ✅ 智能搜索支持

---

## ✨ 核心功能

### 1️⃣ **PO 地图显示** 📦

```
搜索框中的 PO 列表项：
┌───────────────────────────────────┐
│ 📦 PO-2024-001  [🗺️] [↗️]        │
│    Supplier: Shenzhen Mfg         │
│    Quantity: 5,000 units          │
│    Value: $47,500                 │
│    ETA: Dec 15, 2024              │
└───────────────────────────────────┘
   [🗺️] = 在地图上弹出 PO 详情框
   [↗️] = 跳转到 PO 详情页
```

**点击 🗺️ 按钮后 → 地图左上角弹出 PO 详情框**：

```
┌────────────────────────────────┐
│ 📦 PO-2024-001   [↗️] [×]      │ ← PO 详情框
│ Electronics Components         │
│ [Confirmed]                    │
├────────────────────────────────┤
│ Supplier: Shenzhen Mfg         │
│ Quantity: 5,000 units          │
│ Unit Price: $9.50              │
│ Total Value: $47,500           │
│ Order Date: Nov 1, 2024        │
│ ETA: Dec 15, 2024              │
├────────────────────────────────┤
│ Status Timeline:               │
│ ● Draft                        │
│ ● Confirmed                    │
│ ○ Shipped                      │
│ ○ Delivered                    │
├────────────────────────────────┤
│ [View Full PO Details]         │
└────────────────────────────────┘
```

### 2️⃣ **Sales Order 地图显示** 🛒

```
搜索框中的 Sales Order 列表项：
┌───────────────────────────────────┐
│ 🛒 AMZ-US-123456  [🗺️] [↗️]      │
│    Platform: Amazon US            │
│    SKU: SKU-001                   │
│    Product: Wireless Mouse        │
│    Quantity: 2 units              │
│    Ship Date: Dec 8, 2024         │
└───────────────────────────────────┘
   [🗺️] = 在地图上弹出 Sales Order 详情框
   [↗️] = 跳转到 Marketplace
```

**点击 🗺️ 按钮后 → 地图左上角弹出 Sales Order 详情框**：

```
┌────────────────────────────────┐
│ 🛒 AMZ-US-123456   [↗️] [×]    │ ← Sales Order 详情框
│ Wireless Mouse                 │
│ [Pending] [Amazon US]          │
├────────────────────────────────┤
│ SKU: SKU-001                   │
│ Quantity: 2 units              │
│ Unit Price: $24.99             │
│ Total Amount: $49.98           │
│ Fulfillment: FBM               │
│ Platform: Amazon US            │
│ Order Date: Nov 20, 2024       │
│ Ship Date: Dec 8, 2024         │
├────────────────────────────────┤
│ Customer:                      │
│ John Doe                       │
│ 123 Main St, LA, CA 90001      │
├────────────────────────────────┤
│ Tracking:                      │
│ 1Z999AA10123456784            │
├────────────────────────────────┤
│ [View in Marketplace]          │
└────────────────────────────────┘
```

### 3️⃣ **三种类型统一交互**

现在三种类型都支持相同的交互模式：

| 类型 | 地图显示 | 详情页跳转 | 图标 |
|-----|---------|----------|------|
| **Shipment** | ✅ 地图详情框 | ✅ /shipments/:id | 🚢 |
| **Purchase Order** | ✅ 地图详情框 | ✅ /pos/:id | 📦 |
| **Sales Order** | ✅ 地图详情框 | ✅ /marketplace | 🛒 |

---

## 💻 技术实现

### 状态管理

```typescript
type DetailType = 'shipment' | 'po' | 'sales'

const [selectedShipment, setSelectedShipment] = useState<ShipmentDetail | null>(null)
const [selectedPO, setSelectedPO] = useState<PO | null>(null)
const [selectedSalesOrder, setSelectedSalesOrder] = useState<SalesOrder | null>(null)
const [detailType, setDetailType] = useState<DetailType | null>(null)
```

### 处理函数

```typescript
// PO 选择处理
const handlePOSelect = (poId: string) => {
  const po = mockPOs.find(p => p.id === poId || p.poNumber === poId)
  if (po) {
    handleClear()  // 清除其他选中项
    setSelectedPO(po)
    setDetailType('po')
  }
}

// Sales Order 选择处理
const handleSalesOrderSelect = (orderId: string) => {
  const order = mockSalesOrders.find(o => o.id === orderId || o.orderNumber === orderId)
  if (order) {
    handleClear()
    setSelectedSalesOrder(order)
    setDetailType('sales')
  }
}
```

### UnifiedSearch Props

```typescript
interface UnifiedSearchProps {
  onShipmentSelect?: (shipmentId: string) => void
  onPOSelect?: (poId: string) => void           // 新增
  onSalesOrderSelect?: (orderId: string) => void // 新增
}
```

### 地图组件调用

```typescript
<UnifiedSearch 
  onShipmentSelect={handleShipmentSelect}
  onPOSelect={handlePOSelect}
  onSalesOrderSelect={handleSalesOrderSelect}
/>
```

---

## 🎨 UI 详情框设计

### PO 详情框字段

```typescript
// 基本信息
- PO Number
- Product Name
- Status Badge (Shipped/Confirmed/Ready)

// 详细信息 (Grid 2列)
- Supplier
- Quantity
- Unit Price
- Total Value (绿色加粗)
- Order Date
- ETA

// Timeline (如果有)
- Status progression with dots

// 操作按钮
- "View Full PO Details" → 跳转 /pos/:id
```

### Sales Order 详情框字段

```typescript
// 基本信息
- Order Number
- Product Name
- Status Badge + Platform Badge

// 详细信息 (Grid 2列)
- SKU (monospace font)
- Quantity
- Unit Price
- Total Amount (橙色加粗)
- Fulfillment Method (FBA/FBM/Dropship)
- Platform
- Order Date
- Expected Ship Date

// Customer Info (如果有)
- Customer Name
- Shipping Address

// Tracking (如果有)
- Tracking Number (monospace)

// 操作按钮
- "View in Marketplace" → 跳转 /marketplace
```

---

## 🔄 完整交互流程

### 流程 1: PO 地图显示

```
1. 用户点击搜索框
2. 切换到 "Purchase Orders" Tab
3. 看到 "PO-2024-001"
4. 点击 🗺️ 按钮
   ↓
5. 搜索框自动关闭
6. 地图左上角弹出 PO 详情框
7. 显示 Supplier、Quantity、Value 等
8. 可以点击 "View Full PO Details" 跳转
```

### 流程 2: Sales Order 地图显示

```
1. 用户点击搜索框
2. 切换到 "Sales Orders" Tab
3. 看到 "AMZ-US-123456"
4. 点击 🗺️ 按钮
   ↓
5. 搜索框自动关闭
6. 地图左上角弹出 Sales Order 详情框
7. 显示 SKU、Platform、Amount 等
8. 可以点击 "View in Marketplace" 跳转
```

### 流程 3: 详情框切换

```
1. 在地图上显示 Shipment 详情框
2. 点击搜索框 → 选择一个 PO → 点击 🗺️
   ↓
3. Shipment 详情框自动关闭
4. PO 详情框显示
5. 只显示一个详情框（互斥）
```

### 流程 4: 直接跳转

```
1. 在搜索框中看到 PO/Sales Order
2. 点击 ↗️ 按钮（不点 🗺️）
   ↓
3. 直接跳转到对应的详情页
4. 搜索框关闭
5. 不显示地图详情框
```

---

## 🧪 测试指南

### 测试 1: PO 地图显示

**步骤**：
1. 访问 http://localhost:5173
2. 点击地图上方搜索框
3. 切换到 "Purchase Orders" Tab
4. 看到 PO 列表
5. 点击任一 PO 的 🗺️ 按钮
6. 验证地图左上角弹出 PO 详情框
7. 验证显示 Supplier、Quantity、Value
8. 点击 "View Full PO Details"
9. 验证跳转到 /pos/:id

**预期结果**：
- ✅ 详情框正确显示
- ✅ 所有字段正确渲染
- ✅ Timeline 显示（如果有）
- ✅ 跳转按钮工作正常

### 测试 2: Sales Order 地图显示

**步骤**：
1. 点击搜索框
2. 切换到 "Sales Orders" Tab
3. 看到 Sales Order 列表
4. 点击任一订单的 🗺️ 按钮
5. 验证地图弹出 Sales Order 详情框
6. 验证显示 SKU、Platform、Amount
7. 验证 Customer Info（如果有）
8. 验证 Tracking Number（如果有）
9. 点击 "View in Marketplace"
10. 验证跳转到 /marketplace

**预期结果**：
- ✅ 详情框正确显示
- ✅ Platform Badge 正确颜色
- ✅ Customer 信息显示
- ✅ Tracking 信息显示
- ✅ 跳转按钮工作正常

### 测试 3: 详情框互斥

**步骤**：
1. 先显示 Shipment 详情框
2. 再点击 PO 的 🗺️ 按钮
3. 验证 Shipment 详情框消失
4. 验证 PO 详情框显示
5. 再点击 Sales Order 的 🗺️ 按钮
6. 验证 PO 详情框消失
7. 验证 Sales Order 详情框显示

**预期结果**：
- ✅ 同时只显示一个详情框
- ✅ 切换平滑无闪烁
- ✅ 关闭按钮正常工作

### 测试 4: 直接跳转

**步骤**：
1. 在 PO Tab 点击 ↗️ 按钮
2. 验证跳转到 PO 详情页
3. 返回，在 Sales Tab 点击 ↗️ 按钮
4. 验证跳转到 Marketplace

**预期结果**：
- ✅ 直接跳转，不显示地图详情框
- ✅ 搜索框关闭
- ✅ URL 正确更新

---

## 📊 数据来源

### PO 数据
```typescript
import { mockPOs } from '@/data/mockData'

// 支持的字段
interface PO {
  id: string
  poNumber: string
  product?: string
  supplier: string
  quantity: number
  unitPrice: number
  totalValue: number
  status: 'Draft' | 'Confirmed' | 'Shipped' | 'Ready'
  orderDate: string
  eta: string
  timeline?: TimelineEvent[]
}
```

### Sales Order 数据
```typescript
import { mockSalesOrders } from '@/data/mockDataExtended'

// 支持的字段
interface SalesOrder {
  id: string
  orderNumber: string
  platform: 'Amazon US' | 'Amazon EU' | 'Shopify' | 'eBay' | 'Walmart'
  sku: string
  productName: string
  quantity: number
  unitPrice: number
  totalAmount: number
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered'
  orderDate: string
  expectedShipDate: string
  trackingNumber?: string
  customer?: {
    name: string
    address: string
  }
  fulfillmentMethod: 'FBA' | 'FBM' | 'Dropship'
}
```

---

## 🎨 视觉设计

### 颜色方案

| 类型 | 主色 | Badge 颜色 | 按钮颜色 |
|-----|------|-----------|---------|
| **Shipment** | 蓝色 #3b82f6 | 蓝/红/绿 | 蓝色 |
| **PO** | 绿色 #10b981 | 绿/蓝/黄 | 绿色 |
| **Sales Order** | 橙色 #f97316 | 蓝/黄/绿 | 橙色 |

### 图标设计

- **Shipment**: `<Ship />` 蓝色
- **PO**: `<Package />` 绿色
- **Sales Order**: `<ShoppingCart />` 橙色
- **地图按钮**: `<MapPin />` 紫色
- **跳转按钮**: `<ExternalLink />` 蓝色
- **关闭按钮**: `<X />` 灰色

---

## 📝 更新文件列表

### 核心文件
- ✅ `src/components/ShipmentMap.tsx`
  - 添加 PO 和 Sales Order 状态
  - 添加处理函数
  - 添加 PO 详情框 UI
  - 添加 Sales Order 详情框 UI
  - 更新 UnifiedSearch 调用

- ✅ `src/components/UnifiedSearch.tsx`
  - 添加 onPOSelect 和 onSalesOrderSelect props
  - 在 PO 列表项添加 🗺️ 按钮
  - 在 Sales Order 列表项添加 🗺️ 按钮
  - 连接回调函数

### 文档
- ✅ `PO_SALES_ORDER_MAP_INTEGRATION.md` - 本文档

---

## ✅ 功能清单

### 搜索框功能
- [x] PO 列表添加 🗺️ 地图按钮
- [x] PO 列表保留 ↗️ 跳转按钮
- [x] Sales Order 列表添加 🗺️ 地图按钮
- [x] Sales Order 列表保留 ↗️ 跳转按钮
- [x] 点击地图按钮关闭搜索框
- [x] 点击跳转按钮关闭搜索框

### 地图详情框
- [x] PO 详情框 UI
- [x] Sales Order 详情框 UI
- [x] 详情框位置（左上角）
- [x] 详情框可滚动
- [x] 关闭按钮
- [x] 跳转按钮（详情框内）
- [x] 详情框互斥显示

### 数据处理
- [x] handlePOSelect 函数
- [x] handleSalesOrderSelect 函数
- [x] PO 查找逻辑（id 或 poNumber）
- [x] Sales Order 查找逻辑（id 或 orderNumber）
- [x] 清除其他详情框

### UI 细节
- [x] PO 详情框字段完整
- [x] Sales Order 详情框字段完整
- [x] Timeline 显示（PO）
- [x] Customer 信息显示（Sales Order）
- [x] Tracking 信息显示（Sales Order）
- [x] Badge 颜色正确
- [x] 字体和间距统一

---

## 🎉 总结

成功实现了 **PO 和 Sales Order 的 GIS 地图集成**！

### 主要成果

1. ✨ **统一交互模式** - Shipment/PO/Sales Order 都支持地图显示
2. 🗺️ **地图详情框** - 在地图上直接查看详细信息
3. 🔗 **灵活导航** - 可以选择地图查看或跳转详情页
4. 📋 **完整信息** - 详情框包含所有关键字段
5. 🎨 **视觉统一** - 保持一致的设计风格

### 用户体验

- ✨ **快速查看** - 无需跳转即可查看 PO/Sales Order 详情
- 🎯 **精准定位** - 在地图上直观展示
- 🔄 **灵活切换** - 可以在不同类型间快速切换
- 📋 **信息全面** - Timeline、Customer、Tracking 等完整展示

### 代码质量

- ✅ 无 TypeScript 错误
- ✅ 无 ESLint 警告
- ✅ 组件化设计
- ✅ 代码复用性高

---

**🚀 立即体验**: http://localhost:5173

**快速测试**:
1. 搜索框 → PO Tab → 点击 🗺️ → 地图弹出 PO 详情框
2. 搜索框 → Sales Orders Tab → 点击 🗺️ → 地图弹出订单详情框
3. 点击详情框内的跳转按钮 → 跳转到对应页面

