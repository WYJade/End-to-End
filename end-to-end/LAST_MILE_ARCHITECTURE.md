# Last Mile 模块架构图解 🏗️

## 📐 系统架构全景图

```
┌─────────────────────────────────────────────────────────────────────┐
│                     Supply Chain Portal                             │
│                  (整体应用框架)                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────┬─────────────────────────────────────────────┐     │
│  │             │                                             │     │
│  │   主导航    │          内容区域                            │     │
│  │   菜单      │                                             │     │
│  │             │   ┌──────────────────────────────────┐      │     │
│  │  Dashboard  │   │                                  │      │     │
│  │  PO         │   │    Last Mile Deliveries          │      │     │
│  │  Freight    │   │    ← 当前页面                    │      │     │
│  │  Customs    │   │                                  │      │     │
│  │  Warehouse  │   └──────────────────────────────────┘      │     │
│  │  LTL/FTL    │                                             │     │
│  │► Last Mile◄─┼───────────────────────────────────────────►│     │
│  │  Finance    │                                             │     │
│  │             │                                             │     │
│  └─────────────┴─────────────────────────────────────────────┘     │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🎯 Last Mile 页面架构

### 布局结构

```
┌───────────────────────────────────────────────────────────────────┐
│  LastMileDeliveries (页面容器)                                    │
│  className="h-full w-full flex"                                   │
│                                                                   │
│  ┌────────────────┬──────────────────────────────────────────┐   │
│  │                │                                          │   │
│  │  ViewSwitcher  │  内容区域                                 │   │
│  │  (56px 宽)     │  className="flex-1 flex flex-col"        │   │
│  │                │                                          │   │
│  │  ┌──────┐      │  ┌────────────────────────────────────┐  │   │
│  │  │ 🗺️  │      │  │                                    │  │   │
│  │  │ Map  │      │  │  LastMileMapView                   │  │   │
│  │  └──────┘      │  │  或                                │  │   │
│  │                │  │  LastMileListView                  │  │   │
│  │  ┌──────┐      │  │                                    │  │   │
│  │  │ 📋  │      │  │  (根据 viewMode 条件渲染)           │  │   │
│  │  │ List │      │  │                                    │  │   │
│  │  └──────┘      │  └────────────────────────────────────┘  │   │
│  │                │                                          │   │
│  │  ┌──────┐      │                                          │   │
│  │  │ 📅  │      │                                          │   │
│  │  │ Cal  │      │                                          │   │
│  │  └──────┘      │                                          │   │
│  │  (disabled)    │                                          │   │
│  │                │                                          │   │
│  │  ┌──────┐      │                                          │   │
│  │  │ 📊  │      │                                          │   │
│  │  │Report│      │                                          │   │
│  │  └──────┘      │                                          │   │
│  │  (disabled)    │                                          │   │
│  │                │                                          │   │
│  └────────────────┴──────────────────────────────────────────┘   │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

---

## 🔄 数据流架构

### 完整数据流图

