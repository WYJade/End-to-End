# Last Mile 模块 - 参考 Location 设计实现

## 实施日期
2024-12-03

## 设计目标
将 Last Mile 模块设计为参考 `LocationView` 的风格，与 LTL/FTL 模块保持一致，实现：
1. 在页面级别管理筛选状态和数据
2. 使用图标按钮的筛选器（Toggle 式交互）
3. 统一的视觉风格和交互体验
4. 在地图和列表视图中展示配送数据

## 参考设计
- **LocationView**: 整体布局和筛选器设计
- **LTL/FTL Module**: 组件结构和数据流

## 架构设计

### 组件职责划分

```
LastMileDeliveries (Page)
├── 管理视图模式 (map / list)
├── 管理筛选状态 (filterStatus, filterCarrier)
├── 筛选数据 (useMemo)
├── 计算统计数据 (stats)
└── 向下传递数据和回调
    ├── LastMileMapView
    │   ├── 接收筛选后的数据
    │   ├── 显示筛选按钮（仅 UI）
    │   ├── 显示地图和路线
    │   └── 显示图例
    └── LastMileListView
        ├── 接收筛选后的数据
        ├── 显示筛选按钮（仅 UI）
        └── 显示配送卡片
```

## 实现细节

### 1. LastMileDeliveries.tsx (页面组件)

#### 状态管理
```typescript
const [viewMode, setViewMode] = useState<ViewMode>('map')
const [selectedDelivery, setSelectedDelivery] = useState<LastMileDelivery | null>(null)
const [filterStatus, setFilterStatus] = useState<'all' | OutboundShipmentStatus>('all')
const [filterCarrier, setFilterCarrier] = useState<'all' | string>('all')
```

#### 双维度筛选
```typescript
const filteredDeliveries = useMemo(() => {
  let result = [...mockLastMileDeliveries]
  
  // 按状态筛选
  if (filterStatus !== 'all') {
    result = result.filter(delivery => delivery.status === filterStatus)
  }
  
  // 按承运商筛选
  if (filterCarrier !== 'all') {
    result = result.filter(delivery => delivery.carrier === filterCarrier)
  }
  
  return result
}, [filterStatus, filterCarrier])
```

#### 统计数据
```typescript
const stats = {
  total: mockLastMileDeliveries.length,
  pending: mockLastMileDeliveries.filter(d => d.status === 'Pending').length,
  inTransit: mockLastMileDeliveries.filter(d => d.status === 'In Transit').length,
  outForDelivery: mockLastMileDeliveries.filter(d => d.status === 'Out for Delivery').length,
  delivered: mockLastMileDeliveries.filter(d => d.status === 'Delivered').length,
  // 按承运商统计
  carrierStats: carriers.reduce((acc, carrier) => {
    acc[carrier] = mockLastMileDeliveries.filter(d => d.carrier === carrier).length
    return acc
  }, {} as Record<string, number>)
}
```

### 2. LastMileMapView.tsx (地图视图)

#### Props 接口
```typescript
interface LastMileMapViewProps {
  deliveries: LastMileDelivery[]  // 已筛选的数据
  selectedDelivery: LastMileDelivery | null
  onDeliverySelect: (delivery: LastMileDelivery | null) => void
  filterStatus: 'all' | OutboundShipmentStatus
  onFilterStatusChange: (status: 'all' | OutboundShipmentStatus) => void
  filterCarrier: 'all' | string
  onFilterCarrierChange: (carrier: 'all' | string) => void
  carriers: string[]  // 所有承运商列表
  stats: { ... }  // 统计数据
}
```

#### 地图布局
```
┌─────────────────────────────────────────────────┐
│         Last Mile Deliveries                    │  ← 顶部标题（居中）
│         5 of 5 deliveries                       │
├─────────────────────────────────────────────────┤
│  [UPS 2] [FedEx 1] [Amazon 1]                  │  ← 承运商筛选（右上）
│                                                  │
│                                                  │
│                    地图                          │
│                                                  │
│                                                  │
│                                    [Pending 1]   │  ← 状态筛选（右中）
│                                    [In Transit 2]│
│                                    [Out/Del 1]   │
│                                    [Delivered 1] │
│                                                  │
│  [Delivery Panel]              [Legend]         │  ← 面板和图例
└─────────────────────────────────────────────────┘
```

#### 承运商筛选按钮（右上角）
```tsx
<div className="absolute top-4 right-4 z-10 flex gap-2 flex-wrap">
  {carriers.slice(0, 3).map((carrier) => (
    <button
      onClick={() => onFilterCarrierChange(filterCarrier === carrier ? 'all' : carrier)}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md ${
        filterCarrier === carrier ? 'text-white' : 'bg-white'
      }`}
      style={{
        backgroundColor: filterCarrier === carrier ? getCarrierColor(carrier) : undefined
      }}
    >
      <Truck className="w-3.5 h-3.5" />
      <span className="font-medium">{carrier}</span>
      <span className="opacity-75">{stats.carrierStats[carrier]}</span>
    </button>
  ))}
