# LTL/FTL 模块 - 参考 Location 设计实现

## 实施日期
2024-12-03

## 设计目标
将 LTL/FTL 模块重新设计，参考 `LocationView` 的设计风格，实现：
1. 在页面级别管理筛选状态和数据
2. 使用图标按钮的筛选器（而不是下拉框）
3. 统一的视觉风格和交互体验
4. 在地图上显示实时统计数据

## 参考设计：LocationView

### 核心设计原则
1. **页面管理状态** - 筛选逻辑在页面组件，不在视图组件
2. **Toggle 式筛选器** - 点击按钮在筛选和全部之间切换
3. **视觉统计** - 筛选按钮显示图标 + 数量
4. **固定图例** - 图例始终可见，位于右下角
5. **顶部标题** - 居中显示模块名称和统计信息

## 新架构设计

### 组件职责划分

```
LTLFTLShipments (Page)
├── 管理视图模式 (map / list)
├── 管理筛选状态 (filterType, filterStatus)
├── 筛选数据 (useMemo)
├── 计算统计数据 (stats)
└── 向下传递数据和回调
    ├── LTLFTLMapView
    │   ├── 接收筛选后的数据
    │   ├── 显示筛选按钮（仅 UI，状态由父组件管理）
    │   ├── 显示地图和标记
    │   └── 显示图例
    └── LTLFTLListView
        ├── 接收筛选后的数据
        ├── 显示筛选按钮（仅 UI）
        └── 显示列表卡片
```

## 实现细节

### 1. LTLFTLShipments.tsx (页面组件)

#### 状态管理
```typescript
const [viewMode, setViewMode] = useState<ViewMode>('map')
const [filterType, setFilterType] = useState<'all' | 'LTL' | 'FTL'>('all')
const [filterStatus, setFilterStatus] = useState<'all' | OutboundShipmentStatus>('all')
const [selectedShipment, setSelectedShipment] = useState<LTLFTLShipment | null>(null)
```

#### 数据筛选
```typescript
const filteredShipments = useMemo(() => {
  let result = [...mockLTLFTLShipments]
  
  if (filterType !== 'all') {
    result = result.filter(shipment => shipment.type === filterType)
  }
  
  if (filterStatus !== 'all') {
    result = result.filter(shipment => shipment.status === filterStatus)
  }
  
  return result
}, [filterType, filterStatus])
```

#### 统计数据
```typescript
const stats = {
  total: mockLTLFTLShipments.length,
  ltl: mockLTLFTLShipments.filter(s => s.type === 'LTL').length,
  ftl: mockLTLFTLShipments.filter(s => s.type === 'FTL').length,
  inTransit: mockLTLFTLShipments.filter(s => s.status === 'In Transit').length,
  atHub: mockLTLFTLShipments.filter(s => s.status === 'At Hub').length,
  delivered: mockLTLFTLShipments.filter(s => s.status === 'Delivered').length,
}
```

### 2. LTLFTLMapView.tsx (地图视图)

#### Props 接口
```typescript
interface LTLFTLMapViewProps {
  shipments: LTLFTLShipment[]  // 已筛选的数据
  selectedShipment: LTLFTLShipment | null
  onShipmentSelect: (shipment: LTLFTLShipment | null) => void
  filterType: 'all' | 'LTL' | 'FTL'  // 当前筛选状态（用于 UI）
  onFilterTypeChange: (type: 'all' | 'LTL' | 'FTL') => void
  filterStatus: 'all' | OutboundShipmentStatus
  onFilterStatusChange: (status: 'all' | OutboundShipmentStatus) => void
  stats: { ... }  // 统计数据
}
```

#### 布局结构
```
┌─────────────────────────────────────────────────┐
│           LTL/FTL Shipments                     │  ← 顶部标题（居中）
│           3 of 3 shipments                      │
├─────────────────────────────────────────────────┤
│  [LTL 2] [FTL 1]                               │  ← 类型筛选（右上）
│                                                  │
│                                                  │
│                    地图                          │
│                                                  │
│                                                  │
│                                    [In Transit 2]│  ← 状态筛选（右中）
│                                    [At Hub 1]    │
│                                    [Delivered 0] │
│                                                  │
│  [Shipment Panel]              [Legend]         │  ← 面板和图例
└─────────────────────────────────────────────────┘
```

