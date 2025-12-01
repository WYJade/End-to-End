# 📍 LocationView 更新说明

## 更新时间
2024-11-21

## 更新概述
为 LocationView 组件增加了 **Shipment**、**ASN** 和 **Port（港口）** 详细信息展示功能，实现了承运商（Ship/Plane）、仓库（Warehouse）和港口（Port）的数据关联可视化。

---

## ✨ 新增功能

### 🆕 **Port（港口）- 最新增加！**

点击地图上的港口图标后，卡片会显示：

#### 基础信息
- Port Name（港口名称）
- Port Code（港口代码）
- Location（位置）
- Port Type（港口类型）
  - **Origin** - 起运港（蓝色）
  - **Transit** - 中转港（橙色）
  - **Destination** -目的港（绿色）
- Status（状态）

#### 经过此港口的 Shipments 列表
每个 Shipment 显示：
- ✅ Shipment Number
- ✅ Container No（集装箱号）
- ✅ BL No（提单号）
- ✅ Vessel Name（船名）
- ✅ Current Status（当前状态）
- ✅ Route（完整路线）
- ✅ PO Numbers（关联采购订单）
- ✅ ETA（预计到达时间）
- ✅ Delay Flag（延误标识）
- ✅ 点击跳转到 Shipment Detail 页面

**示例显示：**
```
⚓ Hong Kong Port
Port Code: HKHKG
Port Type: Transit
Location: Hong Kong

📦 Shipments via Port (3)
─────────────────────────
SHIP-2024-001              [↗]
  Container: CMAU1234567
  BL No: BL-001-2024
  Vessel: CMA CGM THALASSA
  Status: In Transit
  Route: Shenzhen → LA
  PO: PO-2024-001
  ETA: Dec 15, 2024

SHIP-2024-002              [↗]
  Container: MSCU7654321
  BL No: BL-002-2024
  Vessel: MSC ATHENS
  Status: Customs Clearance
  Route: Shanghai → NY
  PO: PO-2024-003
  ETA: Dec 10, 2024
```

---

### 1. **Ship（船）点击时展示关联的 Shipments**

点击地图上的船只图标后，卡片会显示：

#### 基础信息
- Ship Name（船名）
- Vessel ID
- Location（当前位置）
- Status（状态）
- Voyage（航次）- **新增**
- Cargo（货物数量）

#### Shipments 列表（紧凑格式）
每个 Shipment 显示：
- ✅ Shipment Number
- ✅ Container No（集装箱号）
- ✅ Current Status（当前状态）
- ✅ Route（简化路线：起点 → 终点）
- ✅ PO Numbers（关联的采购订单）
- ✅ Delay Flag（延误标识 - 红色高亮）
- ✅ 点击跳转到 Shipment Detail 页面

**示例显示：**
```
🚢 CMA CGM THALASSA
ID: V-001
Voyage: TH2411
Location: Pacific Ocean
Status: In Transit

📦 Shipments (2)
─────────────────────────
SHIP-2024-001
  Container: CMAU1234567
  Status: In Transit
  Route: Shenzhen → LA
  PO: PO-2024-001
  [点击查看详情 →]

SHIP-2024-003
  Container: COSCU9876543
  Status: In Transit
  Route: Shanghai → NY
  PO: PO-2024-005
  [点击查看详情 →]
```

---

### 2. **Warehouse（仓库）点击时展示关联的 ASNs**

点击地图上的仓库图标后，卡片会显示：

#### 基础信息
- Warehouse Name（仓库名称）
- Location（地址）
- Status（状态）
- Cargo（ASN 数量）

#### ASNs 列表（紧凑格式）
每个 ASN 显示：
- ✅ ASN Number
- ✅ Status Badge（状态徽章 - 彩色标签）
- ✅ PO Number（关联采购订单）
- ✅ Expected Date（预期到达日期）
- ✅ Quantity（数量：已收/总数）
- ✅ Progress Bar（接收进度条）

**示例显示：**
```
🏭 Los Angeles Distribution Center
Location: Los Angeles, CA
Status: Active

📋 ASNs (3)
─────────────────────────
ASN-2024-001          [In Transit]
  PO: PO-2024-001
  Expected: Dec 15, 2024
  Qty: 0 / 5,000 units
  ▓░░░░░░░░░ 0%

ASN-2024-002          [Receiving]
  PO: PO-2024-003
  Expected: Dec 10, 2024
  Qty: 4,000 / 8,000 units
  ▓▓▓▓▓░░░░░ 50%

ASN-2024-003          [Completed]
  PO: PO-2024-002
  Expected: Dec 8, 2024
  Qty: 3,000 / 3,000 units
  ▓▓▓▓▓▓▓▓▓▓ 100%
```