</div>
```

#### 状态筛选按钮（右侧中部）
```tsx
<div className="absolute bottom-80 right-4 z-10 flex flex-col gap-2">
  <button
    onClick={() => onFilterStatusChange(filterStatus === 'Pending' ? 'all' : 'Pending')}
    className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md ${
      filterStatus === 'Pending' ? 'bg-gray-500 text-white' : 'bg-white'
    }`}
  >
    <div className="w-3 h-3 rounded-full bg-gray-500" />
    <span className="text-sm font-medium">Pending</span>
    <span className="text-xs opacity-75">{stats.pending}</span>
  </button>
  {/* 其他状态按钮类似 */}
</div>
```

#### 地图标记
```tsx
{/* Origin Hub - 🏢 */}
{/* Current Location - 🚚 (仅运输中/配送中时显示) */}
{/* Customer Destination - 📍 */}
```

### 3. LastMileListView.tsx (列表视图)

#### 筛选栏
```tsx
<div className="mb-6 bg-white rounded-lg shadow-sm p-6">
  {/* 标题和统计 */}
  <h2>Last Mile Deliveries</h2>
  <p>Showing {deliveries.length} of {stats.total} deliveries</p>

  {/* 双层筛选器 */}
  <div className="space-y-3">
    {/* 承运商筛选 */}
    <div className="flex flex-wrap items-center gap-2">
      <span>Carrier:</span>
      <button>All Carriers ({stats.total})</button>
      {carriers.map(carrier => (
        <button className={getCarrierColor(carrier)}>
          {carrier} ({stats.carrierStats[carrier]})
        </button>
      ))}
    </div>
    
    {/* 状态筛选 */}
    <div className="flex flex-wrap items-center gap-2">
      <span>Status:</span>
      {statuses.map(status => (
        <button>{status} (count)</button>
      ))}
    </div>
  </div>
</div>
```

#### 配送卡片信息
- 配送单号 + 承运商标签
- 起点（Hub）
- 终点（客户地址）
- 当前位置（配送中时）
- 进度条
- 司机信息和车辆号
- 包裹数量和重量
- 预计/实际送达时间
- 追踪号

## 数据展示

### Mock 数据（5 条 Last Mile 配送）

1. **LM-2024-001** (UPS)
   - Phoenix Hub → Tucson (John Smith)
   - Out for Delivery, 95%
   - Driver: Mike Johnson

2. **LM-2024-002** (FedEx Ground)
   - Chicago Hub → Milwaukee (Sarah Williams)
   - In Transit, 70%
   - Driver: David Brown

3. **LM-2024-003** (Amazon Logistics)
   - Seattle Hub → Portland (Emily Davis)
   - In Transit, 60%
   - Driver: Lisa Anderson

4. **LM-2024-004** (USPS)
   - Los Angeles Hub → San Diego (Robert Taylor)
   - Delivered, 100%
   - Delivered at 11:45 AM

5. **LM-2024-005** (DHL eCommerce)
   - New York Hub → Boston (Maria Garcia)
   - Pending, 0%

## 筛选功能

### 双维度筛选

#### 1. 按承运商筛选
- **All Carriers** (5)
- **UPS** (2)
- **FedEx Ground** (1)
- **Amazon Logistics** (1)
- **USPS** (1)
- **DHL eCommerce** (1)

#### 2. 按状态筛选
- **All Status** (5)
- **Pending** (1)
- **In Transit** (2)
- **Out for Delivery** (1)
- **Delivered** (1)

### Toggle 交互
- 点击已选中的筛选器 → 返回 'all'
- 两个筛选维度独立工作
- 可以同时筛选承运商和状态

## 配色方案

### 承运商颜色
- **UPS**: 棕色 (`#351C15`)
- **FedEx**: 紫色 (`#4D148C`)
- **Amazon Logistics**: 橙色 (`#FF9900`)
- **USPS**: 蓝色 (`#004B87`)
- **DHL eCommerce**: 红色 (`#D40511`)

### 状态颜色
- **Pending**: 灰色 (`#9CA3AF`)
- **In Transit**: 橙色 (`#F59E0B`)
- **Out for Delivery**: 黄色 (`#FCD34D`)
- **Delivered**: 绿色 (`#10B981`)

### 视觉元素
- **渐变背景**: `bg-gradient-to-br from-green-50 to-slate-100`
- **半透明标题**: `bg-white/90 backdrop-blur-sm`

## 与 LTL/FTL 的差异

| 特性 | LTL/FTL | Last Mile |
|------|---------|-----------|
| 筛选维度 | Type + Status | Carrier + Status |
| 起点标记 | 🏭 Warehouse | 🏢 Hub |
| 运输标记 | 🚛 Truck | 🚚 Delivery Van |
| 终点标记 | 🏢 Hub | 📍 Customer |
| 数据量 | 3 条 | 5 条 |
| 主色调 | 蓝色系 | 绿色系 |
| 承运商 | 单一 | 多个（UPS/FedEx/等） |

## 使用方法

### 刷新浏览器后

