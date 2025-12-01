# Logistics 模块重构需求文档

## 📋 需求概述

**创建日期**: 2024-11-18  
**优先级**: 中  
**类型**: UI/UX 重构  
**影响范围**: 导航结构、Dashboard 供应链流程图

---

## 🎯 需求详情

### 1. 导航菜单重构

#### 1.1 当前状态
```
Supply (一级菜单，Layers 图标)
├── Dashboard
├── Marketplace
├── Purchase Orders
└── Replenishment
```

#### 1.2 目标状态
```
Logistics (一级菜单，新图标 TBD)
├── Dashboard
├── Marketplace
├── Purchase Orders
└── Replenishment
```

#### 1.3 变更说明
- **一级菜单名称**: `Supply` → `Logistics`
- **图标**: 建议从 `Layers` 更换为更符合物流主题的图标（如 `Truck`, `Package`, `ShipWheel` 等）
- **子菜单顺序**: 保持不变，Dashboard 依然是第一个
- **其他菜单**: Shipments、Warehouse、Exceptions、SKU Mapping 保持不变

#### 1.4 影响文件
- `src/components/layout/Layout.tsx` - 导航配置
- 无需修改路由（URL 路径保持不变）

---

### 2. Dashboard 供应链流程图重构

#### 2.1 当前状态

**Supply Chain Pipeline** 包含以下节点：
```
Marketplace → Purchase Orders → International Freight → Warehouse/3PL → Inventory Sync
```

每个节点包含：
- 图标
- 标题
- 描述文字
- 相关统计数据
- 渐变色背景

#### 2.2 目标状态

**Supply Chain Pipeline** 修改为以下 **8 个节点**：

```
1. Marketplace
2. Purchase Orders  
3. Customs
4. Logistics
5. Drayage
6. Fulfillment
7. Inventory Sync
8. Cost
```

#### 2.3 详细节点设计

##### 节点 1: Marketplace
- **图标**: `ShoppingCart`
- **标题**: Marketplace
- **描述**: Multi-channel sales
- **统计**: `{marketplaceSKUs} SKUs` + `{lowStockAlerts} Low Stock`
- **颜色**: 蓝色渐变 `from-blue-500 to-blue-600`

##### 节点 2: Purchase Orders
- **图标**: `Package`
- **标题**: Purchase Orders
- **描述**: Procurement management
- **统计**: `{activePOs} Active POs` + `${poValue}K Value`
- **颜色**: 绿色渐变 `from-green-500 to-green-600`

##### 节点 3: Customs (新增)
- **图标**: `FileCheck` 或 `Shield`
- **标题**: Customs
- **描述**: Customs clearance
- **统计**: `{customsInProgress} In Progress` + `{avgClearanceTime} days avg`
- **颜色**: 黄色渐变 `from-yellow-500 to-yellow-600`
- **数据来源**: 新增 Mock 数据

##### 节点 4: Logistics (新增)
- **图标**: `Truck` 或 `Ship`
- **标题**: Logistics
- **描述**: International freight
- **统计**: `{activeShipments} Active` + `{inTransit} In Transit`
- **颜色**: 紫色渐变 `from-purple-500 to-purple-600`
- **数据来源**: 现有 `activeShipments` 数据

##### 节点 5: Drayage (新增)
- **图标**: `MapPin` 或 `Navigation`
- **标题**: Drayage
- **描述**: Port to warehouse
- **统计**: `{drayageInProgress} Active` + `{avgDrayageTime} days avg`
- **颜色**: 橙色渐变 `from-orange-500 to-orange-600`
- **数据来源**: 新增 Mock 数据

##### 节点 6: Fulfillment (新增)
- **图标**: `Warehouse` 或 `Home`
- **标题**: Fulfillment
- **描述**: Warehouse operations
- **统计**: `{pendingASNs} Pending ASNs` + `{receivingInProgress} Receiving`
- **颜色**: 青色渐变 `from-cyan-500 to-cyan-600`
- **数据来源**: 现有 Warehouse 数据