```
┌─────────────────────────────────────────────────────────────────┐
│  Mock Data Source                                               │
│  (src/data/mockOutbound.ts)                                    │
│                                                                 │
│  mockLastMileDeliveries: LastMileDelivery[]                    │
│  [                                                              │
│    { id: 'LM-001', carrier: 'UPS', ... },      ← 5条配送数据   │
│    { id: 'LM-002', carrier: 'FedEx', ... },                    │
│    ...                                                          │
│  ]                                                              │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                              ↓ import
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  LastMileDeliveries (页面组件)                                  │
│  职责: 状态管理、数据筛选、统计计算                              │
│                                                                 │
│  ┌───────────────────────────────────────────────────────┐     │
│  │  State (状态)                                         │     │
│  │  ├─ viewMode: 'map' | 'list'                         │     │
│  │  ├─ filterStatus: 'all' | Status                     │     │
│  │  ├─ filterCarrier: 'all' | string                    │     │
│  │  └─ selectedDelivery: Delivery | null                │     │
│  └───────────────────────────────────────────────────────┘     │
│                              ↓                                  │
│  ┌───────────────────────────────────────────────────────┐     │
│  │  Computed Data (useMemo)                             │     │
│  │                                                       │     │
│  │  filteredDeliveries = useMemo(() => {                │     │
│  │    let result = mockLastMileDeliveries               │     │
│  │    if (filterStatus !== 'all')                       │     │
│  │      result = result.filter(...)                     │     │
│  │    if (filterCarrier !== 'all')                      │     │
│  │      result = result.filter(...)                     │     │
│  │    return result                                      │     │
│  │  }, [filterStatus, filterCarrier])                   │     │
│  │                                                       │     │
│  │  stats = useMemo(() => ({                            │     │
│  │    total: filteredDeliveries.length,                 │     │
│  │    pending: filteredDeliveries.filter(...).length,   │     │
│  │    inTransit: filteredDeliveries.filter(...).length, │     │
│  │    ...                                                │     │
│  │    carrierStats: { ... }                             │     │
│  │  }), [filteredDeliveries])                           │     │
│  │                                                       │     │
│  │  carriers = useMemo(() => [...], [])                 │     │
│  └───────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────┘
        ↓                                   ↓
        ↓ Props                             ↓ Props
        ↓                                   ↓
┌───────────────────┐            ┌──────────────────────┐
│  ViewSwitcher     │            │  LastMileMapView     │
│                   │            │  或                  │
│  接收:            │            │  LastMileListView    │
│  - currentView    │            │                      │
│  - availableViews │            │  接收:               │
│                   │            │  - deliveries        │
│  发送:            │            │  - stats             │
│  - onViewChange() │            │  - carriers          │
│                   │            │  - filterStatus      │
└───────────────────┘            │  - filterCarrier     │
                                 │  - selectedDelivery  │
                                 │                      │
                                 │  发送:               │
                                 │  - onFilterChange()  │
                                 │  - onDeliverySelect()│
                                 └──────────────────────┘
                                           ↓
                                           ↓ User Action
                                           ↓
                                 ┌──────────────────────┐
                                 │  用户交互             │
                                 │  - 点击筛选按钮       │
                                 │  - 点击地图标记       │
                                 │  - 点击卡片          │
                                 └──────────────────────┘
                                           ↓
                                           ↓ Callback
                                           ↓
                                 ┌──────────────────────┐
                                 │  状态更新            │
                                 │  setFilterStatus()   │
                                 │  setFilterCarrier()  │
                                 │  setSelectedDelivery()│
                                 └──────────────────────┘
                                           ↓
                                           ↓ Re-render
                                           ↓
                      (回到页面组件，触发 useMemo 重新计算)
```

---

## 🧩 组件层级树

```
LastMileDeliveries (页面组件)
├── ViewSwitcher (视图切换器)
│   ├── button (Map - enabled)
│   ├── button (List - enabled)
│   ├── button (Calendar - disabled)
│   └── button (Report - disabled)
│
└── div (内容区域)
    ├── LastMileMapView (条件渲染: viewMode === 'map')
    │   ├── div (标题卡片)
    │   │   ├── h2 "Last Mile Deliveries"
    │   │   └── p "X of Y deliveries"
    │   │
    │   ├── div (承运商筛选器)
    │   │   ├── button "UPS"
    │   │   ├── button "FedEx"
    │   │   ├── button "Amazon"
    │   │   └── ...
    │   │
    │   ├── div (状态筛选器)
    │   │   ├── button "Pending"
    │   │   ├── button "In Transit"
    │   │   ├── button "Out for Delivery"
    │   │   └── button "Delivered"
    │   │
    │   ├── ComposableMap (地图容器)
    │   │   └── ZoomableGroup (缩放组)
    │   │       ├── Geographies (地理数据)
    │   │       │   └── Geography (地图底图)
    │   │       │
    │   │       ├── deliveries.map() (配送标记)
    │   │       │   ├── Line (路线)
    │   │       │   └── Marker (标记)
    │   │       │       └── MapPin icon
    │   │       │
    │   │       └── Tooltip (悬停提示)
    │   │
    │   ├── LastMilePanel (详情面板)
    │   │   └── Card (卡片)
    │   │       ├── 配送 ID
    │   │       ├── 承运商
    │   │       ├── 状态
    │   │       ├── 跟踪号
    │   │       ├── 客户信息
    │   │       └── 配送地址
    │   │
    │   └── div (图例)
    │       ├── "Pending" (黄色)
    │       ├── "In Transit" (蓝色)
    │       ├── "Out for Delivery" (绿色脉冲)
    │       └── "Delivered" (绿色)
    │
    └── LastMileListView (条件渲染: viewMode === 'list')
        ├── div (标题和统计)
        │   ├── h2 "Last Mile Deliveries"
        │   └── p "Showing X of Y deliveries"
        │
        ├── div (承运商筛选器)
        │   ├── button "All"
        │   ├── button "UPS"
        │   ├── button "FedEx"
        │   └── ...
        │
        ├── div (状态筛选器)
        │   ├── button "All"
        │   ├── button "Pending"
        │   ├── button "In Transit"
        │   └── ...
        │
        └── div (响应式网格)
            └── deliveries.map() (配送卡片)
                └── Card (卡片)
                    ├── 配送 ID
                    ├── Badge (承运商)
                    ├── Badge (状态)
                    ├── 跟踪号
                    ├── 客户信息
                    ├── 配送地址
                    ├── 预计到达时间
                    └── 包裹数量
```

