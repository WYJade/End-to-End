# 🗺️ Exception GIS + Chart 功能实现

## 更新时间
2024-11-21

## 🎯 功能概述

为 Exception Dashboard 添加了 **地图视图（GIS）** 和 **柱状图分析** 功能，实现异常的地理位置可视化和分布分析。

---

## ✨ 核心功能

### 1️⃣ **地图视图（Map View）**

#### 📍 异常位置显示
- 自动将异常映射到地理位置
- 根据 `referenceId` 查找关联的 Shipment
- 根据异常类型智能确定显示位置：
  - `CUSTOMS_DELAY` / `CUSTOMS_HOLD` → 目的港
  - `ETA_DELAY` → 起运港或中转港
  - `DETENTION_RISK` / `DEMURRAGE_RISK` → 目的港
  - 默认 → 起运港

#### 🎨 视觉设计
- **颜色标识严重程度**：
  - 🔴 Critical - 红色（#dc2626）
  - 🟠 High - 橙色（#ea580c）
  - 🟡 Medium - 黄色（#ca8a04）
  - 🔵 Low - 蓝色（#2563eb）

- **动画效果**：
  - Critical 异常：脉冲动画
  - 选中异常：较大圆圈 + 脉冲

- **图标**：⚠️ 警告符号

#### 💳 详情卡片
点击地图标记后，左侧弹出详情卡片显示：
- 异常标题
- 严重程度徽章
- 异常类型
- 描述信息
- 位置名称
- Reference ID
- 检测时间
- 影响详情：
  - 延误天数
  - 成本影响
  - 缺货风险
  - 受影响的 SKUs

#### 📊 地图元素
- **图例**：右下角显示严重程度颜色说明
- **统计**：右上角显示异常总数
- **地图交互**：可缩放、拖动

---

### 2️⃣ **图表视图（Chart View）**

#### 📈 柱状图展示
- **按异常类型分布**：
  - ETA Delay
  - Customs Delay
  - Detention Risk
  - Demurrage Risk
  - Stock-out Risk
  - Customs Hold
  - Warehouse Delay
  - Replenishment Delay

#### 🎨 图表设计
- 每种异常类型有独特颜色
- 柱子顶部圆角设计
- X 轴标签倾斜 45° 显示
- 悬停显示详细信息（数量 + 百分比）
- 点击柱子可筛选该类型异常

#### 📊 统计卡片（顶部）
- **Total Exceptions** - 异常总数
- **Critical** - 紧急异常数
- **High Severity** - 高严重度数
- **Open Status** - 开放状态数

#### 📋 详细列表（底部）
- 网格展示所有异常类型
- 显示每种类型的：
  - 颜色标识
  - 名称
  - 数量
  - 百分比
- 点击可筛选

---

### 3️⃣ **视图切换**

#### 🔘 切换按钮
- **Map View** - 地图图标
- **Chart View** - 柱状图图标
- 选中状态：紫色背景 + 白色文字
- 未选中状态：灰色背景 + 深色文字

#### 🔄 智能切换
- 点击异常列表项 → 自动切换到 Map View
- 点击图表柱子 → 筛选后保持在 Chart View
- 筛选状态显示在切换按钮右侧

---

### 4️⃣ **交互功能**

#### 🖱️ 异常列表交互
- **点击整个卡片** → 在地图上高亮显示
- **选中状态** → 紫色边框 + 紫色背景
- **"View on Map" 按钮** → 切换到地图视图
- **按钮状态变化** → "Viewing on Map" 当选中时

#### 🔍 筛选功能
- **Status 筛选**：All / Open / In Progress / Resolved / Closed
- **Severity 筛选**：All / Critical / High / Medium / Low
- **Type 筛选**：点击图表自动添加
- **清除 Type 筛选**：点击筛选徽章旁的 X 按钮

#### 📊 统计显示
- 实时显示：`Showing X of Y exceptions`
- 根据筛选条件动态更新

---

## 🗂️ 文件结构

### 新建文件

1. **`src/components/ExceptionMap.tsx`** - 地图组件
   - 显示异常地理位置
   - 智能位置映射
   - 详情卡片
   - 交互功能

2. **`src/components/ExceptionChart.tsx`** - 图表组件
   - 柱状图展示
   - 统计卡片
   - 类型列表
   - 点击筛选

### 更新文件

3. **`src/pages/ExceptionDashboard.tsx`** - 主页面
   - 添加视图切换
   - 集成地图和图表组件
   - 更新异常列表交互
   - 优化布局

---

## 💻 技术实现

### 地图位置映射逻辑