##### 节点 7: Inventory Sync
- **图标**: `RefreshCw`
- **标题**: Inventory Sync
- **描述**: Stock synchronization
- **统计**: `{syncStatus} Status` + `{lastSyncTime} Last Sync`
- **颜色**: 蓝色渐变 `from-blue-500 to-blue-600`
- **数据来源**: 新增 Mock 数据

##### 节点 8: Cost (新增)
- **图标**: `DollarSign`
- **标题**: Cost
- **描述**: Landed cost tracking
- **统计**: `${totalCosts}K Total` + `${pendingPayments}K Pending`
- **颜色**: 红色渐变 `from-red-500 to-red-600`
- **数据来源**: 现有 Cost 数据

#### 2.4 箭头连接
- 节点之间使用 `ArrowRightCircle` 图标连接
- 箭头颜色: `text-gray-400`
- 保持现有的响应式布局（桌面横向，移动端纵向）

#### 2.5 影响文件
- `src/pages/Dashboard.tsx` - Supply Chain Pipeline 组件
- `src/data/mockData.ts` 或 `src/data/mockDataExtended.ts` - 新增 Mock 数据

---

## 📊 新增 Mock 数据需求

### 3.1 Customs 数据
```typescript
interface CustomsData {
  customsInProgress: number      // 清关中的批次数
  avgClearanceTime: number        // 平均清关时间（天）
  customsHold: number             // 被海关扣留的批次
  customsCompleted: number        // 已完成清关的批次
}
```

**示例数据**:
```javascript
const mockCustomsData = {
  customsInProgress: 3,
  avgClearanceTime: 3.2,
  customsHold: 1,
  customsCompleted: 12
}
```

### 3.2 Drayage 数据
```typescript
interface DrayageData {
  drayageInProgress: number       // 拖车进行中
  avgDrayageTime: number          // 平均拖车时间（天）
  drayageCompleted: number        // 已完成拖车
  drayageDelayed: number          // 延迟的拖车
}
```

**示例数据**:
```javascript
const mockDrayageData = {
  drayageInProgress: 5,
  avgDrayageTime: 1.8,
  drayageCompleted: 48,
  drayageDelayed: 2
}
```

### 3.3 Inventory Sync 数据
```typescript
interface InventorySyncData {
  syncStatus: 'Synced' | 'Syncing' | 'Error'
  lastSyncTime: string            // ISO 时间戳
  totalSynced: number             // 已同步的 SKU 数
  syncErrors: number              // 同步错误数
}
```

**示例数据**:
```javascript
const mockInventorySyncData = {
  syncStatus: 'Synced',
  lastSyncTime: '2024-11-18T10:30:00Z',
  totalSynced: 24,
  syncErrors: 0
}
```

---

## 🎨 UI/UX 考虑

### 4.1 响应式设计
- **桌面 (≥1024px)**: 8个节点横向排列，可能需要滚动或缩小节点尺寸
- **平板 (768-1023px)**: 考虑 2 行 × 4 列布局
- **移动 (<768px)**: 纵向堆叠，保持现有设计

### 4.2 视觉层次
- 节点大小一致
- 渐变色区分不同阶段
- 箭头清晰指示流向
- 统计数据易于阅读

### 4.3 交互设计
- 节点悬停效果（hover）
- 点击节点可跳转到对应页面（可选）
- 异常状态高亮显示（如 Customs Hold）

---

## 🔄 实施步骤建议

### Phase 1: 导航重构 (15 分钟)
1. 修改 `Layout.tsx` 中的导航配置
2. 更换图标（建议 `Truck` 或 `Ship`）
3. 测试移动端和桌面端导航

### Phase 2: Mock 数据准备 (20 分钟)
1. 在 `mockDataExtended.ts` 中添加新数据结构
2. 创建 Customs、Drayage、Inventory Sync 的 Mock 数据
3. 定义 TypeScript 接口