---

## 🎨 视觉层级和 Z-Index

```
z-index 层级图 (从高到低)
═════════════════════════════════

z-30: Tooltip (最高层)
      └─ 鼠标悬停时显示
      └─ 必须在所有内容之上

z-20: 选中的详情面板
      └─ LastMilePanel (选中时)
      └─ 高亮边框和阴影

z-10: 固定 UI 元素
      ├─ 标题卡片
      ├─ 筛选按钮组
      ├─ 图例
      └─ ViewSwitcher

z-0:  地图底层
      ├─ ComposableMap
      ├─ Geography
      └─ 背景
```

---

## 📊 状态机图

### viewMode 状态转换

```
          ┌─────────────┐
          │  Initial    │
          │ (default)   │
          └──────┬──────┘
                 ↓
          ┌─────────────┐
     ┌───►│  'map'      │◄───┐
     │    │ (Map View)  │    │
     │    └──────┬──────┘    │
     │           │           │
     │           │ onClick   │ onClick
     │  onClick  │ List      │ Map
     │  Map      ↓           │
     │    ┌─────────────┐    │
     │    │  'list'     │────┘
     │    │ (List View) │
     │    └──────┬──────┘
     │           │
     └───────────┘
```

### filterStatus 状态转换

```
  ┌─────────────────────────────────────────────┐
  │              'all' (默认)                    │
  └───┬────┬────┬──────┬───────────┬────────────┘
      │    │    │      │           │
      ↓    ↓    ↓      ↓           ↓
   ┌────┐ │  ┌────┐  ┌────┐     ┌────┐
   │Pend│ │  │Tran│  │Out │     │Deli│
   │ing │ │  │sit │  │Delv│     │verd│
   └─┬──┘ │  └─┬──┘  └─┬──┘     └─┬──┘
     │    │    │       │           │
     └────┴────┴───────┴───────────┘
              ↓ (再次点击)
         ┌─────────────┐
         │   'all'     │
         │  (取消筛选)  │
         └─────────────┘
```

### filterCarrier 状态转换

```
  ┌──────────────────────────────────────────────┐
  │               'all' (默认)                    │
  └───┬────┬────┬────┬────┬───────────┬─────────┘
      │    │    │    │    │           │
      ↓    ↓    ↓    ↓    ↓           ↓
   ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐   ┌───┐
   │UPS│ │Fed│ │Amz│ │USP│ │DHL│   │...│
   └─┬─┘ └─┬─┘ └─┬─┘ └─┬─┘ └─┬─┘   └─┬─┘
     │     │     │     │     │        │
     └─────┴─────┴─────┴─────┴────────┘
                 ↓ (再次点击)
            ┌─────────────┐
            │   'all'     │
            │  (取消筛选)  │
            └─────────────┘
```

---

## 🔁 事件流图

### 筛选事件流