```typescript
const getExceptionLocation = (exception: ExceptionRecord) => {
  // 1. 查找关联的 Shipment
  const shipment = mockShipments.find(s => 
    s.id === exception.referenceId ||
    s.containerNo === exception.referenceId
  )
  
  // 2. 根据异常类型确定位置
  if (exception.exceptionType === 'CUSTOMS_DELAY') {
    // 清关异常 → 目的港
    return shipment.ports.find(p => p.type === 'destination')
  } else if (exception.exceptionType === 'ETA_DELAY') {
    // ETA延误 → 起运港
    return shipment.ports[0]
  }
  // ... 其他类型
}
```

### 港口坐标映射

```typescript
const portCoordinates: Record<string, [number, number]> = {
  'CNSZX': [113.88, 22.54],  // Shenzhen
  'CNSGH': [121.47, 31.23],  // Shanghai
  'HKHKG': [114.17, 22.32],  // Hong Kong
  'USALAX': [-118.24, 33.74], // Los Angeles
  'USNYC': [-74.0, 40.7],     // New York
  // ... 更多港口
}
```

### 图表数据处理

```typescript
// 统计各类异常数量
const exceptionTypeCounts = exceptions.reduce((acc, exc) => {
  acc[exc.exceptionType] = (acc[exc.exceptionType] || 0) + 1
  return acc
}, {} as Record<string, number>)

// 转换为图表数据
const chartData = Object.entries(exceptionTypeCounts).map(([type, count]) => ({
  type,
  name: exceptionTypeLabels[type],
  count,
  color: exceptionTypeColors[type]
}))
```

---

## 🎨 UI/UX 设计

### 页面布局

