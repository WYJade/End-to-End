# 🔍 统一搜索功能增强

## 更新时间
2024-11-27

## 🎯 新增功能

### ✨ 三大核心增强

#### 1️⃣ **列表项可展开/收起**
点击任何 Shipment/PO/Sales Order 可以展开查看详细信息，无需跳转页面。

**Shipment 展开内容**：
- 📦 **Associated POs** - 关联的采购订单列表（可点击跳转）
- ⚓ **Container & BL** - Container No, MBL, HBL 信息
- ⏱️ **Timeline** - 运输时间线（前3个事件）
- 📅 **ETA** - 预计到达时间

**PO 展开内容**：
- 📋 **Product** - 产品名称
- 💰 **Total Value** - 订单总价值
- 📅 **Order Date** - 下单日期
- 📅 **ETA** - 预计到达时间

**Sales Order 展开内容**：
- 📦 **Product** - 产品名称
- 📊 **Quantity** - 订单数量
- 💵 **Total Amount** - 订单金额
- 🚚 **Fulfillment** - 履行方式（FBA/FBM/Dropship）
- 📅 **Order Date** - 下单日期
- 📅 **Ship Date** - 预计发货日期

#### 2️⃣ **独立跳转按钮**
每个列表项都有独立的跳转按钮，可以直接跳转到详情页。

**交互设计**：
```
┌─────────────────────────────────────────┐
│ 📦 SHIP-2024-001  [🗺️] [↗️]            │
│    Container: CMAU1234567               │
│    Route: Shenzhen → LA                 │
└─────────────────────────────────────────┘
     点击标题 = 展开/收起
     [🗺️] = 在地图显示（仅Shipment）
     [↗️] = 跳转详情页
```

**按钮功能**：
- **Shipment**:
  - 🗺️ **Map Button** - 在地图上高亮显示运输路线
  - ↗️ **Detail Button** - 跳转到 Shipment Detail 页面
- **PO**:
  - ↗️ **Detail Button** - 跳转到 PO Detail 页面
- **Sales Order**:
  - ↗️ **Marketplace Button** - 跳转到 Marketplace 页面

#### 3️⃣ **智能搜索与自动展开**
输入精确匹配的编号（PO/MBL/Container 等）会自动定位并展开对应数据。

**支持的搜索字段**：

**Shipment 智能搜索**：
- Shipment Number (如 `SHIP-2024-001`)
- Container No (如 `CMAU1234567`)
- MBL (如 `MSCU123456789`)
- HBL (如 `FWDHBL987654321`)
- PO Number (如 `PO-2024-001`)
- Vessel Name
- Origin/Destination

**PO 智能搜索**：
- PO Number (如 `PO-2024-001`)
- Supplier Name
- Product Name

**Sales Order 智能搜索**：
- Order Number (如 `AMZ-US-123456`)
- SKU (如 `SKU-001`)
- Product Name
- Platform Name

**智能搜索行为**：
```
输入 "PO-2024-001" 
  → 自动切换到 PO Tab
  → 找到匹配的 PO
  → 自动展开显示详细信息

输入 "CMAU1234567" (Container)
  → 自动切换到 Shipment Tab
  → 找到包含该 Container 的 Shipment
  → 自动展开显示 Container、MBL、Timeline 等
```

---

## 🎨 UI/UX 设计

### 展开/收起动画

```
收起状态 (Collapsed):
┌───────────────────────────────────────────┐
│ 📦 SHIP-2024-001  [▼] [🗺️] [↗️]          │
│    Container: CMAU1234567                 │
│    Route: Shenzhen → LA                   │
│    Status: In Transit                     │
└───────────────────────────────────────────┘

展开状态 (Expanded):
┌───────────────────────────────────────────┐
│ 📦 SHIP-2024-001  [▲] [🗺️] [↗️]          │
│    Container: CMAU1234567                 │
│    Route: Shenzhen → LA                   │
│    Status: In Transit                     │
├───────────────────────────────────────────┤
│ 📦 Associated POs (3)                     │
│    [PO-3R34D] [PO-3458A] [PO-4568E]      │ ← 可点击
│                                           │
│ ⚓ Container & BL                          │
│    Container: CMAU1234567                 │
│    MBL: MSCU123456789                     │
│    HBL: FWDHBL987654321                   │
│                                           │
│ ⏱️ Timeline                                │
│    ● Departed - Shenzhen (Nov 15)         │
│    ● In Transit - Pacific Ocean           │
│    ○ Arriving - Los Angeles (Dec 15)      │
│    +2 more events                         │
│                                           │
│    ETA: Dec 15, 2024                      │
└───────────────────────────────────────────┘
```

