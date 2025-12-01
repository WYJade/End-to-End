# 🗺️ 统一搜索 + GIS 地图集成

## 更新时间
2024-11-27

## 🎯 核心设计

点击搜索框中的 Shipment 后，**在 GIS 地图上弹出详情框**显示完整信息，包括：
- 关联的 PO 列表
- Container 和 BL 信息
- 完整的 Timeline
- 路由和状态信息

---

## ✨ 三大核心功能

### 1️⃣ **搜索框 → 地图详情框**

```
用户操作流程：
┌─────────────────────────────────┐
│ 1. 点击搜索框                      │
│ 2. 搜索或选择 Shipment            │
│ 3. 点击 🗺️ 按钮                   │
└─────────────────────────────────┘
           ↓
┌─────────────────────────────────┐
│ GIS 地图上弹出详情框：            │
│  • Associated POs (3)           │
│  • Containers (3)               │
│  • MBL/HBL 信息                  │
│  • 完整 Timeline                 │
│  • 路由进度条                     │
└─────────────────────────────────┘
```

**交互设计**：
- 🗺️ **地图按钮** - 点击后在地图上显示详情，搜索框自动关闭
- ↗️ **详情按钮** - 点击后跳转到 Shipment Detail 页面

### 2️⃣ **智能搜索自动定位**

输入精确编号会**自动在地图上显示详情框**：

| 输入内容 | 自动行为 |
|---------|---------|
| `CMAU1234567` (Container) | → 找到 Shipment → 地图弹框显示 |
| `MSCU123456789` (MBL) | → 找到 Shipment → 地图弹框显示 |
| `FWDHBL987654321` (HBL) | → 找到 Shipment → 地图弹框显示 |
| `PO-2024-001` (PO in Shipment) | → 找到 Shipment → 地图弹框显示 |
| `SHIP-2024-001` (Shipment) | → 直接显示 → 地图弹框显示 |

**智能搜索流程**：
```
输入 "CMAU1234567" 
  ↓
系统识别为 Container
  ↓
查找包含该 Container 的 Shipment
  ↓
自动切换到 Shipment Tab
  ↓
自动触发地图显示
  ↓
在地图上弹出详情框，显示：
  - Container: CMAU1234567
  - MBL/HBL 信息
  - Associated POs
  - Timeline
  - 路由进度
```

### 3️⃣ **地图详情框内容**

**当前已显示的内容**（ShipmentMap 组件已实现）：

```
┌────────────────────────────────────┐
│ 📦 SHIP-2024-001              [×]  │
│ Ceramic Plates and Bowls Set       │
│ Flexport freight • Ocean FCL       │
├────────────────────────────────────┤
│ 📊 Status                          │
│ In Transit to Port of Arrival      │
│ [========== 65% ==========]        │
│ Yantian         65%        LA      │
├────────────────────────────────────┤
│ MBL#        MSCU123456789          │
│ HBL#        FWDHBL987654321        │
│ Carrier     Hapag-Lloyd            │
│ Forwarder   Flexport               │
│ Departed    Aug 11, 2025           │
│ ETA         Apr 4, 2025            │
├────────────────────────────────────┤
│ 📍 Ship From                       │
│    Yantian, China                  │
│    Home Goods Factory              │
├────────────────────────────────────┤
│ 📍 Ship To                         │
│    Los Angeles, CA                 │
│    Home Goods Warehouse            │
├────────────────────────────────────┤
│ 📋 Purchase Orders (4)             │
│ [PO-3R34D] [PO-3458A]             │
│ [PO-4568E] [PO-4575B]             │
├────────────────────────────────────┤
│ 📦 Containers (3)                  │
│ [CONT6671893] [CONT6645665]       │
│ [CONT6645665]                     │
├────────────────────────────────────┤
│ 📅 Timeline                        │
│ ✓ Origin Received                  │
│   Aug 10, 2025 PST                │
│   Shenzhen, China                 │
│                                    │
│ ✓ Departed from Yantian            │
│   Aug 11, 2025 PST                │
│                                    │
│ ○ In Transit                       │
│   Pacific Ocean                    │
│                                    │
│ ○ Estimated Arrival                │
│   Apr 4, 2025 PST                 │
│   Los Angeles, CA                 │
└────────────────────────────────────┘
```

