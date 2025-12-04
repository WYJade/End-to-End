# Appointment Map View 设计文档

## 1. 概述

Appointment Map View 用于在地图上可视化显示所有预约（Warehouse Appointments 和 Terminal Appointments）的地理位置、状态和相关信息。

## 2. 功能需求

### 2.1 核心功能
- **地理位置标记**：显示所有 Warehouse 和 Terminal/Port 的位置
- **预约状态可视化**：通过不同颜色和图标区分预约状态
- **预约信息展示**：点击标记显示预约详情
- **筛选和搜索**：支持按 Warehouse、状态、日期筛选
- **路线显示**：对于 Inbound 预约，显示从供应商到 Warehouse 的路线
- **时间线可视化**：显示预约的时间安排

### 2.2 交互功能
- **标记点击**：点击标记显示预约详情面板
- **地图缩放**：支持缩放和平移
- **筛选联动**：筛选条件变化时，地图自动更新显示
- **多选模式**：支持同时查看多个预约

## 3. 视觉设计

### 3.1 标记类型和样式

#### Warehouse Appointments 标记
- **图标**：仓库图标（📦 或自定义 SVG）
- **颜色方案**（基于状态）：
  - `Pending`: 灰色 (#9CA3AF)
  - `Confirmed`: 蓝色 (#3B82F6)
  - `Scheduled`: 绿色 (#10B981)
  - `In Progress`: 橙色 (#F59E0B)
  - `Completed`: 深绿色 (#059669)
  - `Cancelled`: 红色 (#EF4444)
  - `Rescheduled`: 紫色 (#8B5CF6)

#### Terminal Appointments 标记
- **图标**：港口/集装箱图标（🚢 或自定义 SVG）
- **颜色方案**：与 Warehouse 相同

### 3.2 标记大小和动画
- **默认大小**：中等（8px）
- **选中状态**：放大（12px）+ 脉冲动画
- **悬停效果**：轻微放大 + 阴影
- **脉冲动画**：对于 `Pending` 和 `In Progress` 状态的预约

### 3.3 路线显示

#### Inbound Appointments 路线
- **起点**：供应商位置（如果可用）
- **终点**：Warehouse 位置
- **路线颜色**：根据状态变化
- **路线样式**：
  - `Pending`: 虚线（dashed）
  - `Confirmed/Scheduled`: 实线（solid）
  - `In Progress`: 粗实线 + 动画流动效果
  - `Completed`: 细实线（淡化）

#### Outbound Appointments 路线
- **起点**：Warehouse 位置
- **终点**：客户位置（如果可用）
- **样式**：与 Inbound 相同

### 3.4 信息面板

#### 标记悬停提示（Tooltip）
- 显示预约编号
- 显示 Warehouse/Port 名称
- 显示预约日期和时间
- 显示状态标签

#### 详情面板（点击标记时）
- **位置**：地图右侧或底部
- **内容**：
  - 预约编号和类型
  - Warehouse/Port 完整信息
  - 预约日期和时间段
  - 状态和联系人信息
  - 关联的 PO、ASN、Container 等信息
  - 时间线事件

## 4. 数据模型

### 4.1 地图标记数据结构
```typescript
interface AppointmentMarker {
  id: string
  appointmentId: string
  type: 'Warehouse' | 'Terminal'
  coordinates: [number, number]
  status: AppointmentStatus
  warehouseName?: string
  portName?: string
  appointmentNumber: string
  date: string
  timeSlot: string
}
```

### 4.2 路线数据结构
```typescript
interface AppointmentRoute {
  id: string
  appointmentId: string
  from: [number, number]
  to: [number, number]
  status: AppointmentStatus
  type: 'Inbound' | 'Outbound'
}
```

## 5. 组件结构

### 5.1 AppointmentMapView 组件
```typescript
interface AppointmentMapViewProps {
  appointments: Appointment[]
  selectedAppointment: Appointment | null
  onAppointmentSelect: (appointment: Appointment | null) => void
  filters?: {
    warehouse?: string
    status?: string
    dateRange?: { start: Date, end: Date }
  }
}
```

### 5.2 子组件
- **AppointmentMarkers**: 渲染所有标记
- **AppointmentRoutes**: 渲染所有路线
- **AppointmentDetailPanel**: 预约详情面板
- **AppointmentMapLegend**: 图例说明
- **AppointmentMapFilters**: 地图筛选控件

## 6. 实现细节

### 6.1 地图集成
- **使用库**：`react-simple-maps`（与 ShipmentMap 保持一致）
- **地图数据**：世界地图 JSON（countries-110m.json）
- **坐标系统**：经纬度坐标 [longitude, latitude]

### 6.2 标记渲染逻辑
1. 根据筛选条件过滤预约
2. 按 Warehouse/Port 分组标记
3. 对于同一位置的多个预约，使用聚合标记（cluster）
4. 根据状态应用不同的颜色和样式

### 6.3 路线渲染逻辑
1. 仅显示 Inbound/Outbound 类型的预约路线
2. 根据预约状态决定路线样式
3. 对于 `In Progress` 状态，添加动画效果

### 6.4 性能优化
- **标记聚合**：当缩放级别较低时，聚合相近的标记
- **虚拟化**：只渲染可见区域的标记
- **防抖**：筛选和搜索操作使用防抖

## 7. 交互流程

### 7.1 查看预约
1. 用户打开 Map 视图
2. 地图显示所有预约标记
3. 用户可以通过筛选器缩小范围
4. 点击标记查看详情

### 7.2 筛选预约
1. 用户选择 Warehouse 筛选器
2. 地图自动聚焦到选中的 Warehouse
3. 只显示该 Warehouse 的预约
4. 其他 Warehouse 的标记变灰或隐藏

### 7.3 查看路线
1. 用户选择 Inbound/Outbound 类型
2. 地图显示相应的路线
3. 路线颜色反映预约状态
4. 悬停路线显示预约信息

## 8. 状态管理

### 8.1 地图状态
- `mapCenter`: 地图中心点坐标
- `mapScale`: 地图缩放级别
- `selectedMarkerId`: 当前选中的标记 ID
- `hoveredMarkerId`: 当前悬停的标记 ID
- `showRoutes`: 是否显示路线
- `showLegend`: 是否显示图例

### 8.2 筛选状态
- `selectedWarehouse`: 选中的 Warehouse
- `selectedStatus`: 选中的状态
- `dateRange`: 日期范围

## 9. 响应式设计

### 9.1 桌面视图
- 地图占据主要区域
- 详情面板在右侧
- 筛选器在顶部工具栏

### 9.2 移动视图
- 地图全屏显示
- 详情面板以模态框形式显示
- 筛选器折叠在侧边栏

## 10. 可访问性

- **键盘导航**：支持 Tab 键切换标记
- **屏幕阅读器**：标记包含 aria-label
- **颜色对比度**：确保足够的对比度
- **焦点指示**：清晰的焦点样式

## 11. 未来增强

- **实时更新**：WebSocket 推送预约状态变化
- **路线优化**：显示最优路线建议
- **冲突检测**：高亮显示时间冲突的预约
- **批量操作**：支持批量选择和管理预约
- **导出功能**：导出地图视图为图片或 PDF

## 12. 技术栈

- **地图库**：react-simple-maps
- **样式**：Tailwind CSS
- **状态管理**：React Hooks (useState, useMemo)
- **动画**：CSS Animations + SVG Animations

## 13. 测试场景

1. **标记显示**：验证所有预约正确显示在地图上
2. **筛选功能**：验证筛选器正确过滤标记
3. **交互功能**：验证点击、悬停等交互正常
4. **性能测试**：验证大量预约时的渲染性能
5. **响应式测试**：验证不同屏幕尺寸下的显示效果