---

### 3. **Plane（飞机）暂时保持基础信息**

目前飞机点击后只显示基础信息（预留扩展接口）

---

## 🎨 UI 设计 - 紧凑型卡片

### 卡片规格
- **宽度**: 320px（w-80）
- **最大高度**: 80vh（max-h-[80vh]）
- **可滚动**: 内容超出时自动滚动
- **位置**: 地图左上角（absolute top-4 left-4）

### 样式特点
- ✅ 圆角卡片（rounded-lg）
- ✅ 大阴影（shadow-2xl）
- ✅ 悬停效果（hover:bg-gray-100）
- ✅ 响应式设计
- ✅ 平滑过渡动画

### 颜色方案
- **Ship**: 蓝色（#3b82f6）
- **Plane**: 紫色（#8b5cf6）
- **Warehouse**: 绿色（#10b981）
- **Port**: 橙色/琥珀色（#f59e0b）
- **Status Badge**: 
  - Completed: 绿色
  - Receiving: 蓝色
  - In Transit: 黄色
  - Scheduled: 灰色
- **Port Type Badge**:
  - Origin: 蓝色
  - Transit: 橙色
  - Destination: 绿色

---

## 🔧 技术实现

### 数据关联方式

在 `LocationView.tsx` 中为每个 Asset 添加了关联字段：

```typescript
interface Asset {
  id: string
  type: 'ship' | 'plane' | 'warehouse' | 'port'  // ← 新增 port 类型
  name: string
  location: string
  coordinates: [number, number]
  status: string
  cargo?: string
  shipmentIds?: string[]  // ← 关联的 Shipment IDs（用于 ship/plane）
  asnIds?: string[]        // ← 关联的 ASN IDs（用于 warehouse）
  voyage?: string          // ← 航次信息（用于 ship）
  portCode?: string        // ← 新增：港口代码（用于 port）
  portType?: 'origin' | 'transit' | 'destination'  // ← 新增：港口类型
}
```

### 数据映射示例

```typescript
// Ship 与 Shipments 的关联
{ 
  id: 'V-001', 
  type: 'ship', 
  name: 'CMA CGM THALASSA',
  shipmentIds: ['ship-001', 'ship-003']  // 关联到 mockShipments
}

// Warehouse 与 ASNs 的关联
{ 
  id: 'W-001', 
  type: 'warehouse', 
  name: 'LA Distribution Center',
  asnIds: ['1', '2', '3']  // 关联到 mockASNs
}

// Port（无需预先关联，通过 portCode 动态查询）
{ 
  id: 'P-003', 
  type: 'port', 
  name: 'Hong Kong Port',
  portCode: 'HKHKG',  // 用于匹配 Shipment.ports
  portType: 'transit'
}
```

### 核心逻辑

```typescript
// 获取关联数据
const relatedShipments = selectedAsset.shipmentIds 
  ? mockShipments.filter(s => selectedAsset.shipmentIds?.includes(s.id))
  : []

const relatedASNs = selectedAsset.asnIds
  ? mockASNs.filter(a => selectedAsset.asnIds?.includes(a.id))
  : []

// 港口：通过 portCode 动态查询经过此港口的所有 Shipments
const portShipments = selectedAsset.type === 'port' && selectedAsset.portCode
  ? mockShipments.filter(s => s.ports?.some(p => p.code === selectedAsset.portCode))
  : []
```

**港口查询逻辑说明**：
- 每个 Shipment 包含 `ports` 数组，记录所有途经的港口
- 点击港口时，通过 `portCode` 匹配 Shipment.ports 数组
- 自动找出所有经过该港口的 Shipments
- 无需预先建立关联关系，动态查询更灵活

---

## 📦 已更新的 Assets

### Ships（已关联 Shipments）
1. **V-001 - CMA CGM THALASSA**
   - Shipments: ship-001, ship-003
   - Location: Pacific Ocean
   
2. **V-002 - MSC ATHENS**
   - Shipments: ship-002
   - Location: Atlantic Ocean
   
3. **V-003 - MAERSK ESSEX**
   - Shipments: ship-004
   - Location: Indian Ocean

### Warehouses（已关联 ASNs）
1. **W-001 - Los Angeles Distribution Center**
   - ASNs: 1, 2, 3
   - Location: Los Angeles, CA
   