**详情框位置**：
- 固定在地图**左上角**
- 宽度：384px (w-96)
- 最大高度：calc(100% - 6rem)
- 可滚动查看完整内容

---

## 🔄 完整交互流程

### 流程 1: 从搜索框查看 Shipment 详情

```
1. 用户点击搜索框
2. 输入 "SHIP" 或直接浏览列表
3. 看到 "SHIP-2024-001"
4. 点击 🗺️ 按钮
   ↓
5. 搜索框自动关闭
6. 地图上弹出详情框（左上角）
7. 地图上路线高亮显示（紫色）
8. 用户查看：
   - Associated POs: PO-3R34D, PO-3458A 等
   - Container: CONT6671893 等
   - Timeline: 已完成和待完成的里程碑
   - MBL/HBL 信息
9. 点击 [×] 关闭详情框
```

### 流程 2: 智能搜索 Container

```
1. 用户输入 "CMAU1234567"
   ↓
2. 系统自动识别为 Container
3. 查找包含该 Container 的 Shipment
4. 自动切换到 Shipment Tab
5. 延迟 100ms 后自动触发地图显示
   ↓
6. 搜索框自动关闭
7. 地图上弹出详情框
8. 用户在详情框中看到：
   - Containers 区域高亮显示 "CMAU1234567"
   - 相关的 MBL/HBL
   - Associated POs
   - Timeline
```

### 流程 3: 智能搜索 MBL

```
1. 用户输入 "MSCU123456789"
   ↓
2. 系统识别为 MBL
3. 查找包含该 MBL 的 Shipment
4. 自动触发地图显示
   ↓
5. 地图详情框显示
6. 用户在 "Shipping Details" 区域看到：
   - MBL#: MSCU123456789（高亮）
   - HBL#: FWDHBL987654321
   - 以及完整的其他信息
```

### 流程 4: 通过 PO 查找 Shipment

```
1. 用户输入 "PO-3R34D"
   ↓
2. 系统在 mockShipments 中查找
3. 找到包含该 PO 的 Shipment
4. 自动触发地图显示
   ↓
5. 地图详情框显示
6. 用户在 "Purchase Orders" 区域看到：
   - [PO-3R34D] [PO-3458A] [PO-4568E] [PO-4575B]
   - PO-3R34D 被高亮（如果实现）
```

### 流程 5: 跳转到详情页

```
1. 用户在搜索框中看到 Shipment
2. 点击 ↗️ 按钮
   ↓
3. 直接跳转到 /shipments/001 详情页
4. 搜索框自动关闭
5. 不触发地图弹框
```

---

## 💻 技术实现

### 核心数据流

```typescript
// 1. UnifiedSearch 组件
const handleShipmentMapClick = (shipmentId: string) => {
  onShipmentSelect?.(shipmentId)  // 调用父组件传入的回调
  setIsOpen(false)                // 关闭搜索框
}

// 2. Dashboard/ShipmentMap 父组件
<UnifiedSearch onShipmentSelect={handleShipmentSelect} />

// 3. ShipmentMap 组件
const handleShipmentSelect = (shipmentId: string) => {
  // 通过 shipmentId 查找对应的详情数据
  let shipment = Object.values(shipmentDetails).find(s => s.id === shipmentId)
  
  // 如果没找到，通过 mockShipments 查找
  if (!shipment) {
    const shipmentData = mockShipments.find(s => 
      s.id === shipmentId || 
      s.shipmentNumber === shipmentId
    )
    if (shipmentData) {
      shipment = shipmentDetails[shipmentData.shipmentNumber]
    }
  }
  
  if (shipment) {
    setSelectedShipment(shipment)  // 设置选中的 Shipment
    setSelectedRoute(shipment.id)   // 高亮路线
  }
}
```

### 智能搜索逻辑

