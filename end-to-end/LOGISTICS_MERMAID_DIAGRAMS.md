# Logistics 模块架构 Mermaid 图表

## 1. 导航结构图

### 菜单层级结构

```mermaid
graph TD
    Root[Supply Chain Portal]
    
    subgraph Navigation["左侧导航菜单"]
        L1[Logistics 📦]
        L1_1[Dashboard 📊]
        L1_2[Marketplace 🛒]
        L1_3[Purchase Orders 📝]
        L1_4[Replenishment 🔄]
        
        M2[Shipments 🚢]
        M3[Warehouse 🏭]
        M4[Exceptions ⚠️]
        M5[SKU Mapping 🔗]
    end
    
    Root --> L1
    L1 --> L1_1
    L1 --> L1_2
    L1 --> L1_3
    L1 --> L1_4
    
    Root --> M2
    Root --> M3
    Root --> M4
    Root --> M5
    
    style L1 fill:#9333ea,stroke:#7c3aed,stroke-width:3px,color:#fff
    style L1_1 fill:#6366f1,stroke:#4f46e5,stroke-width:2px,color:#fff
    style L1_2 fill:#6366f1,stroke:#4f46e5,stroke-width:2px,color:#fff
    style L1_3 fill:#6366f1,stroke:#4f46e5,stroke-width:2px,color:#fff
    style L1_4 fill:#6366f1,stroke:#4f46e5,stroke-width:2px,color:#fff
    style Root fill:#1e293b,stroke:#334155,stroke-width:2px,color:#fff
```

---

## 2. 供应链流程图 (Dashboard 内容区域)

### 端到端流程 - 8 个节点

```mermaid
flowchart LR
    subgraph Pipeline["Supply Chain Pipeline"]
        direction LR
        
        N1[<b>1. Marketplace</b><br/>🛒 Multi-channel sales<br/>24 SKUs | 5 Low Stock]
        N2[<b>2. Purchase Orders</b><br/>📦 Procurement mgmt<br/>15 Active POs | $285K]
        N3[<b>3. Customs</b><br/>🛃 Customs clearance<br/>3 In Progress | 3.2 days avg]
        N4[<b>4. Logistics</b><br/>🚢 International freight<br/>8 Active | 6 In Transit]
        N5[<b>5. Drayage</b><br/>🚚 Port to warehouse<br/>5 Active | 1.8 days avg]
        N6[<b>6. Fulfillment</b><br/>🏭 Warehouse operations<br/>2 Pending ASNs | 1 Receiving]
        N7[<b>7. Inventory Sync</b><br/>🔄 Stock synchronization<br/>Synced | 10:30 Last Sync]
        N8[<b>8. Cost</b><br/>💰 Landed cost tracking<br/>$145.6K Total | $28.4K Pending]
        
        N1 -.->|Order Placed| N2
        N2 -.->|Goods Ready| N3
        N3 -.->|Cleared| N4
        N4 -.->|Arrived at Port| N5
        N5 -.->|Delivered| N6
        N6 -.->|Received| N7
        N7 -.->|Synced| N8
    end
    
    style N1 fill:#3b82f6,stroke:#2563eb,stroke-width:2px,color:#fff
    style N2 fill:#10b981,stroke:#059669,stroke-width:2px,color:#fff
    style N3 fill:#eab308,stroke:#ca8a04,stroke-width:2px,color:#000
    style N4 fill:#9333ea,stroke:#7c3aed,stroke-width:2px,color:#fff
    style N5 fill:#f97316,stroke:#ea580c,stroke-width:2px,color:#fff
    style N6 fill:#06b6d4,stroke:#0891b2,stroke-width:2px,color:#fff
    style N7 fill:#3b82f6,stroke:#2563eb,stroke-width:2px,color:#fff
    style N8 fill:#ef4444,stroke:#dc2626,stroke-width:2px,color:#fff
```

---

## 3. 数据流图

### 数据在各节点的流转

