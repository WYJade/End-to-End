# Outbound Tracking GIS 设计文档

## 📋 概述

设计 US 国内 Outbound Tracking 的 LTL/FTL 和 Last Mile 在 GIS 地图上的呈现方式。

## 🎯 业务场景

### LTL/FTL (Less Than Truckload / Full Truckload)
- **起点**: US 仓库（Warehouse）
- **终点**: 配送中心/中转站（Distribution Hub）
- **运输方式**: 零担/整车陆运
- **特点**: 批量运输，从仓库到配送中心

### Last Mile (最后一公里配送)
- **起点**: 配送中心/中转站（Distribution Hub）
- **终点**: 最终客户地址（Customer Address）
- **运输方式**: 小包裹配送
- **特点**: 从配送中心到最终客户的最后一公里

## 🗺️ GIS 地图呈现设计

### 1. LTL/FTL 路线展示

#### 视觉样式
- **路线颜色**: 蓝色系（`#2563eb`, `#3b82f6`, `#60a5fa`）
- **路线样式**: 实线（`strokeDasharray="0"`），表示批量运输
- **线条粗细**: 3-4px，比 Last Mile 更粗
- **起点标记**: 
  - 图标: 🏭 (仓库图标)
  - 颜色: 深蓝色 `#1e40af`
  - 大小: 8px
  - Tooltip: "Warehouse: [仓库名称]"
- **终点标记**:
  - 图标: 🏢 (配送中心图标)
  - 颜色: 蓝色 `#2563eb`
  - 大小: 8px
  - Tooltip: "Distribution Hub: [配送中心名称]"
- **当前位置标记**:
  - 图标: 🚛 (卡车图标)
  - 颜色: 橙色 `#f59e0b`
  - 大小: 10px
  - 动画: 脉冲动画
  - Tooltip: "LTL/FTL [类型]: [当前位置]"

#### 路线显示逻辑
- 显示从仓库到配送中心的完整路线
- 如果有当前位置，显示从起点到当前位置，以及从当前位置到终点的分段路线
- 多个 LTL/FTL 同时显示时，使用不同深浅的蓝色区分

### 2. Last Mile 路线展示

#### 视觉样式
- **路线颜色**: 绿色系（`#16a34a`, `#22c55e`, `#4ade80`）
- **路线样式**: 虚线（`strokeDasharray="4,4"`），表示小包裹配送
- **线条粗细**: 2px，比 LTL/FTL 更细
- **起点标记**:
  - 图标: 🏢 (配送中心图标)
  - 颜色: 绿色 `#16a34a`
  - 大小: 6px
  - Tooltip: "Hub: [配送中心名称]"
- **终点标记**:
  - 图标: 🏠 (房屋图标)
  - 颜色: 深绿色 `#15803d`
  - 大小: 6px
  - Tooltip: "Customer: [客户名称]"
- **当前位置标记**:
  - 图标: 🚚 (配送车图标)
  - 颜色: 黄色 `#eab308`
  - 大小: 8px
  - 动画: 脉冲动画
  - Tooltip: "Last Mile: [当前位置]"

#### 路线显示逻辑
- 显示从配送中心到客户地址的路线
- 如果有当前位置，显示从起点到当前位置，以及从当前位置到终点的分段路线
- 多个 Last Mile 同时显示时，使用不同深浅的绿色区分

### 3. 与 Sales Order Last Mile Delivery 的区别

| 特性 | Outbound Last Mile | Sales Order Last Mile |
|------|-------------------|----------------------|
| 起点 | 配送中心/中转站 | 仓库 |
| 终点 | 最终客户地址 | 最终客户地址 |
| 路线颜色 | 绿色系 | 紫色系 |
| 业务场景 | 出库跟踪的最后一公里 | 销售订单的尾程派送 |
| 数据来源 | Outbound Tracking 模块 | Sales Order 模块 |

## 📊 汇总面板设计

### LTL/FTL Summary Panel
- **位置**: 地图右上角
- **标题**: "LTL/FTL Shipments"
- **统计信息**:
  - 总数量
  - 按类型分组（LTL/FTL）
  - 按状态分组（In Transit, At Hub, etc.）
- **列表显示**:
  - Shipment Number
  - Type (LTL/FTL)
  - Origin → Destination
  - Status
  - Progress
- **交互**:
  - 点击 shipment 卡片，地图显示该 shipment 的路线
  - 搜索和筛选功能

### Last Mile Summary Panel
- **位置**: 地图右上角
- **标题**: "Last Mile Deliveries"
- **统计信息**:
  - 总数量
  - 按状态分组（Out for Delivery, In Transit, Delivered）
  - 按承运商分组
- **列表显示**:
  - Delivery Number
  - Tracking Number
  - Origin Hub → Destination
  - Status
  - Progress
- **交互**:
  - 点击 delivery 卡片，地图显示该 delivery 的路线
  - 搜索和筛选功能

## 🎨 颜色方案总结

| 运输类型 | 路线颜色 | 起点颜色 | 终点颜色 | 当前位置颜色 |
|---------|---------|---------|---------|-------------|
| LTL/FTL | 蓝色系 `#2563eb` | 深蓝 `#1e40af` | 蓝色 `#2563eb` | 橙色 `#f59e0b` |
| Last Mile (Outbound) | 绿色系 `#16a34a` | 绿色 `#16a34a` | 深绿 `#15803d` | 黄色 `#eab308` |
| Last Mile (Sales Order) | 紫色系 `#8b5cf6` | 紫色 `#8b5cf6` | 蓝色 `#3b82f6` | 橙色 `#f59e0b` |

## 🔄 交互流程

1. **点击 LTL/FTL**:
   - Dashboard 切换到地图视图
   - 显示 LTL/FTL Summary Panel
   - 地图上显示所有 LTL/FTL 路线
   - 点击具体 shipment，高亮显示该 shipment 的路线

2. **点击 Last Mile**:
   - Dashboard 切换到地图视图
   - 显示 Last Mile Summary Panel
   - 地图上显示所有 Last Mile 路线
   - 点击具体 delivery，高亮显示该 delivery 的路线

3. **点击 Tracking Number**:
   - 地图自动聚焦到该 delivery 的路线
   - 显示当前位置和进度

## 📝 实现要点

1. **数据分离**: Outbound Tracking 的数据独立于 Sales Order 和国际运输 Shipment
2. **视觉区分**: 使用不同颜色和样式区分不同类型的运输
3. **交互清晰**: 点击操作明确，地图响应及时
4. **信息完整**: 显示关键信息（起点、终点、当前位置、进度）

