# 通用视图切换器设计文档

## 📋 设计概述

为 Dashboard 所有模块实现统一的左侧常驻视图切换器，支持 Map、List、Calendar、Report 四种视图模式。不支持的视图显示为灰色且不可点击。

## 🎯 设计目标

1. **统一体验**：所有模块使用相同的视图切换器设计
2. **灵活配置**：每个模块可以配置支持的视图
3. **清晰反馈**：不支持的视图显示为灰色且不可点击
4. **常驻显示**：切换器始终可见，不随内容滚动

## 🎨 UI 设计

### 布局结构

```
┌───┬─────────────────────────────────────┐
│ 📍│  Module Header                      │
│ 📋│  ─────────────────────────────────── │
│ 📅│  Filters & Search                   │
│ 📊│  ─────────────────────────────────── │
│   │                                     │
│   │      Content Area                   │
│   │                                     │
└───┴─────────────────────────────────────┘
```

### 视图图标

1. **Map View（地图视图）**
   - 图标：Map
   - 工具提示：Map View
   - 功能：GIS 地图可视化

2. **List View（列表视图）**
   - 图标：List
   - 工具提示：List View
   - 功能：表格/列表形式展示

3. **Calendar View（日历视图）**
   - 图标：Calendar
   - 工具提示：Calendar View
   - 功能：日历形式展示（按日期）

4. **Report View（报表视图）**
   - 图标：BarChart3
   - 工具提示：Report View
   - 功能：统计报表和图表

### 状态设计

**可用状态（激活）**：
- 背景：`bg-blue-50`
- 图标颜色：`text-blue-600`
- 左侧指示条：蓝色竖线
- 可点击

**可用状态（未激活）**：
- 背景：transparent
- 图标颜色：`text-gray-600`
- 悬停：`hover:bg-gray-100`
- 可点击

**不可用状态**：
- 背景：transparent
- 图标颜色：`text-gray-300`
- 透明度：`opacity-50`
- 光标：`cursor-not-allowed`
- 不可点击
- 工具提示：`(Not Available)`

## 📊 模块视图支持配置

### 各模块支持的视图

| 模块 | Map | List | Calendar | Report |
|------|-----|------|----------|--------|
| Sales Orders | ✅ | ✅ | ❌ | ❌ |
| Appointments | ✅ | ✅ | ✅ | ❌ |
| Purchase Orders | ❌ | ✅ | ❌ | ❌ |
| Shipments | ❌ | ✅ | ❌ | ❌ |
| Inbound Plans | ❌ | ✅ | ❌ | ❌ |
| Outbound Plans | ❌ | ✅ | ❌ | ❌ |
| LTL/FTL | ❌ | ✅ | ❌ | ❌ |
| Last Mile | ❌ | ✅ | ❌ | ❌ |

### 配置示例

```typescript
// Sales Orders
const availableViews: ViewMode[] = ['map', 'list']

// Appointments
const availableViews: ViewMode[] = ['map', 'calendar', 'list']

// PO List
const availableViews: ViewMode[] = ['list']
```

## 🔧 技术实现

### ViewSwitcher 组件

```typescript
export type ViewMode = 'map' | 'list' | 'calendar' | 'report'

export interface ViewSwitcherProps {
  currentView: ViewMode
  availableViews: ViewMode[] // 该模块支持的视图列表
  onViewChange: (view: ViewMode) => void
  className?: string
}
```

### 使用方式

```tsx
<ViewSwitcher
  currentView={viewMode}
  availableViews={availableViews}
  onViewChange={handleViewSwitch}
/>
```

### 视图处理

```tsx
{viewMode === 'map' && <MapView />}
{viewMode === 'list' && <ListView />}
{viewMode === 'calendar' && <CalendarView />}
{viewMode === 'report' && <ReportView />}
```

## 📱 响应式设计

- **桌面端**：左侧图标栏固定显示
- **平板端**：左侧图标栏固定显示
- **移动端**：可以考虑折叠或底部导航栏

## 🎯 实施计划

### Phase 1: 核心组件 ✅
- [x] 创建 ViewSwitcher 组件
- [x] 实现四种视图图标
- [x] 实现可用/不可用状态

### Phase 2: 模块集成 ✅
- [x] Sales Orders 集成
- [x] Appointments 集成
- [x] PO List 集成
- [x] Shipment List 集成
- [x] Inbound Plans 集成
- [x] Outbound Plans 集成

### Phase 3: 视图实现（待完成）
- [ ] 为各模块实现 Map View（如果支持）
- [ ] 为各模块实现 Calendar View（如果支持）
- [ ] 为各模块实现 Report View（如果支持）

## 📋 验收标准

- ✅ ViewSwitcher 组件正常工作
- ✅ 支持的视图可以切换
- ✅ 不支持的视图显示为灰色且不可点击
- ✅ 激活状态有明显的视觉反馈
- ✅ 所有模块都集成了视图切换器
- ✅ 响应式设计正常

## 🔗 参考

- Sales Order 视图切换器设计：`SALES_ORDER_VIEW_SWITCHER_DESIGN.md`
- Appointment 模块设计：`APPOINTMENT_MODULE_DESIGN.md`


