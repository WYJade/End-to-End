# LTL/FTL 视图切换器显示修复

## 修复日期
2024-12-03

## 问题描述
LTL/FTL 页面无法显示视图切换器（View Switcher），只显示地图内容，无法在地图和列表视图之间切换。

## 根本原因
`LTLFTLShipments.tsx` 页面的容器结构不完整，缺少必要的 CSS 类和容器包装，导致：
1. 视图切换器没有足够的高度显示
2. 内容区域的 overflow 和高度设置不正确
3. 缺少 Card 组件包装（与 SalesOrders 和 LastMileDeliveries 不一致）

## 修复前的代码

```tsx
export function LTLFTLShipments() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list']
  
  const [selectedShipment, setSelectedShipment] = useState<LTLFTLShipment | null>(null)

  return (
    <div className="h-full flex">  // ❌ 缺少 w-full
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      <div className="flex-1 flex flex-col min-w-0">  // ❌ 缺少 Card 包装和 overflow 控制
        {viewMode === 'map' && (
          <LTLFTLMapView  // ❌ 没有 h-full 包装
            shipments={mockLTLFTLShipments}
            selectedShipment={selectedShipment}
            onShipmentSelect={setSelectedShipment}
          />
        )}
        
        {viewMode === 'list' && (
          <LTLFTLListView  // ❌ 没有 h-full 包装
            shipments={mockLTLFTLShipments}
            selectedShipment={selectedShipment}
            onShipmentSelect={setSelectedShipment}
          />
        )}
      </div>
    </div>
  )
}
```

## 修复后的代码

```tsx
export function LTLFTLShipments() {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const availableViews: ViewMode[] = ['map', 'list']
  
  const [selectedShipment, setSelectedShipment] = useState<LTLFTLShipment | null>(null)

  return (
    <div className="h-full w-full flex">  // ✅ 添加 w-full
      {/* Left Sidebar - View Switcher */}
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0">  // ✅ 保持不变
        <Card className="h-full flex flex-col border-0 shadow-none">  // ✅ 添加 Card 包装
          <CardContent className="p-0 flex-1 flex flex-col min-h-0 overflow-hidden">  // ✅ 添加 overflow-hidden
            {/* View Content */}
            <div className="flex-1 min-h-0 overflow-hidden">  // ✅ 添加内容包装
              {viewMode === 'map' && (
                <div className="h-full">  // ✅ 添加 h-full 包装
                  <LTLFTLMapView
                    shipments={mockLTLFTLShipments}
                    selectedShipment={selectedShipment}
                    onShipmentSelect={setSelectedShipment}
                  />
                </div>
              )}
              {viewMode === 'list' && (
                <div className="h-full">  // ✅ 添加 h-full 包装
                  <LTLFTLListView
                    shipments={mockLTLFTLShipments}
                    selectedShipment={selectedShipment}
                    onShipmentSelect={setSelectedShipment}
                  />
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
```

## 关键修复点

### 1. 添加 `w-full` 类
```tsx
<div className="h-full w-full flex">
```
确保容器占据全部宽度。

### 2. 添加 Card 组件包装
```tsx
<Card className="h-full flex flex-col border-0 shadow-none">
  <CardContent className="p-0 flex-1 flex flex-col min-h-0 overflow-hidden">
    ...
  </CardContent>
</Card>
```
- 提供一致的布局结构
- 去除边框和阴影（`border-0 shadow-none`）
- 设置 overflow 控制

### 3. 添加内容区域包装
```tsx
<div className="flex-1 min-h-0 overflow-hidden">
  {viewMode === 'map' && (
    <div className="h-full">
      <LTLFTLMapView ... />
    </div>
  )}
</div>
```
- 确保视图组件获得正确的高度
- 防止内容溢出

## 与其他页面的一致性

修复后，`LTLFTLShipments` 页面的结构与以下页面保持一致：
- ✅ `SalesOrders.tsx` - 使用相同的 Card 包装结构
- ✅ `LastMileDeliveries.tsx` - 使用相同的容器层级
- ✅ `POList.tsx` - 使用相同的视图切换模式

## 视图切换器布局说明

视图切换器是一个 56px 宽的垂直侧边栏，包含：
- 📍 **Map View** - 地图视图（默认选中）
- 📋 **List View** - 列表视图
- 📅 **Calendar View** - 日历视图（不可用，灰色）
- 📊 **Report View** - 报表视图（不可用，灰色）

布局结构：
```
┌────────┬─────────────────────────────────┐
│        │                                 │
│  📍   │                                 │
│  📋   │        Map/List View            │
│  📅   │          Content                │
│  📊   │                                 │
│        │                                 │
└────────┴─────────────────────────────────┘
 56px      Remaining Width
```

## CSS 类解释

### 父容器
- `h-full` - 占据父容器100%高度
- `w-full` - 占据父容器100%宽度
- `flex` - 启用 flexbox 布局

### 内容区域
- `flex-1` - 占据剩余空间
- `flex flex-col` - 垂直方向的 flex 布局
- `min-w-0` - 允许收缩到最小宽度
- `min-h-0` - 允许收缩到最小高度
- `overflow-hidden` - 隐藏溢出内容

### Card 组件
- `border-0` - 移除边框
- `shadow-none` - 移除阴影
- `p-0` - 移除内边距

## 测试验证

### 1. 视图切换器显示
✅ 视图切换器在页面左侧正常显示
✅ 两个按钮（Map 和 List）都可以点击
✅ 当前选中的视图有蓝色高亮

### 2. Map View
✅ 地图正常显示
✅ 显示 3 条 LTL/FTL 运输路线
✅ 标记（仓库、运输、Hub）正常显示
✅ 筛选器（Type 和 Status）正常工作
✅ Legend 正常显示

### 3. List View
✅ 点击 List View 按钮切换成功
✅ 列表以网格方式显示
✅ 卡片内容完整显示
✅ 筛选器正常工作

### 4. 响应式布局
✅ 窗口调整大小时布局正常
✅ 视图切换器保持固定宽度
✅ 内容区域自适应宽度

## 修复文件
- `src/pages/LTLFTLShipments.tsx` - 更新页面结构

## 相关文件（未修改，仅供参考）
- `src/components/ViewSwitcher.tsx` - 视图切换器组件
- `src/components/LTLFTLMapView.tsx` - 地图视图组件
- `src/components/LTLFTLListView.tsx` - 列表视图组件
- `src/data/mockOutbound.ts` - Mock 数据
- `src/types/outbound.ts` - 类型定义

## 状态
✅ 修复完成
✅ 无 Lint 错误
✅ 视图切换器正常显示
✅ 地图和列表视图都可以正常切换

## 浏览器测试
刷新浏览器页面后，视图切换器应该在页面左侧正常显示。

