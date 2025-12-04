# Warehouse Inbound/Outbound GIS 功能测试文档

## 📋 测试概述

本文档说明如何测试 Warehouse、Inbound 和 Outbound 模块在 GIS 地图上的显示功能。

## 🚀 启动项目

### 1. 启动开发服务器

```bash
cd vibe-coding/tracking/linker-ba-desgin/end-to-end
npm run dev
```

服务将在 `http://localhost:5173` 启动

## ✅ 功能测试清单

### 1. Inbound（入库）功能测试

#### TC-001: 显示 Inbound 路线
**测试步骤**：
1. 打开 Dashboard 页面（http://localhost:5173）
2. 在左侧导航栏找到 "Warehouse" 部分
3. 点击 "Inbound" 按钮

**预期结果**：
- ✅ 地图上显示从供应商到仓库的橙色路线
- ✅ 供应商位置显示 🏭 工厂图标（橙色）
- ✅ 仓库位置显示 🏢 仓库图标（蓝色）
- ✅ 路线根据状态显示不同颜色：
  - Planned: 灰色虚线
  - In Transit: 橙色实线
  - Arrived: 绿色实线
  - Receiving/QC/Putaway: 蓝色实线
  - Completed: 深绿色实线
  - Exception: 红色实线

#### TC-002: 点击 Inbound 路线
**测试步骤**：
1. 显示 Inbound 视图
2. 点击任意一条 Inbound 路线或标记

**预期结果**：
- ✅ 地图左上角显示 Inbound Plan 详情面板
- ✅ 面板显示 Plan Number、PO Number、供应商、仓库信息
- ✅ 显示状态和进度条
- ✅ 显示 Timeline 信息

#### TC-003: Inbound 状态颜色
**测试步骤**：
1. 显示 Inbound 视图
2. 观察不同状态的路线颜色

**预期结果**：
- ✅ Planned 状态：灰色虚线
- ✅ In Transit 状态：橙色实线（有动画）
- ✅ Arrived 状态：绿色实线
- ✅ Receiving/QC/Putaway 状态：蓝色实线
- ✅ Completed 状态：深绿色实线
- ✅ Exception 状态：红色实线

### 2. Outbound（出库）功能测试

#### TC-004: 显示 Outbound 路线
**测试步骤**：
1. 打开 Dashboard 页面
2. 在左侧导航栏找到 "Warehouse" 部分
3. 点击 "Outbound" 按钮

**预期结果**：
- ✅ 地图上显示从仓库到客户的绿色路线
- ✅ 仓库位置显示 🏢 仓库图标（蓝色）
- ✅ 客户位置显示 🏠 房屋图标（绿色）
- ✅ 路线根据状态显示不同颜色：
  - Planned: 灰色虚线
  - Allocated: 黄色实线
  - Picking: 蓝色实线
  - Packing: 紫色实线
  - Ready: 绿色实线
  - Shipped: 深绿色虚线
  - Exception: 红色实线

#### TC-005: 点击 Outbound 路线
**测试步骤**：
1. 显示 Outbound 视图
2. 点击任意一条 Outbound 路线或标记

**预期结果**：
- ✅ 地图左上角显示 Outbound Plan 详情面板
- ✅ 面板显示 Plan Number、仓库、Sales Orders 信息
- ✅ 显示状态和进度条
- ✅ 显示 Timeline 信息

#### TC-006: Outbound 状态颜色
**测试步骤**：
1. 显示 Outbound 视图
2. 观察不同状态的路线颜色

**预期结果**：
- ✅ Planned 状态：灰色虚线
- ✅ Allocated 状态：黄色实线
- ✅ Picking 状态：蓝色实线（有动画）
- ✅ Packing 状态：紫色实线（有动画）
- ✅ Ready 状态：绿色实线
- ✅ Shipped 状态：深绿色虚线
- ✅ Exception 状态：红色实线

### 3. Warehouse（仓库）标记测试

#### TC-007: 显示仓库标记
**测试步骤**：
1. 显示 Inbound 或 Outbound 视图
2. 观察地图上的仓库标记

**预期结果**：
- ✅ 所有仓库位置显示 🏢 仓库图标
- ✅ 有活动的仓库显示脉动动画
- ✅ 鼠标悬停显示仓库名称和活动数量

