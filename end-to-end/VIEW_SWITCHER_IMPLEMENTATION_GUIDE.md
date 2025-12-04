# 视图切换器实施指南

## 📋 概述

通用的左侧视图切换器组件 `ViewSwitcher` 已创建，支持 Map、List、Calendar、Report 四种视图模式。本指南说明如何将视图切换器应用到各个模块。

## 🎯 支持的视图类型

- **Map** - 地图视图
- **List** - 列表视图
- **Calendar** - 日历视图
- **Report** - 报表视图

## 📦 组件使用

### 导入组件

```tsx
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
```

### 基本用法

```tsx
const [viewMode, setViewMode] = useState<ViewMode>('map')
const availableViews: ViewMode[] = ['map', 'list'] // 定义该模块支持的视图

return (
  <div className="h-full flex">
    {/* 左侧视图切换器 */}
    <ViewSwitcher
      currentView={viewMode}
      availableViews={availableViews}
      onViewChange={setViewMode}
    />
    
    {/* 右侧内容区 */}
    <div className="flex-1 flex flex-col">
      {/* 内容 */}
    </div>
  </div>
)
```

## 📝 各模块视图支持配置

### 已实现的模块

#### 1. Sales Orders (`SalesOrders.tsx`)
- **支持视图**: `['map', 'list']`
- **默认视图**: `map`
- **状态**: ✅ 已实现

#### 2. Appointments (`Appointments.tsx`)
- **支持视图**: `['map', 'calendar', 'list']`
- **默认视图**: `calendar`
- **状态**: ✅ 已实现

### 待实现的模块

#### 3. Purchase Orders (`POList.tsx`)
- **建议支持视图**: `['map', 'list']`
- **默认视图**: `list`
- **状态**: ⏳ 待实现

#### 4. Shipments (`ShipmentList.tsx`)
- **建议支持视图**: `['map', 'list']`
- **默认视图**: `list`
- **状态**: ⏳ 待实现

#### 5. Inbound Plans (`InboundPlans.tsx`)
- **建议支持视图**: `['map', 'list']`
- **默认视图**: `map`
- **状态**: ⏳ 待实现

#### 6. Outbound Plans (`OutboundPlans.tsx`)
- **建议支持视图**: `['map', 'list']`
- **默认视图**: `map`
- **状态**: ⏳ 待实现

#### 7. Exceptions (`ExceptionDashboard.tsx`)
- **建议支持视图**: `['list', 'report']`
- **默认视图**: `list`
- **状态**: ⏳ 待实现

#### 8. Warehouse (`Warehouse.tsx`)
- **建议支持视图**: `['map', 'list']`
- **默认视图**: `map`
- **状态**: ⏳ 待实现

## 🔧 实施步骤

### Step 1: 更新页面布局

将页面布局改为左侧图标栏 + 右侧内容区的结构：

```tsx
// 之前
<div className="h-full flex flex-col">
  {/* 内容 */}
</div>

// 之后
<div className="h-full flex">
  <ViewSwitcher ... />
  <div className="flex-1 flex flex-col">
    {/* 内容 */}
  </div>
</div>
```

### Step 2: 定义支持的视图

```tsx
const [viewMode, setViewMode] = useState<ViewMode>('map')
const availableViews: ViewMode[] = ['map', 'list'] // 根据模块功能定义
```

### Step 3: 实现视图渲染逻辑

```tsx
{viewMode === 'map' && (
  <div className="h-full">
    <MapViewComponent data={data} />
  </div>
)}
{viewMode === 'list' && (
  <div className="h-full overflow-auto">
    <ListViewComponent data={data} />
  </div>
)}
{viewMode === 'calendar' && availableViews.includes('calendar') && (
  <div className="h-full overflow-auto">
    <CalendarViewComponent data={data} />
  </div>
)}
{viewMode === 'report' && availableViews.includes('report') && (
  <div className="h-full overflow-auto">
    <ReportViewComponent data={data} />
  </div>
)}
```

### Step 4: 移除旧的视图切换器

如果页面顶部有旧的视图切换按钮，需要移除：

```tsx
// 移除这部分
<div className="flex items-center gap-2">
  <button onClick={() => setViewMode('map')}>Map</button>
  <button onClick={() => setViewMode('list')}>List</button>
</div>
```

## 🎨 视图切换器特性

### 激活状态
- 蓝色背景 (`bg-blue-50`)
- 蓝色图标 (`text-blue-600`)
- 左侧蓝色指示条

### 禁用状态
- 灰色图标 (`text-gray-300`)
- 50% 透明度 (`opacity-50`)
- 不可点击 (`cursor-not-allowed`)
- 禁用状态 (`disabled={!isAvailable}`)

### 悬停效果
- 可用视图：背景色变化 (`hover:bg-gray-100`)
- 禁用视图：无悬停效果

## 📋 检查清单

实施视图切换器时，请确保：

- [ ] 导入 `ViewSwitcher` 组件
- [ ] 定义 `viewMode` 状态
- [ ] 定义 `availableViews` 数组
- [ ] 更新页面布局为 `flex` 横向布局
- [ ] 添加 `ViewSwitcher` 组件到左侧
- [ ] 实现所有支持的视图组件
- [ ] 移除旧的视图切换器（如果有）
- [ ] 测试视图切换功能
- [ ] 测试禁用视图的显示

## 🔗 参考实现

- `src/pages/SalesOrders.tsx` - 完整实现示例
- `src/pages/Appointments.tsx` - 包含 Calendar 视图的示例
- `src/components/ViewSwitcher.tsx` - 组件源码