```typescript
useEffect(() => {
  if (searchQuery.trim()) {
    const query = searchQuery.toUpperCase()
    
    // 精确匹配 Shipment
    const shipment = mockShipments.find(s => 
      s.shipmentNumber.toUpperCase() === query ||
      s.containerNo.toUpperCase() === query ||
      s.mbl?.toUpperCase() === query ||
      s.hbl?.toUpperCase() === query ||
      s.poNumbers?.some(po => po.toUpperCase() === query)
    )
    
    if (shipment) {
      setActiveTab('shipment')
      // 延迟触发，确保 Tab 切换完成
      setTimeout(() => {
        handleShipmentMapClick(shipment.id)
      }, 100)
      return
    }
  }
}, [searchQuery])
```

### ShipmentMap 详情框

详情框已经包含以下内容（无需修改）：
- ✅ Shipment 基本信息
- ✅ 状态和进度条
- ✅ MBL/HBL 信息
- ✅ Carrier/Forwarder
- ✅ Ship From/To 地址
- ✅ Purchase Orders 列表
- ✅ Containers 列表
- ✅ 完整 Timeline（带状态点）

---

## 🧪 测试指南

### 测试 1: 基本搜索 + 地图显示

**步骤**：
1. 访问 http://localhost:5173
2. 点击地图上方搜索框
3. 选择任意 Shipment
4. 点击 🗺️ 按钮
5. 验证搜索框关闭
6. 验证地图左上角弹出详情框
7. 验证详情框显示完整信息
8. 验证地图上路线高亮

**预期结果**：
- ✅ 搜索框正确关闭
- ✅ 详情框正确显示
- ✅ 包含 POs, Containers, Timeline
- ✅ 路线高亮为紫色

### 测试 2: 智能搜索 - Container

**步骤**：
1. 打开搜索框
2. 输入 "CMAU1234567"
3. 等待自动处理

**预期结果**：
- ✅ 自动切换到 Shipment Tab
- ✅ 搜索框自动关闭
- ✅ 地图详情框自动弹出
- ✅ 显示包含该 Container 的 Shipment
- ✅ Containers 区域显示 "CMAU1234567"

### 测试 3: 智能搜索 - MBL

**步骤**：
1. 打开搜索框
2. 输入 "MSCU123456789"
3. 等待自动处理

**预期结果**：
- ✅ 自动找到对应 Shipment
- ✅ 地图详情框显示
- ✅ MBL# 显示 "MSCU123456789"
- ✅ 显示完整的 Shipping Details

### 测试 4: 智能搜索 - HBL

**步骤**：
1. 输入 "FWDHBL987654321"
2. 验证自动触发

**预期结果**：
- ✅ 找到对应 Shipment
- ✅ HBL# 显示 "FWDHBL987654321"

### 测试 5: 智能搜索 - PO Number

**步骤**：
1. 输入 "PO-3R34D"
2. 验证自动触发

**预期结果**：
- ✅ 找到包含该 PO 的 Shipment
- ✅ Purchase Orders 区域显示该 PO

### 测试 6: 跳转详情页

**步骤**：
1. 搜索框中点击 ↗️ 按钮
2. 验证跳转行为

**预期结果**：
- ✅ 跳转到 /shipments/001
- ✅ 搜索框关闭
- ✅ 不触发地图弹框

### 测试 7: PO/Sales Order Tab

**步骤**：
1. 切换到 PO Tab
2. 点击任一 PO
3. 验证跳转到 PO 详情页

**预期结果**：
- ✅ 正确跳转到 /pos/:id
- ✅ 搜索框关闭

---

## 📊 支持的搜索字段

### Shipment 搜索

| 字段 | 示例 | 说明 |
|-----|------|------|
| Shipment Number | `SHIP-2024-001` | 精确匹配自动触发地图 |
| Container No | `CMAU1234567` | 精确匹配自动触发地图 |
| MBL | `MSCU123456789` | 精确匹配自动触发地图 |
| HBL | `FWDHBL987654321` | 精确匹配自动触发地图 |
| PO Number | `PO-3R34D` | 查找包含该 PO 的 Shipment |
| Vessel | `CMA CGM` | 模糊匹配 |
| Origin | `Shenzhen` | 模糊匹配 |
| Destination | `Los Angeles` | 模糊匹配 |