```mermaid
graph TB
    subgraph Marketplace["1️⃣ Marketplace"]
        MP_Data["SKU Inventory<br/>Sales Velocity<br/>Stock Levels"]
    end
    
    subgraph PO["2️⃣ Purchase Orders"]
        PO_Data["PO Number<br/>Quantity<br/>Supplier Info<br/>Expected Date"]
    end
    
    subgraph Customs["3️⃣ Customs"]
        CU_Data["Declaration Info<br/>Duty & Tax<br/>Clearance Status<br/>Documents"]
    end
    
    subgraph Logistics["4️⃣ Logistics"]
        LG_Data["Container No.<br/>Vessel Info<br/>ETA<br/>Tracking Events"]
    end
    
    subgraph Drayage["5️⃣ Drayage"]
        DR_Data["Pickup Location<br/>Delivery Address<br/>Trucker Info<br/>Delivery Status"]
    end
    
    subgraph Fulfillment["6️⃣ Fulfillment"]
        FL_Data["ASN<br/>Received Qty<br/>QC Status<br/>Bin Location"]
    end
    
    subgraph Sync["7️⃣ Inventory Sync"]
        SY_Data["Updated Inventory<br/>Sync Status<br/>FBA/FBM Stock<br/>Last Sync Time"]
    end
    
    subgraph Cost["8️⃣ Cost"]
        CO_Data["Product Cost<br/>Freight<br/>Duty<br/>Drayage<br/>Warehouse Fee<br/>Landed Cost/Unit"]
    end
    
    MP_Data -->|Replenishment Signal| PO_Data
    PO_Data -->|Shipment Ready| CU_Data
    CU_Data -->|Customs Released| LG_Data
    LG_Data -->|Arrived at Port| DR_Data
    DR_Data -->|Delivered to WH| FL_Data
    FL_Data -->|Goods Received| SY_Data
    SY_Data -->|Stock Updated| MP_Data
    
    PO_Data -.->|Cost Accumulation| CO_Data
    CU_Data -.->|Duty & Tax| CO_Data
    LG_Data -.->|Freight Cost| CO_Data
    DR_Data -.->|Drayage Cost| CO_Data
    FL_Data -.->|WH Fee| CO_Data
    
    style MP_Data fill:#dbeafe,stroke:#3b82f6,stroke-width:2px
    style PO_Data fill:#d1fae5,stroke:#10b981,stroke-width:2px
    style CU_Data fill:#fef3c7,stroke:#eab308,stroke-width:2px
    style LG_Data fill:#e9d5ff,stroke:#9333ea,stroke-width:2px
    style DR_Data fill:#fed7aa,stroke:#f97316,stroke-width:2px
    style FL_Data fill:#cffafe,stroke:#06b6d4,stroke-width:2px
    style SY_Data fill:#dbeafe,stroke:#3b82f6,stroke-width:2px
    style CO_Data fill:#fecaca,stroke:#ef4444,stroke-width:2px
```

---

## 4. 系统架构图

### 前端组件与数据流

```mermaid
graph TB
    subgraph Frontend["前端 UI Layer"]
        Layout[Layout.tsx<br/>导航组件]
        Dashboard[Dashboard.tsx<br/>仪表盘]
        Pipeline[Supply Chain Pipeline<br/>8节点流程图]
        
        Layout -->|路由| Dashboard
        Dashboard -->|渲染| Pipeline
    end
    
    subgraph Data["数据层"]
        MockData[mockData.ts<br/>基础数据]
        ExtendedData[mockDataExtended.ts<br/>扩展数据]
        NewData[新增数据<br/>Customs/Drayage/Sync]
    end
    
    subgraph Components["可复用组件"]
        Card[Card 卡片]
        Badge[Badge 徽章]
        Icons[Lucide Icons]
    end
    
    Pipeline -->|读取| MockData
    Pipeline -->|读取| ExtendedData
    Pipeline -->|读取| NewData
    
    Pipeline -->|使用| Card
    Pipeline -->|使用| Badge
    Pipeline -->|使用| Icons
    
    style Layout fill:#9333ea,stroke:#7c3aed,stroke-width:2px,color:#fff
    style Dashboard fill:#6366f1,stroke:#4f46e5,stroke-width:2px,color:#fff
    style Pipeline fill:#8b5cf6,stroke:#7c3aed,stroke-width:2px,color:#fff
    style NewData fill:#fbbf24,stroke:#f59e0b,stroke-width:2px
```

---

## 5. 实施时序图

### 开发流程

