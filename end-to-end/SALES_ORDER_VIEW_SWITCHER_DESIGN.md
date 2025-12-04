# Sales Order 视图切换器设计文档

## 📋 设计概述

在 Sales Order 页面左侧添加一个常驻的垂直图标栏，用于快速切换不同的视图模式。

## 🎯 设计目标

1. **快速切换**：通过左侧图标栏快速切换视图
2. **常驻显示**：图标栏始终可见，不随内容滚动
3. **紧凑设计**：小图标设计，不占用过多空间
4. **清晰反馈**：当前激活的视图有明显的视觉反馈

## 🎨 UI 设计

### 布局结构

```
┌─────────────────────────────────────────┐
│  [图标栏] │  Header + Filters            │
│  [Map]   │  ┌─────────────────────────┐ │
│  [List]  │  │                         │ │
│  [Grid]  │  │      Content Area       │ │
│  [Chart] │  │                         │ │
│          │  │                         │ │
│          │  └─────────────────────────┘ │
└─────────────────────────────────────────┘
```

### 图标栏设计

**位置**：页面左侧，垂直排列
**尺寸**：宽度约 48-56px
**样式**：
- 背景：白色或浅灰色
- 边框：右侧有分隔线
- 圆角：右侧圆角（可选）

**图标按钮**：
- 尺寸：40-44px × 40-44px
- 间距：4-8px
- 图标大小：20-24px
- 激活状态：背景色 + 图标颜色变化
- 悬停效果：背景色变化

### 视图选项

1. **Map View（地图视图）**
   - 图标：Map / Globe
   - 工具提示：Map View
   - 功能：显示订单在地图上的位置

2. **List View（列表视图）**
   - 图标：List / ListBullets
   - 工具提示：List View
   - 功能：表格形式展示订单

3. **Grid View（网格视图）**（可选）
   - 图标：Grid / LayoutGrid
   - 工具提示：Grid View
   - 功能：卡片网格形式展示订单

4. **Chart View（图表视图）**（可选）
   - 图标：BarChart / TrendingUp
   - 工具提示：Chart View
   - 功能：统计图表展示

## 🎨 视觉设计

### 颜色方案

**默认状态**：
- 背景：transparent 或 `bg-gray-50`
- 图标颜色：`text-gray-600`
- 边框：无或 `border-r border-gray-200`

**激活状态**：
- 背景：`bg-blue-50` 或 `bg-blue-100`
- 图标颜色：`text-blue-600`
- 左侧指示条：`border-l-2 border-blue-600`

**悬停状态**：
- 背景：`bg-gray-100`
- 图标颜色：`text-gray-900`

### 尺寸规格

```
图标栏宽度：48-56px
图标按钮：40-44px × 40-44px
图标大小：20-24px
间距：4-8px
内边距：8-12px（整体）
```

## 🔧 技术实现

### 组件结构

```tsx
<div className="flex h-full">
  {/* 左侧图标栏 */}
  <div className="w-14 bg-white border-r border-gray-200 flex flex-col items-center py-2 gap-1">
    <button
      onClick={() => setViewMode('map')}
      className={`
        w-11 h-11 rounded-lg flex items-center justify-center
        transition-colors
        ${viewMode === 'map' 
          ? 'bg-blue-50 text-blue-600 border-l-2 border-blue-600' 
          : 'text-gray-600 hover:bg-gray-100'
        }
      `}
      title="Map View"
    >
      <Map className="w-5 h-5" />
    </button>
    <button
      onClick={() => setViewMode('list')}
      className={`
        w-11 h-11 rounded-lg flex items-center justify-center
        transition-colors
        ${viewMode === 'list' 
          ? 'bg-blue-50 text-blue-600 border-l-2 border-blue-600' 
          : 'text-gray-600 hover:bg-gray-100'
        }
      `}
      title="List View"
    >
      <List className="w-5 h-5" />
    </button>
  </div>
  
  {/* 右侧内容区 */}
  <div className="flex-1">
    {/* Header, Filters, Content */}
  </div>
</div>
```

### 状态管理

```tsx
const [viewMode, setViewMode] = useState<SalesOrderViewMode>('map')
```

### 响应式设计

- **桌面端**：左侧图标栏固定显示
- **平板端**：左侧图标栏固定显示
- **移动端**：可以考虑折叠或底部导航栏

## 📱 交互设计

### 点击交互

1. 点击图标 → 切换视图
2. 当前视图高亮显示
3. 平滑过渡动画

### 悬停交互

1. 鼠标悬停 → 背景色变化
2. 显示工具提示（Tooltip）

### 键盘交互（可选）

- Tab：切换焦点
- Enter/Space：激活当前视图
- 方向键：切换视图

## 🎯 实施计划

### Phase 1: 基础实现
1. 创建左侧图标栏组件
2. 实现 Map 和 List 视图切换
3. 添加激活状态样式

### Phase 2: 增强功能
1. 添加 Tooltip 提示
2. 添加过渡动画
3. 优化响应式设计

### Phase 3: 扩展视图（可选）
1. 添加 Grid View
2. 添加 Chart View
3. 添加更多视图选项

## 📋 验收标准

- ✅ 图标栏固定在左侧
- ✅ 图标清晰可见，大小适中
- ✅ 当前视图有明显的视觉反馈
- ✅ 点击图标可以切换视图
- ✅ 悬停有视觉反馈
- ✅ 工具提示正常显示
- ✅ 响应式设计正常

## 🔗 参考

- Dashboard 侧边栏设计
- Appointment 视图切换设计
- 常见的应用侧边栏设计模式