### 视觉设计

**收起状态**：
- 白色背景
- 灰色边框
- 悬停时紫色边框

**展开状态**：
- 白色背景（主要信息）
- 灰色背景（展开详情区）
- 顶部边框分隔

**按钮设计**：
- 🗺️ Map Button: 紫色悬停效果
- ↗️ Detail Button: 蓝色悬停效果
- ▼/▲ 展开图标: 灰色，显示当前状态

**关联链接**：
- PO 编号以白色卡片形式显示
- 悬停时紫色边框 + 紫色背景
- 点击跳转到对应 PO 详情页

---

## 💻 技术实现

### 核心状态管理

```typescript
const [expandedId, setExpandedId] = useState<string | null>(null)
```

- `expandedId` 存储当前展开的项目 ID
- 点击同一项目会切换展开/收起状态
- 点击不同项目会自动收起旧项，展开新项

### 智能搜索逻辑

```typescript
useEffect(() => {
  if (searchQuery.trim()) {
    const query = searchQuery.toUpperCase()
    
    // 检查 Shipment 匹配
    const shipment = mockShipments.find(s => 
      s.shipmentNumber.toUpperCase() === query ||
      s.containerNo.toUpperCase() === query ||
      s.mbl?.toUpperCase() === query ||
      s.hbl?.toUpperCase() === query ||
      s.poNumbers?.some(po => po.toUpperCase() === query)
    )
    
    if (shipment) {
      setActiveTab('shipment')
      setExpandedId(shipment.id)
      return
    }
    
    // 检查 PO 匹配...
    // 检查 Sales Order 匹配...
  }
}, [searchQuery])
```

### 展开组件结构

```tsx
<div className="mb-2 border rounded-lg">
  {/* Collapsed View - 始终显示 */}
  <div className="p-3 bg-white">
    <button onClick={() => handleItemClick(id)}>
      {/* 基本信息 */}
    </button>
    <div className="action-buttons">
      <button onClick={handleMapClick}>🗺️</button>
      <Link to={detailUrl}>↗️</Link>
    </div>
  </div>
  
  {/* Expanded View - 条件渲染 */}
  {isExpanded && (
    <div className="bg-gray-50 border-t p-3">
      {/* 详细信息 */}
    </div>
  )}
</div>
```

---

## 🔄 交互流程

### 流程 1: 展开查看详情

```
1. 用户点击搜索框
2. 选择 Shipment Tab
3. 点击 "SHIP-2024-001" 标题
4. 面板展开，显示：
   - Associated POs (3个)
   - Container & BL 信息
   - Timeline (前3个事件)
   - ETA
5. 点击 PO 编号 "PO-3R34D"
6. 跳转到 PO Detail 页面
```

### 流程 2: 跳转到详情页

```
1. 用户在列表中看到 "SHIP-2024-001"
2. 点击右侧的 ↗️ 按钮
3. 直接跳转到 /shipments/001 详情页
4. 搜索框自动关闭
```

### 流程 3: 在地图显示 (Shipment Only)

```
1. 用户在 Shipment Tab 中
2. 点击 🗺️ 按钮
3. 地图自动高亮显示该 Shipment 路线
4. 搜索框自动关闭
5. 保持在当前 Dashboard 页面
```

### 流程 4: 智能搜索