```mermaid
sequenceDiagram
    participant Dev as 开发者
    participant Layout as Layout.tsx
    participant Data as Mock Data
    participant Dashboard as Dashboard.tsx
    participant UI as 用户界面
    
    Note over Dev,UI: Phase 1: 导航重构
    Dev->>Layout: 修改一级菜单名称<br/>"Supply" → "Logistics"
    Dev->>Layout: 更换图标 Layers → Truck
    Layout->>UI: 渲染新导航
    
    Note over Dev,UI: Phase 2: 数据准备
    Dev->>Data: 添加 CustomsData
    Dev->>Data: 添加 DrayageData
    Dev->>Data: 添加 InventorySyncData
    Data-->>Dashboard: 提供新数据
    
    Note over Dev,UI: Phase 3: 流程图重构
    Dev->>Dashboard: 移除旧的 5 节点
    Dev->>Dashboard: 添加新的 8 节点
    Dev->>Dashboard: 配置图标和渐变色
    Dev->>Dashboard: 集成新 Mock 数据
    Dashboard->>UI: 渲染新流程图
    
    Note over Dev,UI: Phase 4: 测试验证
    Dev->>UI: 桌面端测试
    Dev->>UI: 移动端测试
    UI-->>Dev: 反馈结果
    Dev->>Dev: 修复问题
    Dev->>UI: 最终交付
```

---

## 6. 状态流转图

### 货物在供应链中的状态变化

```mermaid
stateDiagram-v2
    [*] --> Marketplace: 检测到低库存
    Marketplace --> PO_Created: 创建采购订单
    PO_Created --> Goods_Ready: 供应商备货完成
    Goods_Ready --> Customs_Pending: 货物到港
    Customs_Pending --> Customs_Cleared: 清关完成
    Customs_Cleared --> In_Transit: 国际运输中
    In_Transit --> Port_Arrived: 到达目的港
    Port_Arrived --> Drayage_Pickup: 拖车提货
    Drayage_Pickup --> Drayage_Delivery: 运往仓库
    Drayage_Delivery --> WH_Receiving: 仓库接收中
    WH_Receiving --> WH_Received: 接收完成
    WH_Received --> Inventory_Syncing: 同步库存
    Inventory_Syncing --> Inventory_Synced: 同步完成
    Inventory_Synced --> Cost_Calculated: 计算落地成本
    Cost_Calculated --> [*]: 流程完成
    
    note right of Customs_Pending
        可能被海关扣留
        需要补充文件
    end note
    
    note right of Drayage_Pickup
        可能出现滞港费
        需要及时提货
    end note
    
    note right of Cost_Calculated
        包含：产品成本、运费
        关税、拖车费、仓储费
    end note
```

---

## 7. 响应式布局方案

### 不同设备的节点布局

```mermaid
graph TB
    subgraph Desktop["桌面端 (≥1024px)"]
        D1[Node1] --> D2[Node2]
        D2 --> D3[Node3]
        D3 --> D4[Node4]
        D4 --> D5[Node5]
        D5 --> D6[Node6]
        D6 --> D7[Node7]
        D7 --> D8[Node8]
    end
    
    subgraph Tablet["平板端 (768-1023px)"]
        direction TB
        Row1[Node1 → Node2 → Node3 → Node4]
        Row2[Node5 → Node6 → Node7 → Node8]
        Row1 -.-> Row2
    end
    
    subgraph Mobile["移动端 (<768px)"]
        direction TB
        M1[Node 1<br/>Marketplace]
        M2[Node 2<br/>Purchase Orders]
        M3[Node 3<br/>Customs]
        M4[Node 4<br/>Logistics]
        M5[Node 5<br/>Drayage]
        M6[Node 6<br/>Fulfillment]
        M7[Node 7<br/>Inventory Sync]
        M8[Node 8<br/>Cost]
        
        M1 --> M2
        M2 --> M3
        M3 --> M4
        M4 --> M5
        M5 --> M6
        M6 --> M7
        M7 --> M8
    end
    
    style Desktop fill:#e0e7ff,stroke:#6366f1,stroke-width:2px
    style Tablet fill:#fef3c7,stroke:#eab308,stroke-width:2px
    style Mobile fill:#dbeafe,stroke:#3b82f6,stroke-width:2px
```

---

## 使用说明

### 如何在文档中使用这些图表

1. **GitHub/GitLab**: 直接在 Markdown 中渲染
2. **VS Code**: 安装 "Markdown Preview Mermaid Support" 插件
3. **在线工具**: 复制到 https://mermaid.live 预览
4. **导出**: 可导出为 PNG/SVG 图片

### 图表说明

- **图表 1**: 导航结构 - 展示菜单层级关系
- **图表 2**: 供应链流程 - Dashboard 核心内容
- **图表 3**: 数据流图 - 各节点数据流转关系
- **图表 4**: 系统架构 - 前端组件结构
- **图表 5**: 实施时序 - 开发步骤和顺序
- **图表 6**: 状态流转 - 货物状态变化
- **图表 7**: 响应式布局 - 不同设备适配方案

---

**文档版本**: v1.0  
**创建时间**: 2024-11-18  
**工具**: Mermaid.js