```
用户操作
  ↓
点击筛选按钮 (如: UPS)
  ↓
触发 onClick 事件
  ↓
调用 onFilterCarrierChange('UPS')
  ↓
执行回调函数
  ↓
setFilterCarrier('UPS')
  ↓
更新 filterCarrier 状态
  ↓
触发组件重新渲染
  ↓
useMemo 检测依赖变化
  ↓
重新计算 filteredDeliveries
  ↓
重新计算 stats
  ↓
传递新的 props 给子组件
  ↓
LastMileMapView 或 LastMileListView 重新渲染
  ↓
显示筛选后的结果
  ↓
用户看到更新后的界面
```

### 视图切换事件流

```
用户操作
  ↓
点击 ViewSwitcher 按钮 (如: List)
  ↓
触发 onClick 事件
  ↓
调用 onViewChange('list')
  ↓
执行回调函数
  ↓
setViewMode('list')
  ↓
更新 viewMode 状态
  ↓
触发组件重新渲染
  ↓
条件渲染逻辑判断
  ↓
viewMode === 'list' ? true
  ↓
卸载 LastMileMapView
  ↓
挂载 LastMileListView
  ↓
渲染列表视图
  ↓
用户看到列表界面
```

---

## 🧠 性能优化架构

### useMemo 依赖图

```
mockLastMileDeliveries (原始数据 - 不变)
  ↓
  ↓ 依赖: [filterStatus, filterCarrier]
  ↓
filteredDeliveries ← useMemo
  │
  │ 只在 filterStatus 或 filterCarrier 变化时重新计算
  │
  ↓ 依赖: [filteredDeliveries]
  ↓
stats ← useMemo
  │
  │ 只在 filteredDeliveries 变化时重新计算
  │
  └─► 传递给子组件

carriers ← useMemo
  │
  │ 依赖: [] (空数组，只计算一次)
  │
  └─► 传递给子组件
```

### 渲染优化流程

```
┌─────────────────────────────────────┐
│  初始渲染                            │
│  - 所有组件首次渲染                  │
│  - useMemo 首次计算                  │
└─────────────────────────────────────┘
             ↓
┌─────────────────────────────────────┐
│  用户点击筛选按钮                    │
│  - 只更新 filterStatus 状态          │
└─────────────────────────────────────┘
             ↓
┌─────────────────────────────────────┐
│  组件重新渲染                        │
│  - LastMileDeliveries 重新渲染       │
│  - ViewSwitcher 跳过 (props 未变)   │
│  - LastMileMapView 重新渲染          │
└─────────────────────────────────────┘
             ↓
┌─────────────────────────────────────┐
│  useMemo 检查依赖                    │
│  - filteredDeliveries: 重新计算 ✓   │
│  - stats: 重新计算 ✓                │
│  - carriers: 跳过 (依赖未变) ✗      │
└─────────────────────────────────────┘
             ↓
┌─────────────────────────────────────┐
│  只更新必要的 DOM                    │
│  - 地图标记数量变化                  │
│  - 统计数字更新                      │
│  - 其他部分保持不变                  │
└─────────────────────────────────────┘
```

---

## 🗂️ 文件依赖图

```
src/pages/LastMileDeliveries.tsx
  ├─ import React, { useState, useMemo }
  ├─ import { ViewSwitcher, ViewMode } from '@/components/ViewSwitcher'
  ├─ import { LastMileMapView } from '@/components/LastMileMapView'
  ├─ import { LastMileListView } from '@/components/LastMileListView'
  ├─ import { mockLastMileDeliveries } from '@/data/mockOutbound'
  └─ import { LastMileDelivery, OutboundShipmentStatus } from '@/types/outbound'

src/components/LastMileMapView.tsx
  ├─ import React, { useState }
  ├─ import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup, Line }
  │    from 'react-simple-maps'
  ├─ import { Package, Truck, MapPin } from 'lucide-react'
  ├─ import { LastMileDelivery, OutboundShipmentStatus } from '@/types/outbound'
  └─ import { LastMilePanel } from './LastMilePanel'

src/components/LastMileListView.tsx
  ├─ import React
  ├─ import { Truck, MapPin, Calendar, Package, User, TrendingUp }
  │    from 'lucide-react'
  ├─ import { Card, CardContent } from '@/components/ui/Card'
  ├─ import { Badge } from '@/components/ui/Badge'
  ├─ import { LastMileDelivery, OutboundShipmentStatus } from '@/types/outbound'
  └─ import { formatDate } from '@/lib/utils'

src/App.tsx
  ├─ import { LastMileDeliveries } from './pages/LastMileDeliveries'
  └─ <Route path="/outbound/last-mile" element={<LastMileDeliveries />} />

src/components/layout/Layout.tsx
  ├─ import { MapPin } from 'lucide-react'
  └─ { name: 'Last Mile', href: '/outbound/last-mile', icon: MapPin }
```