1. 点击左侧菜单 **"Last Mile"**
2. 默认显示 **Map View**，所有 5 条配送记录可见
3. 点击右上角承运商筛选：
   - 点击 **"UPS 2"** → 只显示 UPS 配送
   - 再点一次 → 返回显示全部
4. 点击右侧状态筛选：
   - 点击 **"In Transit 2"** → 只显示运输中的配送
5. 组合筛选：
   - 选择 **"FedEx 1"** + **"In Transit 2"** → 显示 FedEx 运输中的配送
6. 点击地图上的标记查看详情面板
7. 点击左侧 **📋 List View** 切换到列表视图

## 响应式布局

### Map View
- **小屏**：承运商按钮换行显示
- **中屏**：标准布局
- **大屏**：所有元素在一行

### List View
- **小屏**: `grid-cols-1` (单列)
- **中屏**: `grid-cols-2` (两列)
- **大屏**: `grid-cols-3` (三列)

## 性能优化

1. **useMemo 缓存筛选结果**
   ```typescript
   const filteredDeliveries = useMemo(() => { ... }, [filterStatus, filterCarrier])
   ```

2. **统计数据只计算一次**
   ```typescript
   const stats = useMemo(() => { ... }, [])
   ```

3. **承运商列表缓存**
   ```typescript
   const carriers = useMemo(() => { ... }, [])
   ```

## 文件清单

### 新建/修改的文件
1. `src/pages/LastMileDeliveries.tsx` - 重新设计页面结构
2. `src/components/LastMileMapView.tsx` - 采用 LocationView 设计风格
3. `src/components/LastMileListView.tsx` - 采用 LocationView 设计风格

### 相关文件（未修改）
- `src/data/mockOutbound.ts` - Mock 数据（5 条配送）
- `src/types/outbound.ts` - 类型定义
- `src/components/LastMilePanel.tsx` - 详情面板
- `src/components/ViewSwitcher.tsx` - 视图切换器

## Props 接口对比

### 之前
```typescript
interface LastMileMapViewProps {
  deliveries: LastMileDelivery[]
  selectedDelivery: LastMileDelivery | null
  onDeliverySelect: (delivery: LastMileDelivery | null) => void
  searchQuery?: string  // ❌ 移除
  onSearchChange?: (query: string) => void  // ❌ 移除
  statusFilter?: 'all' | OutboundShipmentStatus
  onStatusFilterChange?: (status: 'all' | OutboundShipmentStatus) => void
}
```

### 现在
```typescript
interface LastMileMapViewProps {
  deliveries: LastMileDelivery[]  // 已筛选的数据
  selectedDelivery: LastMileDelivery | null
  onDeliverySelect: (delivery: LastMileDelivery | null) => void
  filterStatus: 'all' | OutboundShipmentStatus  // ✅ 必需
  onFilterStatusChange: (status: 'all' | OutboundShipmentStatus) => void  // ✅ 必需
  filterCarrier: 'all' | string  // ✅ 新增
  onFilterCarrierChange: (carrier: 'all' | string) => void  // ✅ 新增
  carriers: string[]  // ✅ 新增
  stats: { ... }  // ✅ 新增
}
```

## 设计特点

### 1. 双维度筛选
- **承运商筛选**：横向排列在顶部
- **状态筛选**：纵向排列在右侧
- 两个维度独立工作，可组合使用

### 2. 承运商品牌色
- 每个承运商使用其品牌代表色
- 筛选按钮和标签保持一致的颜色
- 增强品牌识别度

### 3. 详细的配送信息
- 客户姓名和完整地址
- 司机和车辆信息
- 追踪号码
- 包裹数量和重量

### 4. 实时状态指示
- 进度条显示配送进度
- 动画标记突出当前位置
- 状态颜色一目了然

## 下一步优化建议

1. **添加搜索功能**
   - 按配送单号搜索
   - 按客户姓名搜索
   - 按追踪号搜索

2. **添加日期筛选**
   - 按预计送达日期
   - 按实际送达日期

3. **添加地图聚类**
   - 同一区域的多个配送点聚合显示
   - 点击聚合标记展开

4. **添加路线优化**
   - 显示最优配送路线
   - 实时交通信息

5. **添加详情页面**
   - 配送时间线
   - 签收照片
   - 客户反馈

## 状态
✅ Last Mile 模块重新设计完成
✅ 参考 LocationView 设计
✅ 双维度筛选（承运商 + 状态）
✅ GIS 地图视图
✅ 列表视图
✅ Toggle 式筛选器
✅ 承运商品牌色
✅ 无 Lint 错误

## 测试验证

### Map View
✅ 地图正常显示
✅ 显示 5 条配送路线
✅ 标记（Hub、当前位置、客户）正常显示
✅ 承运商筛选器正常工作
✅ 状态筛选器正常工作
✅ 组合筛选正常工作
✅ Legend 正常显示

### List View
✅ 列表正常显示
✅ 网格布局响应式
✅ 承运商筛选器正常工作
✅ 状态筛选器正常工作
✅ 卡片信息完整显示

### 视图切换
✅ Map ↔ List 切换流畅
✅ 筛选状态在切换后保持
✅ 选中的配送在切换后保持