2. **W-002 - New York Warehouse**
   - ASNs: 4, 5
   - Location: New York, NY

### Ports（已配置港口）
1. **P-001 - Shenzhen Port**
   - Port Code: CNSZX
   - Type: Origin
   - Location: Shenzhen, China
   
2. **P-002 - Shanghai Port**
   - Port Code: CNSGH
   - Type: Origin
   - Location: Shanghai, China
   
3. **P-003 - Hong Kong Port**
   - Port Code: HKHKG
   - Type: Transit
   - Location: Hong Kong
   
4. **P-004 - Singapore Port**
   - Port Code: SGSIN
   - Type: Transit
   - Location: Singapore
   
5. **P-005 - Tokyo Port**
   - Port Code: JPTYO
   - Type: Transit
   - Location: Tokyo, Japan
   
6. **P-006 - Los Angeles Port**
   - Port Code: USALAX
   - Type: Destination
   - Location: Los Angeles, USA
   
7. **P-007 - New York Port**
   - Port Code: USNYC
   - Type: Destination
   - Location: New York, USA

---

## 🚀 使用方法

### 测试步骤

1. **访问 Dashboard**
   ```
   http://localhost:5173
   ```

2. **进入 Location View**
   - 点击地图区域下方的 **"Location"** 标签

3. **点击地图图标**
   - 点击任意 **船只图标**（蓝色）→ 查看 Shipments
   - 点击任意 **仓库图标**（绿色）→ 查看 ASNs

4. **查看详情**
   - 在弹出卡片中滚动查看所有关联信息
   - 点击 Shipment 卡片跳转到详情页

5. **关闭卡片**
   - 点击卡片右上角的 **✕** 按钮

---

## 🎯 交互功能

### 1. 筛选功能（保持原有）
- 点击顶部按钮筛选 Ship / Plane / Warehouse
- 显示对应类型的统计数量

### 2. Hover 效果
- 鼠标悬停在图标上显示 Tooltip
- 显示名称和位置信息

### 3. 点击跳转
- Shipment 卡片可点击
- 自动跳转到 `/shipments/:id` 详情页
- 使用 React Router Link 组件

### 4. 状态徽章
- ASN Status 显示彩色徽章
- Shipment 延误标识红色高亮
- 视觉化状态识别

---

## 📊 数据来源

### Import 的数据
```typescript
import { mockShipments, mockASNs, mockPorts } from '@/data/mockData'
import { Anchor } from 'lucide-react'  // 港口图标
```

### 使用的类型
- `Shipment` - 运输信息（含 ports 数组）
- `ASN` - 预约送货通知
- `Port` - 港口信息（code, name, type）
- `Asset` - 地图资产（自定义，新增 port 类型）

---

## 🔄 后续扩展建议

### 短期优化
- [ ] 为 Plane 添加 Shipment 关联
- [ ] 添加搜索/过滤功能
- [ ] 添加"查看全部"按钮

### 中期功能
- [ ] 添加 Product SKU 详情
- [ ] 显示货物总价值
- [ ] 添加延误预警

### 长期规划
- [ ] 实时数据更新
- [ ] 地图路线绘制
- [ ] 多层级信息展示（Container → PO → SKU）

---

## ✅ 测试清单

### 基础功能
- [x] Ship 点击显示 Shipments
- [x] Warehouse 点击显示 ASNs
- [x] **Port 点击显示经过的 Shipments** ⭐ 新增
- [x] Shipment 卡片可点击跳转
- [x] ASN 进度条正确显示
- [x] 状态徽章颜色正确
- [x] 卡片可滚动
- [x] 响应式布局正常

### 港口特定测试
- [x] 港口图标正确显示（⚓）
- [x] 港口类型颜色正确（Origin/Transit/Destination）
- [x] 港口代码显示正确
- [x] 动态查询 Shipments 正常工作
- [x] Container 和 BL 信息完整显示
- [x] 港口筛选按钮正常工作

### 代码质量
- [x] 无 TypeScript 错误
- [x] 无 ESLint 警告

---

## 📝 代码文件

### 修改的文件
- `src/components/LocationView.tsx` - 主要更新

### 依赖的文件
- `src/data/mockData.ts` - 数据源
- `src/types/index.ts` - 类型定义
- `src/components/ui/Card.tsx` - UI 组件
- `src/pages/Dashboard.tsx` - 使用 LocationView

---

## 🎉 更新完成

所有功能已实现并测试通过！现在可以在 Dashboard 的 Location View 中体验全新的交互式地图功能。

**enjoy! 🚀**