---

## 🎯 设计模式

### 1. Container/Presenter 模式

```
LastMileDeliveries (Container)
  ├─ 负责: 状态管理、数据处理、业务逻辑
  └─ 传递数据和回调给 Presenter

LastMileMapView / LastMileListView (Presenter)
  ├─ 负责: UI 渲染、用户交互
  └─ 通过 props 接收数据，通过回调通知父组件
```

### 2. 单一数据源模式

```
所有状态集中在 LastMileDeliveries
  ├─ viewMode
  ├─ filterStatus
  ├─ filterCarrier
  └─ selectedDelivery

子组件只通过 props 获取状态
子组件通过回调函数请求状态变更
```

### 3. 计算属性模式（useMemo）

```
原始数据 → 筛选逻辑 → 缓存结果
  ↓          ↓          ↓
mock     useMemo    filtered
Data                 Deliveries

filtered → 统计逻辑 → 缓存结果
Deliveries    ↓         ↓
          useMemo     stats
```

---

## 🚀 部署架构

### 开发环境

```
┌────────────────────┐
│  Vite Dev Server   │
│  Port: 5173        │
│                    │
│  Hot Module        │
│  Replacement (HMR) │
└────────────────────┘
         ↓
┌────────────────────┐
│  浏览器             │
│  http://localhost: │
│  5173/outbound/    │
│  last-mile         │
└────────────────────┘
```

### 生产环境

```
┌────────────────────┐
│  Build Process     │
│  (npm run build)   │
│                    │
│  ├─ TypeScript ─►  │
│  ├─ Vite ──────►   │
│  └─ Tailwind ──►   │
└────────────────────┘
         ↓
┌────────────────────┐
│  dist/             │
│  ├─ index.html     │
│  ├─ assets/        │
│  │   ├─ *.js       │
│  │   └─ *.css      │
│  └─ ...            │
└────────────────────┘
         ↓
┌────────────────────┐
│  Web Server        │
│  (Nginx/Apache)    │
└────────────────────┘
         ↓
┌────────────────────┐
│  用户浏览器         │
└────────────────────┘
```

---

## 📊 数据模型

### LastMileDelivery 类型

```typescript
interface LastMileDelivery {
  id: string                    // 唯一标识
  trackingNumber: string        // 跟踪号
  carrier: string               // 承运商
  status: OutboundShipmentStatus // 状态
  customerName: string          // 客户名
  deliveryAddress: string       // 配送地址
  estimatedDelivery: string     // 预计到达时间
  coordinates: [number, number] // 经纬度
  packages: number              // 包裹数量
  notes?: string                // 备注
}
```

### Stats 类型

```typescript
interface Stats {
  total: number                 // 总数
  pending: number              // 待处理
  inTransit: number            // 运输中
  outForDelivery: number       // 配送中
  delivered: number            // 已送达
  carrierStats: {
    [carrier: string]: number  // 各承运商数量
  }
}
```

---

## 🎉 总结

这个架构设计：

✅ **清晰的层次结构**
- 页面 → 视图切换器 → 视图组件

✅ **单向数据流**
- 数据从上到下，事件从下到上

✅ **性能优化**
- useMemo 缓存计算结果
- 条件渲染减少不必要的组件

✅ **可维护性**
- 职责清晰
- 组件独立
- 易于测试

✅ **可扩展性**
- 易于添加新视图
- 易于添加新筛选器
- 易于修改样式

---

**架构设计完成！** 🏗️✨