#### 顶部标题
```tsx
<div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20">
  <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-lg shadow-lg">
    <h2 className="text-xl font-bold text-gray-900">LTL/FTL Shipments</h2>
    <p className="text-sm text-gray-600 mt-1">
      {shipments.length} of {stats.total} shipments
    </p>
  </div>
</div>
```

#### 类型筛选按钮（右上角）
```tsx
<div className="absolute top-4 right-4 z-10 flex gap-2">
  <button
    onClick={() => onFilterTypeChange(filterType === 'LTL' ? 'all' : 'LTL')}
    className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md ${
      filterType === 'LTL' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
    }`}
  >
    <Truck className="w-4 h-4" />
    <span className="text-sm font-medium">LTL</span>
    <span className="text-xs opacity-75">{stats.ltl}</span>
  </button>
  {/* FTL 按钮类似 */}
</div>
```

#### 状态筛选按钮（右侧中部）
```tsx
<div className="absolute bottom-60 right-4 z-10 flex flex-col gap-2">
  <button
    onClick={() => onFilterStatusChange(filterStatus === 'In Transit' ? 'all' : 'In Transit')}
    className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md ${
      filterStatus === 'In Transit' ? 'bg-orange-500 text-white' : 'bg-white'
    }`}
  >
    <div className="w-3 h-3 rounded-full bg-orange-500" />
    <span className="text-sm font-medium">In Transit</span>
    <span className="text-xs opacity-75">{stats.inTransit}</span>
  </button>
  {/* At Hub 和 Delivered 按钮类似 */}
</div>
```

#### 固定图例（右下角）
```tsx
<div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 text-sm">
  <h4 className="font-semibold text-gray-900 mb-3">Legend</h4>
  {/* 图标说明 */}
  {/* 状态颜色说明 */}
  {/* 类型颜色说明 */}
</div>
```

### 3. LTLFTLListView.tsx (列表视图)

#### 顶部筛选栏
```tsx
<div className="mb-6 bg-white rounded-lg shadow-sm p-6">
  <div className="flex items-center justify-between mb-4">
    <div>
      <h2 className="text-2xl font-bold text-gray-900">LTL/FTL Shipments</h2>
      <p className="text-sm text-gray-600 mt-1">
        Showing <span className="font-semibold">{shipments.length}</span> of {stats.total} shipments
      </p>
    </div>
  </div>

  {/* 筛选按钮 */}
  <div className="flex flex-wrap gap-3">
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600 font-medium">Type:</span>
      {(['all', 'LTL', 'FTL'] as const).map((type) => (
        <button
          key={type}
          onClick={() => onFilterTypeChange(type)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
            filterType === type ? 'bg-blue-600 text-white' : 'bg-gray-100'
          }`}
        >
          {type === 'all' ? 'All' : type}
          <span className="ml-1.5 opacity-75">
            ({type === 'all' ? stats.total : type === 'LTL' ? stats.ltl : stats.ftl})
          </span>
        </button>
      ))}
    </div>
    {/* 状态筛选类似 */}
  </div>
</div>
```

#### 响应式网格布局
```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
  {shipments.map((shipment) => (
    <Card key={shipment.id} ...>
      {/* 卡片内容 */}
    </Card>
  ))}
</div>
```

## 设计特点

### 1. Toggle 式筛选器
- **行为**：点击已选中的筛选器 → 返回 'all'
- **优点**：快速切换，不需要额外的"清除"按钮
- **实现**：
  ```typescript
  onClick={() => onFilterTypeChange(filterType === 'LTL' ? 'all' : 'LTL')}
  ```

### 2. 统计数据显示
- **位置**：筛选按钮上显示数量
- **格式**：`LTL 2`、`In Transit 2`
- **更新**：基于原始数据实时计算（不是筛选后的）

### 3. 视觉一致性
- **配色**：
  - LTL: 蓝色 (`#3B82F6`)
  - FTL: 深蓝 (`#1e40af`)
  - In Transit: 橙色 (`#F59E0B`)
  - At Hub: 蓝色 (`#3B82F6`)
  - Delivered: 绿色 (`#10B981`)