#### TC-008: 点击仓库标记
**测试步骤**：
1. 显示 Inbound 或 Outbound 视图
2. 点击仓库标记

**预期结果**：
- ✅ 显示仓库相关信息（当前显示 tooltip）
- ✅ 可以高亮该仓库相关的所有路线

### 4. 交互功能测试

#### TC-009: Inbound/Outbound 视图切换
**测试步骤**：
1. 先点击 "Inbound" 按钮
2. 再点击 "Outbound" 按钮
3. 观察地图变化

**预期结果**：
- ✅ Inbound 视图显示入库路线
- ✅ Outbound 视图显示出库路线
- ✅ 切换视图时，之前的路线隐藏，新的路线显示
- ✅ 仓库标记始终显示

#### TC-010: 详情面板关闭
**测试步骤**：
1. 点击任意路线显示详情面板
2. 点击面板上的关闭按钮（×）

**预期结果**：
- ✅ 详情面板关闭
- ✅ 地图上的选中状态清除

#### TC-011: 多路线显示
**测试步骤**：
1. 显示 Inbound 或 Outbound 视图
2. 观察地图上的多条路线

**预期结果**：
- ✅ 多条路线同时显示
- ✅ 路线不重叠或重叠时可见
- ✅ 每条路线可以独立点击

### 5. 数据完整性测试

#### TC-012: Inbound Plan 数据
**测试步骤**：
1. 显示 Inbound 视图
2. 点击任意路线查看详情

**预期结果**：
- ✅ Plan Number 正确显示
- ✅ PO Number 正确显示
- ✅ 供应商信息正确显示
- ✅ 仓库信息正确显示
- ✅ 状态和进度正确显示
- ✅ Timeline 信息正确显示

#### TC-013: Outbound Plan 数据
**测试步骤**：
1. 显示 Outbound 视图
2. 点击任意路线查看详情

**预期结果**：
- ✅ Plan Number 正确显示
- ✅ 仓库信息正确显示
- ✅ Sales Order IDs 正确显示
- ✅ 状态和进度正确显示
- ✅ Timeline 信息正确显示

### 6. 性能测试

#### TC-014: 大量路线渲染
**测试步骤**：
1. 显示 Inbound 或 Outbound 视图
2. 观察地图渲染性能

**预期结果**：
- ✅ 地图流畅渲染
- ✅ 缩放操作流畅
- ✅ 无卡顿或延迟

## 🐛 已知问题和限制

### 当前限制
1. **仓库详情面板**：点击仓库标记目前只显示 tooltip，完整的仓库详情面板待实现
2. **路线聚合**：当路线数量很多时，尚未实现聚合显示
3. **筛选功能**：尚未实现按状态、仓库筛选路线

### 待优化项
1. 添加仓库详情面板
2. 实现路线聚合显示
3. 添加筛选和过滤功能
4. 优化大量路线的渲染性能

## 📊 测试数据

### Inbound Plans 测试数据
- **IN-2024-001**: Planned → In Transit → Arrived → Receiving → QC → Putaway → Completed
- **IN-2024-002**: Arrived → Receiving → QC
- **IN-2024-003**: Planned
- **IN-2024-004**: Completed

### Outbound Plans 测试数据
- **OUT-2024-001**: Picking（关联 so-001, so-002）
- **OUT-2024-002**: Ready（关联 so-003）
- **OUT-2024-003**: Shipped（关联 so-004）
- **OUT-2024-004**: Allocated（关联 so-005）

### 仓库位置
- **Los Angeles Distribution Center**: [-118.24, 33.74]
- **New York Warehouse**: [-74.0, 40.7]

## ✅ 验收标准

### 功能验收
- ✅ Inbound 路线正确显示
- ✅ Outbound 路线正确显示
- ✅ 状态颜色正确
- ✅ 点击交互正常
- ✅ 详情面板正确显示
- ✅ 仓库标记正确显示

### 性能验收
- ✅ 地图渲染流畅
- ✅ 缩放操作流畅
- ✅ 无卡顿或延迟

### 用户体验验收
- ✅ 信息清晰易懂
- ✅ 交互流畅自然
- ✅ 视觉美观统一

---

**测试日期**: 2024-12-08  
**测试者**: Supply Chain Tech Team  
**版本**: v1.0