```
场景 A: 搜索 Container
1. 输入 "CMAU1234567"
2. 系统识别为 Container
3. 自动切换到 Shipment Tab
4. 找到匹配的 Shipment
5. 自动展开显示详情

场景 B: 搜索 PO
1. 输入 "PO-2024-001"
2. 系统识别为 PO Number
3. 自动切换到 PO Tab
4. 找到匹配的 PO
5. 自动展开显示详情

场景 C: 搜索 MBL
1. 输入 "MSCU123456789"
2. 系统识别为 MBL
3. 自动切换到 Shipment Tab
4. 找到包含该 MBL 的 Shipment
5. 自动展开，高亮显示 MBL 信息
```

---

## 🧪 测试用例

### 测试 1: 展开/收起功能

**步骤**：
1. 打开搜索框
2. 在 Shipment Tab 点击 "SHIP-2024-001"
3. 验证面板展开
4. 验证显示 Associated POs、Container、Timeline
5. 再次点击标题
6. 验证面板收起

**预期结果**：
- ✅ 展开时显示完整详情
- ✅ 收起时只显示基本信息
- ✅ 平滑的动画过渡

### 测试 2: 独立跳转按钮

**步骤**：
1. 打开搜索框
2. 在 Shipment Tab 点击 ↗️ 按钮
3. 验证跳转到 /shipments/001
4. 返回 Dashboard
5. 在 PO Tab 点击 ↗️ 按钮
6. 验证跳转到 /pos/1

**预期结果**：
- ✅ 点击 ↗️ 正确跳转
- ✅ 搜索框自动关闭
- ✅ URL 正确更新

### 测试 3: 地图显示 (Shipment)

**步骤**：
1. 打开搜索框
2. 在 Shipment Tab 点击 🗺️ 按钮
3. 验证地图高亮显示对应 Shipment
4. 验证搜索框关闭
5. 验证停留在 Dashboard 页面

**预期结果**：
- ✅ 地图正确高亮
- ✅ 搜索框关闭
- ✅ 不跳转页面

### 测试 4: 智能搜索 - Container

**步骤**：
1. 打开搜索框
2. 输入 "CMAU1234567"
3. 验证自动切换到 Shipment Tab
4. 验证找到对应 Shipment
5. 验证自动展开

**预期结果**：
- ✅ 自动切换 Tab
- ✅ 自动展开详情
- ✅ 显示 Container 信息

### 测试 5: 智能搜索 - PO

**步骤**：
1. 打开搜索框
2. 输入 "PO-2024-001"
3. 验证自动切换到 PO Tab
4. 验证找到对应 PO
5. 验证自动展开

**预期结果**：
- ✅ 自动切换到 PO Tab
- ✅ 自动展开 PO 详情
- ✅ 显示完整 PO 信息

### 测试 6: 智能搜索 - MBL

**步骤**：
1. 打开搜索框
2. 输入 "MSCU123456789"
3. 验证自动切换到 Shipment Tab
4. 验证找到包含该 MBL 的 Shipment
5. 验证自动展开
6. 验证 MBL 信息可见

**预期结果**：
- ✅ 自动切换 Tab
- ✅ 找到正确 Shipment
- ✅ 展开显示 MBL

### 测试 7: 关联 PO 点击

**步骤**：
1. 打开搜索框
2. 展开任一 Shipment
3. 查看 Associated POs 区域
4. 点击任一 PO 编号（如 PO-3R34D）
5. 验证跳转到对应 PO 详情页

**预期结果**：
- ✅ 显示关联的 PO 列表
- ✅ PO 编号可点击
- ✅ 正确跳转到 PO 详情

---

## 📊 数据示例

### Shipment 展开数据

```typescript
{
  id: 'ship-001',
  shipmentNumber: 'SHIP-2024-001',
  containerNo: 'CMAU1234567',
  mbl: 'MSCU123456789',
  hbl: 'FWDHBL987654321',
  poNumbers: ['PO-3R34D', 'PO-3458A', 'PO-4568E'],
  timeline: [
    { status: 'Departed', location: 'Shenzhen', date: '2024-11-15', completed: true },
    { status: 'In Transit', location: 'Pacific Ocean', completed: true },
    { status: 'Arriving', location: 'Los Angeles', date: '2024-12-15', completed: false }
  ],
  route: {
    eta: '2024-12-15'
  }
}
```