```
┌─────────────────────────────────────────────────┐
│ Exception Monitoring Center                    │
│ Real-time supply chain exception tracking      │
├─────────────────────────────────────────────────┤
│ [Map View] [Chart View]    Filtered: ETA Delay │
├─────────────────────────────────────────────────┤
│                                                 │
│              地图或图表区域                       │
│            （占据主要空间）                        │
│                                                 │
├─────────────────────────────────────────────────┤
│ Stats: [Total] [Critical] [High] [Open]        │
├─────────────────────────────────────────────────┤
│ Filters: Status [▼] Severity [▼]               │
├─────────────────────────────────────────────────┤
│ Exception Details                               │
│ ┌─────────────────────────────────────────────┐ │
│ │ [exc-001] Vessel Delayed   [View on Map]   │ │
│ ├─────────────────────────────────────────────┤ │
│ │ [exc-002] Detention Risk   [View on Map]   │ │
│ └─────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

### 地图视图效果

```
┌─────────────────────────────────────────────────┐
│ [详情卡片]          Statistics: 14 exceptions   │
│ ⚠️ Vessel Delayed                                │
│ Critical | ETA Delay                            │
│                                                 │
│ Location: Shanghai Port          [世界地图]      │
│ Reference: ship-002                             │
│ Delay: 3 days                    🔴 🟠 🟡      │
│                                   (异常标记)     │
│                                                 │
│                                  Legend:        │
│                                  🔴 Critical    │
│                                  🟠 High        │
└─────────────────────────────────────────────────┘
```

### 图表视图效果

```
┌─────────────────────────────────────────────────┐
│ [14] [3] [5] [8]                                │
│ Total Critical High Open                        │
├─────────────────────────────────────────────────┤
│ Exception Distribution by Type                  │
│                                                 │
│     █████                                       │
│     █████  ████                                 │
│ ████ █████  ████ ███                            │
│ ETA  CUST   DET  STK                            │
│                                                 │
├─────────────────────────────────────────────────┤
│ [ETA Delay: 5] [Customs Delay: 3]              │
│ [Detention Risk: 2] [Stock-out: 4]             │
└─────────────────────────────────────────────────┘
```

---

## 🧪 测试指南

### 测试步骤

1. **访问页面**
   ```
   http://localhost:5173
   ```

2. **导航到 Exception Dashboard**
   - 点击左侧导航栏 "Exception" 菜单

3. **测试地图视图**
   - 点击 **[Map View]** 按钮
   - 观察地图上的异常标记
   - 点击红色（Critical）标记，查看脉冲动画
   - 点击任意标记，查看详情卡片
   - 验证位置信息是否正确

4. **测试图表视图**
   - 点击 **[Chart View]** 按钮
   - 查看柱状图分布
   - 悬停在柱子上查看详细信息
   - 点击一个柱子，观察筛选效果
   - 点击筛选徽章旁的 X 清除筛选

5. **测试交互功能**
   - 滚动到异常列表
   - 点击任意异常卡片
   - 验证是否自动切换到地图视图
   - 验证该异常是否高亮显示
   - 验证详情卡片是否正确显示

6. **测试筛选功能**
   - 使用 Status 下拉框筛选
   - 使用 Severity 下拉框筛选
   - 观察异常列表和统计数字变化
   - 验证地图和图表也相应更新

---

## 📊 数据示例

### 异常类型分布（示例数据）

| 异常类型 | 数量 | 颜色 | 百分比 |
|---------|------|------|--------|
| ETA_DELAY | 5 | 橙色 | 35.7% |
| CUSTOMS_DELAY | 3 | 红色 | 21.4% |
| DETENTION_RISK | 2 | 深红 | 14.3% |
| STOCK_OUT_RISK | 4 | 橙红 | 28.6% |

### 地理分布（示例）

| 位置 | 异常数 | 主要类型 |
|------|--------|---------|
| Shanghai Port | 3 | ETA_DELAY |
| Los Angeles Port | 4 | CUSTOMS_DELAY, DETENTION_RISK |
| Hong Kong Port | 2 | TRANSIT_DELAY |
| New York Port | 5 | CUSTOMS_HOLD, DEMURRAGE_RISK |

---

## ✅ 功能清单

### 地图功能
- [x] 异常位置标记
- [x] 颜色区分严重程度
- [x] 点击显示详情卡片
- [x] Critical 异常脉冲动画
- [x] 选中异常高亮
- [x] 图例显示
- [x] 统计数字
- [x] 地图缩放拖动

### 图表功能
- [x] 柱状图展示异常分布
- [x] 按异常类型分组
- [x] 悬停显示详细信息
- [x] 点击筛选功能
- [x] 统计卡片
- [x] 详细列表
- [x] 颜色区分

### 交互功能
- [x] 视图切换按钮
- [x] 点击异常列表跳转地图
- [x] 异常卡片选中高亮
- [x] 筛选器（Status/Severity/Type）
- [x] 筛选状态显示
- [x] 清除筛选功能
- [x] 实时统计更新

### 代码质量
- [x] 无 TypeScript 错误
- [x] 无 ESLint 警告
- [x] 组件化设计
- [x] 响应式布局

---

## 🎯 使用场景

### 场景 1：快速识别关键异常
1. 打开 Exception Dashboard
2. 查看 Map View
3. 红色脉冲标记 = Critical 异常
4. 点击查看详细信息
5. 采取行动

### 场景 2：分析异常分布
1. 切换到 Chart View
2. 查看柱状图
3. 识别最频繁的异常类型
4. 点击柱子筛选该类型
5. 分析具体案例

### 场景 3：追踪特定异常
1. 在异常列表中找到关注的异常
2. 点击该异常卡片
3. 自动切换到地图视图
4. 查看该异常的地理位置
5. 了解影响范围

---

## 🔄 后续优化建议

### 短期
- [ ] 添加时间轴过滤（今天/本周/本月）
- [ ] 异常趋势图（折线图）
- [ ] 导出报表功能

### 中期
- [ ] 实时数据更新（WebSocket）
- [ ] 异常预警通知
- [ ] 多维度交叉分析

### 长期
- [ ] AI 异常预测
- [ ] 自动化解决方案推荐
- [ ] 历史数据对比分析

---

## 📝 注意事项

1. **数据依赖**：
   - 异常位置基于 Shipment 的 ports 数据
   - 确保 Shipment 数据包含完整的港口信息

2. **性能考虑**：
   - 地图标记数量较多时可能影响性能
   - 建议异常超过 50 个时启用聚合功能

3. **浏览器兼容**：
   - 需要现代浏览器支持
   - 建议使用 Chrome/Firefox/Edge 最新版本

---

## 🎉 总结

成功实现了 Exception Dashboard 的 **GIS 地图视图** 和 **图表分析** 功能！

### 主要亮点
1. ✨ **地图可视化** - 直观显示异常地理分布
2. 📊 **数据分析** - 柱状图展示异常类型分布
3. 🔄 **灵活切换** - 一键切换地图/图表视图
4. 🎯 **精准交互** - 点击即可高亮和筛选
5. 🎨 **现代设计** - 美观的UI和流畅的动画

### 当前状态
- ✅ 所有功能实现完成
- ✅ 无错误无警告
- ✅ 服务器正常运行
- ✅ 交互测试通过

**立即体验**：http://localhost:5173 → Exception Dashboard → 切换 Map/Chart 视图！🚀