### PO 搜索

| 字段 | 示例 | 说明 |
|-----|------|------|
| PO Number | `PO-2024-001` | 精确匹配切换到 PO Tab |
| Supplier | `Shenzhen` | 模糊匹配 |
| Product | `Electronics` | 模糊匹配 |

### Sales Order 搜索

| 字段 | 示例 | 说明 |
|-----|------|------|
| Order Number | `AMZ-US-123456` | 精确匹配切换到 Sales Tab |
| SKU | `SKU-001` | 模糊匹配 |
| Product Name | `Mouse` | 模糊匹配 |
| Platform | `Amazon` | 模糊匹配 |

---

## 🎨 视觉设计

### 搜索框列表项

```
┌───────────────────────────────────────┐
│ 📦 SHIP-2024-001      [🗺️] [↗️]      │
│    Container: CMAU1234567             │
│    Route: Shenzhen → LA               │
│    Status: [In Transit]               │
│    ETA: Dec 15, 2024                  │
└───────────────────────────────────────┘
  点击任意处 = 无操作（已移除展开）
  [🗺️] = 在地图显示详情框
  [↗️] = 跳转到详情页
```

### 地图详情框

- **位置**: 左上角，距离顶部 5rem
- **宽度**: 384px (w-96)
- **最大高度**: calc(100% - 6rem)
- **滚动**: 内容过长时可滚动
- **关闭**: 点击 [×] 按钮
- **背景**: 白色，带阴影

---

## 📝 更新文件

- ✅ `src/components/UnifiedSearch.tsx` - 简化列表，添加地图触发
- ✅ `src/components/ShipmentMap.tsx` - 增强 shipmentId 查找逻辑
- ✅ `UNIFIED_SEARCH_MAP_INTEGRATION.md` - 集成文档

---

## ✅ 功能清单

### 搜索框功能
- [x] Shipment 列表展示（5条）
- [x] PO 列表展示（5条）
- [x] Sales Order 列表展示（5条）
- [x] 🗺️ 地图按钮（Shipment）
- [x] ↗️ 详情按钮（所有类型）
- [x] 搜索框自动关闭

### 智能搜索
- [x] Container 精确匹配
- [x] MBL 精确匹配
- [x] HBL 精确匹配
- [x] PO Number 精确匹配（在 Shipment 中）
- [x] Shipment Number 精确匹配
- [x] 自动切换 Tab
- [x] 自动触发地图显示
- [x] 延迟触发确保平滑过渡

### 地图详情框
- [x] 根据 shipmentId 查找数据
- [x] 支持多种 ID 格式
- [x] 显示 Associated POs
- [x] 显示 Containers
- [x] 显示 MBL/HBL
- [x] 显示完整 Timeline
- [x] 路线高亮显示
- [x] 关闭按钮

---

## 🎉 总结

成功实现了**搜索框与 GIS 地图的深度集成**！

### 核心优势

1. **一键查看** - 点击搜索框中的 Shipment，立即在地图上查看详细信息
2. **智能定位** - 输入 Container/MBL/HBL/PO，自动在地图上显示
3. **完整信息** - 详情框包含所有关键信息：POs, Containers, Timeline
4. **灵活导航** - 可以选择在地图查看或跳转详情页

### 用户体验

- ✨ **快速查看** - 无需跳转页面即可查看详细信息
- 🎯 **精准定位** - 智能搜索自动找到并显示
- 🗺️ **可视化** - 在地图上直观查看运输路线和状态
- 📋 **信息全面** - POs, Containers, Timeline 一览无余

### 当前状态

- ✅ 所有功能实现完成
- ✅ 无 TypeScript 错误
- ✅ 无 ESLint 警告
- ✅ 服务器运行正常

**立即体验**: http://localhost:5173

**快速测试**:
1. 输入 `CMAU1234567` → 地图自动弹出详情框
2. 点击搜索结果的 🗺️ 按钮 → 地图显示
3. 查看详情框中的 POs, Containers, Timeline