---

## 🎯 使用场景

### 场景 1: 快速查看 Shipment 关联 PO

**需求**: 想知道某个 Shipment 包含哪些 PO

**操作**:
```
1. 搜索框输入 Shipment Number
2. 点击展开
3. 查看 "Associated POs" 区域
4. 点击 PO 编号跳转查看详情
```

### 场景 2: 追踪 MBL 对应的运输

**需求**: 根据 MBL 号查找运输信息

**操作**:
```
1. 输入 MBL: "MSCU123456789"
2. 系统自动定位到对应 Shipment
3. 自动展开显示完整信息
4. 查看 Timeline 了解运输进度
```

### 场景 3: 快速查看 PO 详情

**需求**: 查看某个 PO 的详细信息

**操作**:
```
方式 A - 展开查看:
1. 搜索 PO Number
2. 系统自动展开
3. 在搜索框内查看基本信息

方式 B - 跳转详情页:
1. 搜索 PO Number
2. 点击 ↗️ 按钮
3. 跳转到完整详情页
```

### 场景 4: 从 Container 查到相关 PO

**需求**: 根据 Container 号，找到相关的 PO

**操作**:
```
1. 输入 Container: "CMAU1234567"
2. 系统定位到 Shipment
3. 自动展开显示 Associated POs
4. 点击任一 PO 查看详情
```

---

## 📝 更新文件列表

- ✅ `src/components/UnifiedSearch.tsx` - 完全重写，添加展开/智能搜索功能
- ✅ `UNIFIED_SEARCH_ENHANCEMENT.md` - 新功能文档

---

## ✅ 功能清单

### 展开/收起
- [x] Shipment 可展开
- [x] PO 可展开
- [x] Sales Order 可展开
- [x] 展开图标 (▼/▲)
- [x] 平滑动画
- [x] 点击标题切换

### Shipment 展开内容
- [x] Associated POs 列表
- [x] PO 编号可点击跳转
- [x] Container & BL 信息
- [x] Timeline (前3个事件)
- [x] ETA 日期
- [x] 完成/未完成状态指示器

### 独立跳转按钮
- [x] Shipment 地图按钮 (🗺️)
- [x] Shipment 详情按钮 (↗️)
- [x] PO 详情按钮 (↗️)
- [x] Sales Order 详情按钮 (↗️)
- [x] 悬停效果
- [x] Tooltip 提示

### 智能搜索
- [x] Container 号搜索
- [x] MBL 搜索
- [x] HBL 搜索
- [x] PO 号搜索（在 Shipment 中）
- [x] PO 号搜索（在 PO Tab）
- [x] Sales Order 号搜索
- [x] 自动切换 Tab
- [x] 自动展开匹配项
- [x] 精确匹配逻辑

---

## 🎉 总结

成功实现了三大核心功能：

1. ✨ **展开/收起** - 无需跳转即可查看详细信息
2. 🔗 **独立跳转** - 专门的按钮跳转到完整详情页
3. 🎯 **智能搜索** - 输入 PO/MBL/Container 自动定位并展开

### 用户体验提升

- **效率提升**: 在搜索框内快速查看关联信息
- **灵活导航**: 可以选择展开查看或跳转详情页
- **智能定位**: 输入编号自动找到并展开相关数据
- **关联导航**: 从 Shipment 快速跳转到关联 PO

### 当前状态

- ✅ 所有功能实现完成
- ✅ 无 TypeScript 错误
- ✅ 无 ESLint 警告
- ✅ UI/UX 优化完成

**立即体验**: http://localhost:5173 → Dashboard → 搜索框

**测试建议**:
1. 输入 `CMAU1234567` 测试 Container 搜索
2. 输入 `PO-2024-001` 测试 PO 搜索
3. 输入 `MSCU123456789` 测试 MBL 搜索
4. 点击展开查看 Timeline 和关联 PO
5. 点击 🗺️ 在地图显示 Shipment
6. 点击 ↗️ 跳转到详情页