- **渐变背景**：`bg-gradient-to-br from-blue-50 to-slate-100`
- **半透明标题**：`bg-white/90 backdrop-blur-sm`

### 4. 响应式布局
- **Map View**：固定布局，筛选器浮动
- **List View**：流式布局，筛选器在顶部栏
- **Grid**：`grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3`

## 数据流

```
mockLTLFTLShipments (原始数据)
         ↓
LTLFTLShipments (页面)
    ├── 应用筛选 (useMemo)
    ├── 计算统计 (stats)
    └── 传递给视图
         ↓
LTLFTLMapView / LTLFTLListView
    ├── 接收筛选后的数据
    ├── 显示筛选按钮（UI only）
    └── 渲染地图/列表
```

## 与 LocationView 的差异

| 特性 | LocationView | LTLFTLShipments |
|------|--------------|-----------------|
| 数据类型 | Assets (ship/plane/warehouse/port) | LTL/FTL Shipments |
| 筛选维度 | 单维度（类型） | 双维度（类型 + 状态） |
| 搜索功能 | UnifiedSearch | 无（待实现） |
| 额外视图 | Cost View, Exception View | 无 |
| 筛选器位置 | 右上角（横向） | 右上 + 右中（纵向） |

## 使用方法

### 刷新浏览器后

1. 点击左侧菜单 **"LTL/FTL Shipments"**
2. 默认显示 **Map View**，所有数据可见
3. 点击右上角 **"LTL"** 按钮 → 只显示 LTL 运输
4. 再次点击 **"LTL"** → 返回显示所有数据
5. 点击右侧 **"In Transit"** → 只显示运输中的货物
6. 点击左侧 **📋 List View** 图标 → 切换到列表视图
7. 列表视图顶部也有筛选器，功能相同

## 文件修改清单

### 修改的文件
1. `src/pages/LTLFTLShipments.tsx` - 重新设计页面结构
2. `src/components/LTLFTLMapView.tsx` - 采用 LocationView 设计风格
3. `src/components/LTLFTLListView.tsx` - 采用 LocationView 设计风格

### Props 变化

#### 之前（内部管理筛选）
```typescript
interface LTLFTLMapViewProps {
  shipments: LTLFTLShipment[]  // 所有数据
  selectedShipment: LTLFTLShipment | null
  onShipmentSelect: (shipment: LTLFTLShipment | null) => void
}
```

#### 现在（父组件管理筛选）
```typescript
interface LTLFTLMapViewProps {
  shipments: LTLFTLShipment[]  // 已筛选的数据
  selectedShipment: LTLFTLShipment | null
  onShipmentSelect: (shipment: LTLFTLShipment | null) => void
  filterType: 'all' | 'LTL' | 'FTL'
  onFilterTypeChange: (type: 'all' | 'LTL' | 'FTL') => void
  filterStatus: 'all' | OutboundShipmentStatus
  onFilterStatusChange: (status: 'all' | OutboundShipmentStatus) => void
  stats: { ... }
}
```

## 优势

### 1. 状态管理清晰
- 单一数据源（页面组件）
- 筛选逻辑集中
- 视图组件无状态，易于复用

### 2. 性能优化
- `useMemo` 缓存筛选结果
- 避免重复计算
- 统计数据基于原始数据（只计算一次）

### 3. 用户体验
- Toggle 交互直观
- 实时显示数量
- 视觉反馈清晰

### 4. 可维护性
- 组件职责单一
- Props 明确
- 易于测试

## 下一步优化建议

1. **添加搜索功能**
   - 集成 UnifiedSearch（需要扩展支持 LTL/FTL 数据）
   - 或添加独立的搜索框

2. **添加日期范围筛选**
   - 按出库日期筛选
   - 按预计到达时间筛选

3. **添加排序功能**
   - 按状态排序
   - 按进度排序
   - 按日期排序

4. **添加导出功能**
   - 导出筛选后的数据
   - CSV/Excel 格式

5. **添加详情页面**
   - 点击运输单查看完整详情
   - 显示关联的 Sales Orders
   - 显示时间线和事件历史

## 状态
✅ 重新设计完成
✅ 参考 LocationView 设计
✅ 页面级状态管理
✅ Toggle 式筛选器
✅ 视觉统计显示
✅ 无 Lint 错误