### Phase 3: Dashboard 重构 (30 分钟)
1. 修改 Supply Chain Pipeline 组件
2. 添加 8 个节点（替换现有 5 个）
3. 集成新的 Mock 数据
4. 调整响应式布局（处理 8 个节点的显示）

### Phase 4: 测试验证 (15 分钟)
1. 桌面端显示测试
2. 移动端响应式测试
3. 数据显示正确性验证
4. Linter 检查

**总预计时间**: 约 80 分钟

---

## ✅ 验收标准

### 5.1 导航菜单
- [ ] 一级菜单显示为 "Logistics"
- [ ] 图标符合物流主题
- [ ] Dashboard 是第一个子菜单
- [ ] 移动端和桌面端均正常显示

### 5.2 Supply Chain Pipeline
- [ ] 显示 8 个节点（按顺序）
- [ ] 每个节点有正确的图标、标题、描述
- [ ] 统计数据正确显示
- [ ] 渐变色美观且易区分
- [ ] 箭头连接清晰
- [ ] 响应式布局在所有设备上良好呈现

### 5.3 数据完整性
- [ ] 所有新增数据有对应的 Mock 数据
- [ ] TypeScript 类型定义完整
- [ ] 无 linter 错误
- [ ] 无 console 错误

### 5.4 文档
- [ ] 代码注释清晰
- [ ] 更新 PROJECT_SUMMARY.md（如需要）
- [ ] 生成变更总结文档

---

## 📝 问题与讨论

### Q1: 8 个节点在桌面端是否会过于拥挤？
**建议**: 
- 考虑减小节点宽度（如 `w-32` → `w-28`）
- 或使用横向滚动容器
- 或改为 2 行布局

### Q2: Logistics 图标选择？
**候选图标**:
- `Truck` - 卡车（陆运）
- `Ship` - 轮船（海运）
- `Plane` - 飞机（空运）
- `Package` - 包裹
- `ShipWheel` - 船舵

**推荐**: `Truck` 最通用，或使用 `Ship` 表示国际物流

### Q3: 节点顺序是否需要调整？
**当前顺序逻辑**:
```
采购 → 清关 → 国际物流 → 拖车 → 仓库履约 → 库存同步 → 成本
```

**疑问**: 
- Customs 通常在 Logistics 之后？（货物到港后清关）
- 还是在 Logistics 之前？（某些情况下出口清关）

**建议**: 如果是进口流程，顺序应为：
```
Marketplace → PO → Logistics → Customs → Drayage → Fulfillment → Inventory Sync → Cost
```

### Q4: Cost 节点是否应该独立？
**考虑**: Cost 贯穿整个流程，是否应该：
- 作为流程的最后一个节点？✅ (当前方案)
- 还是作为独立的横向信息展示？

**决策**: 保持在流程末尾，表示"最终落地成本"

---

## 🚀 实施优先级

### 高优先级 (Must Have)
- ✅ 导航菜单改名为 "Logistics"
- ✅ Dashboard 流程图包含 8 个节点
- ✅ 基本数据展示

### 中优先级 (Should Have)
- ⚡ 响应式布局优化
- ⚡ 节点点击交互
- ⚡ 异常状态高亮

### 低优先级 (Nice to Have)
- 🔮 动画效果（节点进入动画）
- 🔮 实时数据更新（WebSocket）
- 🔮 流程图导出功能

---

## 📌 注意事项

1. **保持现有功能**: 不影响其他页面的正常运行
2. **品牌一致性**: 保持紫色主题和 item.com 风格
3. **性能优化**: 8 个节点不应影响页面加载速度
4. **类型安全**: 所有新增数据都要有 TypeScript 类型
5. **测试覆盖**: 确保在不同设备和浏览器上测试

---

## 📚 相关文档

- `SCOPE1_PHASE1_IMPLEMENTATION.md` - Phase 1 实施总结
- `LAYOUT_UPDATE.md` - 布局更新文档
- `PROJECT_SUMMARY.md` - 项目概览

---

**需求文档版本**: v1.0  
**创建时间**: 2024-11-18  
**待审核**: ✅  
**待实施**: ⏳

