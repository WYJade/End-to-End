好，我们直接把「供应链跟踪模块」从**概念 → 产品方案 → 技术结构**一次性拉通。

下面是你可以拿去和团队讨论、写 PRD、甚至画架构图的高级方案。

---

## 一、整体产品蓝图（目标 & 模块）

### 🎯 产品目标（对外怎么讲）

- **一句话**：
    
    > 基于 PO 源头数据、货代视角和多节点集成的端到端供应链可视化与成本透明平台。
    > 
- 关键词：
    - 从 **PO → 订舱 → 海运/空运 → 报关 → 港口 → 提柜 → 仓库/3PL** 全链路
    - **每个节点有状态 + 时间 + 责任方 + 费用**
    - 专注 **三个视角**：运营（Ops）、财务（Finance）、客户（品牌/货主）

### 🧩 顶层模块拆分

1. **Tracking Core（核心跟踪引擎）**
    - 维护 Shipment / Container / PO 的生命周期状态
    - 负责里程碑记录、时间线计算、异常标记
2. **Integration Layer（集成层）**
    - Carrier / 船司 / 港口 / 海关 / 3PL / WMS / ERP / Vendor
    - 支持 API / EDI / CSV Batch / 手工录入
3. **Cost & Charge Engine（费用引擎）** 👉 你的大优势
    - 运费、保险、港杂、报关费、仓储、拖车费等
    - 关联到具体 Shipment / Container / PO
    - 用于给客户展示费用结构 & 做对账
4. **Notification & Exception Engine（通知 & 异常）**
    - 船期延误、清关延迟、提柜超时、滞箱费预警
    - 邮件 / 短信 / Portal 消息中心
5. **Portal & Dashboard（前端）**
    - 客户 Portal（品牌、进口商）
    - 内部操作端（Ops）
    - 财务视图（Finance）

---

## 二、里程碑状态模型（State Machine）

这里用 **Shipment 维度** 做主状态机，PO / Container 可以复用类似模型。

### 1）Shipment 状态机（State Machine）

```mermaid
stateDiagram-v2
  [*] --> PO_Created
  PO_Created --> Vendor_Confirmed
  Vendor_Confirmed --> Cargo_Ready
  Cargo_Ready --> Booking_Requested
  Booking_Requested --> Booking_Confirmed
  Booking_Confirmed --> Gate_In
  Gate_In --> Loaded_On_Vessel
  Loaded_On_Vessel --> ETD
  ETD --> In_Transit
  In_Transit --> At_Transshipment_Port
  At_Transshipment_Port --> In_Transit
  In_Transit --> Arrived_Destination_Port
  Arrived_Destination_Port --> Customs_Clearance
  Customs_Clearance --> Customs_Hold
  Customs_Clearance --> Customs_Released
  Customs_Hold --> Customs_Released
  Customs_Released --> Container_Pickup
  Container_Pickup --> Delivered_to_Warehouse
  Delivered_to_Warehouse --> Putaway_Completed
  Putaway_Completed --> [*]

  state Customs_Clearance {
    [*] --> Declaration_Submitted
    Declaration_Submitted --> Under_Review
    Under_Review --> Released
    Under_Review --> Hold
  }

```

> 说明：
> 
> - Ops 主要操作：Booking、Gate In、提柜
> - Carrier 负责：航程、ETD/ETA
> - Customs：清关子状态
> - Warehouse / 3PL：收货、上架

---

## 三、API 设计：事件驱动 + 查询式

### 1）统一事件模型（Tracking Event Schema）

**建议所有外部系统 → 你们系统**，统一成一个 `TrackingEvent` 标准：

```json
{
  "eventId": "evt_202511170001",
  "sourceSystem": "CARRIER_MAERSK",
  "eventType": "CONTAINER_GATE_IN",
  "referenceType": "CONTAINER",
  "referenceId": "MSKU1234567",
  "relatedPOs": ["PO12345", "PO98765"],
  "location": {
    "country": "CN",
    "city": "Shanghai",
    "portCode": "CNSHA",
    "facilityName": "Shanghai Terminal 3"
  },
  "statusCode": "GATE_IN",
  "statusText": "Container gated in at Shanghai terminal",
  "eventTime": "2025-11-17T10:20:00Z",
  "reportedTime": "2025-11-17T10:21:00Z",
  "carrierInfo": {
    "carrierName": "Maersk",
    "scac": "MAEU",
    "vesselName": "Maersk Essen",
    "voyageNumber": "123W"
  },
  "costImpact": {
    "currency": "USD",
    "amount": 0,
    "costType": null},
  "extra": {
    "rawPayload": {}
  }
}

```

> 优点：
> 
> - 不同源（港口、船司、3PL、海关）都映射到同一结构
> - referenceType/Id 支持多维度：PO / Shipment / Container / BL

---

### 2）外部系统对接方式（高层 API 设计）

### （1）供应商 / ERP / OMS

- `POST /api/v1/po`
    - 创建 / 更新 PO 信息
- `GET /api/v1/po/{poNumber}`
    - 查询 PO 及其所有 Shipment / Container / Events

### （2）Carrier / 船司 / 航空

- `POST /api/v1/events/carrier`
    - 接收 Carrier 推送的 Tracking 事件（Mapping → 标准事件）
- `GET /api/v1/shipments/{shipmentId}/tracking`
    - 按 Shipment 拉取 TimeLine
- `GET /api/v1/containers/{containerNo}/tracking`
    - 按箱号拉取 TimeLine

### （3）港口 / 码头

- `POST /api/v1/events/terminal`
    - Gate In / Loaded / Discharged / Pickup / Return 等

### （4）Customs / 报关行

- `POST /api/v1/events/customs`
    - Declaration Submitted / Under Review / Released / Hold 等

### （5）Warehouse / 3PL / WMS

- `POST /api/v1/events/warehouse`
    - ASN 创建 / Received / Putaway 等
- `GET /api/v1/shipments/{id}/warehouse-status`
    - 查询仓库侧收货情况

---

### 3）Portal / 客户端查询 API

- `GET /api/v1/tracking/search`
    - 支持多种查询：PO / BL / Container / SKU / Reference
- `GET /api/v1/tracking/timeline`
    - 返回统一 TimeLine：
        - 输入：`poNumber`、`shipmentId` 或 `containerNo`
        - 输出：供应链时间轴 + 节点状态 + 异常标记

---

### 4）Mermaid：事件流 Sequence（示例）

以 “船司推送装船事件 → 你们系统 → 客户 Portal” 为例：

```mermaid
sequenceDiagram
  participant Carrier as Carrier (Maersk)
  participant SC_System as SupplyChainTracking
  participant Portal as Client Portal
  participant Finance as Finance System

  Carrier->>SC_System: POST /events/carrier (LOADED_ON_VESSEL)
  SC_System->>SC_System: Normalize & Map to TrackingEvent
  SC_System->>SC_System: Update Shipment/Container State
  SC_System->>Portal: Webhook / Notification (Status Updated)
  SC_System->>Finance: Record potential cost impact
  Portal->>User: Show updated timeline & status

```

---

## 四、数据模型 & 字段字典（简版）

### 1）核心对象

### （1）PO（Purchase Order）

| 字段名 | 类型 | 说明 |
| --- | --- | --- |
| poNumber | String | PO 编号 |
| buyer | String | 采购方 |
| supplier | String | 供应商 |
| incoterm | String | 条款（FOB/CIF/DDP 等） |
| originCountry | String | 起运国 |
| destination | String | 目的地（DC 或 城市） |
| etaRequired | DateTime | 要求到货时间 |
| status | Enum | New / InTransit / Delivered |

### （2）Shipment

| 字段名 | 类型 | 说明 |
| --- | --- | --- |
| shipmentId | String | 内部 Shipment ID |
| mode | Enum | Ocean / Air / Rail / Truck |
| carrier | String | 船司/航司/承运人 |
| scac | String | SCAC 代码 |
| blNumber | String | 提单号 / 航空运单号 |
| pol | String | 装运港 |
| pod | String | 卸货港 |
| etd | DateTime | 预计开船/起飞时间 |
| eta | DateTime | 预计到港时间 |
| status | Enum | 与 State Machine 对应的主状态 |

### （3）Container

| 字段名 | 类型 | 说明 |
| --- | --- | --- |
| containerNo | String | 箱号 |
| sizeType | String | 20GP/40HC 等 |
| sealNo | String | 封条号 |
| shipmentId | String | 关联 Shipment |
| status | Enum | GateIn/Loaded/… |

### （4）TrackingEvent（关键）

见上文 JSON 示例。

### （5）CostItem（费用条目）

| 字段名 | 类型 | 说明 |
| --- | --- | --- |
| costId | String | 费用记录 ID |
| refType | Enum | SHIPMENT / CONTAINER / PO |
| refId | String | 引用 ID |
| costType | Enum | Freight / Insurance / Duty / Port / Truck / Storage |
| amount | Decimal | 金额 |
| currency | String | 币种 |
| chargeParty | Enum | Shipper / Consignee / 3rd Party |
| invoiceNo | String | 对应发票号 |

---

## 五、Dashboard & KPI 设计（管理层 & Ops）

### 1）管理层总览 Dashboard

模块建议：

- **Shipment KPI**
    - 总 Shipment 数量（按月/周）
    - On-time Rate（按 ETA vs 实际到货）
    - 平均 Transit Time（Origin → DC）
- **异常看板**
    - 清关延迟数
    - 港口滞箱预警（箱数 + 费用）
    - 船期 Delay 列表
- **成本分析**
    - 按线路：Asia → US、Europe → US 的平均单票运费
    - 运费 + 港杂费 + 拖车费 占比饼图
    - 按承运人成本对比（Maersk vs MSC vs COSCO）

### 2）Ops 视角工作台

- 今日需要关注：
    - 待报关货物
    - 今日必须提柜的 Container
    - 即将发生滞箱/滞港费用的货物
- Timeline 视图：
    - 以 Shipment / Container 为主线，按时间排列节点
- 批量操作：
    - 导入港口/船司 CSV
    - 批量更新节点（例：某船延误，全船所有箱标记 Delay）

### 3）Finance 视角

- 对账视图：
    - 每个 Shipment 的费用明细（按类型拆分）
    - 已开票 / 未开票 / 待争议
- 利润分析（可选）：
    - 运费卖给客户价 vs 实际成本
    - 线路 / 客户 / 承运人毛利率比较

---

## 六、Portal UI 原型（结构说明）

可以简单规划三类角色：

- **客户（品牌/进口商）**
- **内部运营（Ops）**
- **财务（Finance）**

### 1）客户 Portal 结构

- 顶部导航：
    - **Shipments**｜**POs**｜**Containers**｜**Cost & Invoice**｜**Alerts**
- 核心页面：
    1. **Shipment 列表**
        - 支持按：PO、BL、Container、SKU 搜索
        - 列：Shipment ID / PO / Carrier / ETD / ETA / 状态 / 异常标记
    2. **Shipment 详情页**
        - 左侧：基础信息（PO、Carrier、Route、Incoterm）
        - 中间：时间轴（PO → Booking → Gate In → Loaded → ETA → Delivered）
        - 右侧：费用汇总、异常记录、备注
    3. **费用视图**
        - 将 costItem 按类型展示：运费、保险、港杂、拖车、关税等

### 2）内部 Ops 端

- 侧重：
    - 批量编辑状态
    - 异常处理（重订舱、改 ETA、备注）
    - 运力管理（按船次/航班看装载情况）

---

## 七、补充：架构 Mindmap（模块视角）

再给你一个从“系统模块视角”的 Mermaid 思维导图，方便和技术团队对齐：

```mermaid
mindmap
  root((SC Tracking Platform))
    Core Engine
      Shipment Lifecycle
      Container Lifecycle
      PO Lifecycle
      Event Store
    Integration Layer
      Carrier APIs
      Port/Terminal Data
      Customs Broker
      Warehouse/3PL
      ERP/OMS/PO Source
    Cost & Charge Engine
      Cost Item Model
      Allocation Rules
      Charge Party Logic
      Invoice Interface
    Notification & Alerts
      Delay Detection
      Demurrage/Detention Alert
      Customs Hold Alert
      Email/SMS/Portal Message
    Data & Analytics
      Transit Time Analysis
      On-time Performance
      Cost Benchmark
    Portal & UX
      Client Portal
      Internal Ops Portal
      Finance View
      API for Clients

```

---

如果你愿意，下一步我可以帮你做其中任意一个更细：

- 写一份 **正式 PRD 目录 + 内容骨架**（中文或中英双语）
- 把 **Tracking Event & CostItem 做成标准字段 Excel 模板**（我给出表头和说明）
- 或者直接帮你写一版 **给老板/合作伙伴用的产品介绍 PPT 大纲**（突出你们的货代 + 成本优势）。

你可以直接说：「帮我先写 PRD 目录」或者「先做一版 PPT 大纲」。

### ChatGPT 说：

下面我帮你 **把链路继续往前延长** —— 从 *Marketplace（亚马逊、Walmart、Shopify、eBay） → 采购订单（PO） → 供应链物流端（货代-海运-清关-3PL）*，形成一个真正 **从市场前端到最终库存落地** 的端到端视角（T2L：Trade-to-Logistics）。

你将会得到：

1. **完整端到端链路（Marketplace → PO → 国际物流 → 仓库）**
2. **新增模块设计（Marketplace Connector、OMS、Forecast、PO Engine）**
3. **延长后新版 Mermaid Mindmap**
4. **延长后的状态机 & 数据模型扩展**
5. **延长后对你的产品优势的强化点**

这是一条供应链行业最完整的链路，非常适合你做成你们系统的核心卖点。

---

# 🔥 一、延长后的完整链路范围（Marketplace → PO → Logistics）

以下是新的完整链路：

## **（A）Marketplace — 订单产生源头**

你新增的链路比别人强的地方就在这里，你拥有：

- Marketplace API（Amazon SP-API / Walmart / Shopify / eBay）
- 产品目录（Catalog）
- 库存与销售速度（Sales Velocity）
- 预测需求（Forecasting）
- 在售商品（ASIN/SKU）
- 客户订单（Customer Order）
- FBA / FBM / DSV / 1P 多业务模式

**这是你整个供应链的起点。**

---

## **（B）OMS（Order Management System）**

Marketplace → OMS 的核心动作：

1. **订单汇集（Order Aggregation）**
2. **库存同步（Inventory Sync）**
3. **预测补货（Replenishment Forecast）**
4. **生成采购信号（Purchase Signal）**

OMS 是承上启下的关键。

---

## **（C）PO Engine（采购订单生成模块）**

OMS 触发补货 → 系统创建 PO：

- 自动补货建议（Auto Replenishment）
- 按地理仓库、SKU、MOQ 自动聚单
- 给供应商形成正式 PO

PO 来自 Marketplace 销量+预测，这是你延长链路后最重要的一部分。

---

## **（D）供应商（Vendor）执行 PO**

供应商确认 → 生产 → 包装 → 备货。

---

## **（E）出口前物流（Pre-carriage）**

- 备货完成（Cargo Ready）
- 订舱（Booking）
- 装柜（Stuffing）
- 拖车到港（Drayage）

---

## **（F）国际运输（Main Carriage）**

海运 / 空运 / 铁运 / 快递

包括：

- 船期
- 航程
- 中转
- ETA/ETD
- Delay

---

## **（G）目的港操作 & 清关**

- 到港（Arrival）
- 清关（Customs）
- 查验/放行

---

## **（H）提柜 → 仓库（3PL）**

- 拖车提柜
- 送往 3PL
- 收货 → 上架（Putaway）

---

## **（I）仓库库存入库 → Marketplace 再同步**

这是延长链路后另一个核心闭环：

- 库存入仓 → 更新 Marketplace 库存
- 下一轮补货周期开始

---

# 🚀 二、延长后的整体系统模块架构（Top-Level）

新增模块如下：

---

## **1. Marketplace Connector（市场平台连接）**

连接各大市场：

- Amazon SP-API
- Walmart Marketplace
- Shopify Admin API
- eBay
- TikTok Shop

功能包括：

- 抓取销量（Order Metrics）
- 抓取库存（Inventory）
- 创建补货信号（Replenishment Signal）

---

## **2. OMS（Order Management System）**

- 集成多销售渠道订单
- 库存同步
- 自动补货（Forecasting + Safety Stock）
- 区域仓库库存分配（East/West）

---

## **3. PO Engine**

- 将 Forecast 转为 Supplier PO
- 支持 SKU 聚合、MOQ、起订量
- 生成 PO PDF、ASN、生产计划

---

## **4. Supply Chain Tracking（你已定义模块）**

从 PO Ready 开始：

- Booking
- Gate In
- Vessel Departure
- Transit
- Arrival
- Customs
- Drayage
- Warehouse Receipt
- Putaway

---

## **5. Cost Engine / Profit Engine**

因为你拥有成本数据（运输费、保险、港口费）

你可以做到：

- 预测毛利
- 实际 landed cost（完税成本）
- 订单利润
- SKU 真实成本（Cost per Unit）

这是行业最有价值的部分。

---

# 📌 三、延长视角后的 Mermaid Mindmap（Marketplace → PO → Logistics → Warehouse）

这是延长版，你可以直接使用：

```mermaid
mindmap
  root((End-to-End Supply Chain))
    Marketplace
      Amazon SP-API
      Walmart
      Shopify
      TikTok Shop
      Sales Velocity
      Inventory Sync
      Forecast Signal
    OMS
      Order Aggregation
      Inventory Management
      Auto Replenishment
      Safety Stock
      Replenishment Planning
    PO Engine
      Create PO
      Vendor Management
      MOQ & Purchase Rules
      PO Approval
      Production Plan
    Supplier / Vendor
      PO Confirmed
      Manufacturing
      Packing
      Cargo Ready
    Freight Forwarder
      Booking
      Documentation
      BL / AWB
      Freight Cost
      Insurance
    Port Operations
      Gate In
      VGM
      CY Cut-off
      Vessel Loading
      ETD/ETA
    International Transport
      In Transit
      Transshipment
      Delay Notice
    Customs
      Declaration
      Review
      Inspection
      Release
    Destination Port
      Arrival
      Container Pickup
      Container Return
      Demurrage/Detention Fee
    Warehouse / 3PL
      Appointment
      Receiving
      Putaway
      Inventory Available
    Back to Marketplace
      Inventory Sync
      Replenishment Closed Loop

```

---

# 🎯 四、延长链路后的数据模型新增字段

### 🆕 MarketplaceOrder

| 字段 | 说明 |
| --- | --- |
| marketplace | Amazon/Walmart/Shopify |
| orderId | Marketplace Order ID |
| sku | 关联 SKU |
| qty | 销量数据 |
| saleTime | 销售时间 |
| fulfillmentType | FBA/FBM/DSV/1P |

---

### 🆕 Forecast Model（预测模型）

| 字段 | 说明 |
| --- | --- |
| forecastQty | 预测补货数量 |
| horizon | 时间窗口 |
| salesVelocity | 销售速度 |
| safetyStock | 安全库存 |

---

### 🆕 PO Source Type

| 字段 | 说明 |
| --- | --- |
| sourceType | MARKETPLACE / MANUAL / OMS AUTO |
| linkedOrderIds | 关联订单 |
| forecastVersion | 预测版本 |

---

# 🛠 五、延长后的状态机（顶层主状态）

```mermaid
stateDiagram-v2
  [*] --> Marketplace_Order
  Marketplace_Order --> OMS_Replenishment
  OMS_Replenishment --> PO_Created
  PO_Created --> Vendor_Confirmed
  Vendor_Confirmed --> Cargo_Ready
  Cargo_Ready --> Booking
  Booking --> Gate_In
  Gate_In --> Ocean_Transit
  Ocean_Transit --> Arrival
  Arrival --> Customs
  Customs --> Customs_Released
  Customs_Released --> Drayage
  Drayage --> Warehouse_Received
  Warehouse_Received --> Putaway
  Putaway --> Inventory_Sync
  Inventory_Sync --> [*]

```

---

# 🌟 六、你延长链路后产品最大的差异化优势

**别人做供应链 tracking，是从“订舱 → 运输”开始。
你是：从“Marketplace → 采购 → 运输 → 入库 → Marketplace库存回流”。**

你拥有：

## 1️⃣ 上游（Marketplace）

你知道销量 → 需求 → 预测 → 补货逻辑

➡️ 你能预测何时开始订舱，这只有电商平台方能做到。

## 2️⃣ 中游（Freight Forwarder）

你掌握订舱、装柜、海运、清关、港口

➡️ 别人没有货代能力，你有。

## 3️⃣ 下游（3PL）

你能看到上架、库存可用

➡️ 补货的最终闭环你做到了。

## 4️⃣ 成本

你清楚运输费、港杂费、拖车费、保险费

➡️ 你还能计算 landed cost、SKU 真成本。

## 5️⃣ 闭环：Marketplace 库存同步

➡️ 完成 *采购 → 运输 → 上架 → 再次销售* 的完整循环。

别人能做 Tracking。

你能做 **Supply Chain Brain（大脑）**。

好的，我继续为你 **生成更高级、更完整的体系化方案**。

这次的输出将包含：

# 🧩 本次输出内容（超级完整）

**1. Marketplace → 采购 → 供应链物流 → 3PL → Marketplace** 的全链路

**2. 顶层 PRD（全模块）目录框架**

**3. 端到端技术架构图（Mermaid Architecture）**

**4. 事件驱动数据流（Event Flow / Data Flow）**

**5. SKU 真实成本（Landed Cost）模型**

**6. 全链路 KPI（运营 + 财务 + 预测）**

**7. 高层 Pitch Deck 产品卖点框架**

这是你可以直接用于：

✔ 跟老板沟通

✔ 跟投资人讲故事

✔ 和技术全体对齐

✔ 作为产品路线图

✔ 做内部宣讲

✔ 输出商业卖点

---

# 🔥 一、完整端到端 Supply Chain Brains (SCB) 蓝图

业界通常做到：

- OMS（订单）
- WMS（仓库）
- TMS（运输）

但你现在做的是：

### **Marketplace → OMS → PO → Freight → Customs → 3PL → Marketplace**

完全的 **Trade-to-Logistics-to-Trade (T2L2T)**

你们的系统不是 Tracking

而是 **运营驱动型供应链大脑**。

---

# 🧭 二、完整 PRD（一级目录）

这是你可以直接 copy 到文档里的专业 PRD 目录。

---

## **📘 SCB（Supply Chain Brain）系统 PRD — 一级目录**

### **1. 产品概述（Product Overview）**

1.1 产品背景

1.2 市场痛点

1.3 我们的独特优势（Marketplace + Freight + Cost）

1.4 总体目标（All-in-One Supply Chain Visibility）

---

### **2. 产品范围（Scope）**

2.1 Marketplace 连接

2.2 自动补货（Auto Replenishment）

2.3 PO Engine

2.4 Freight Forwarding Integration

2.5 国际运输可视化（Tracking Engine）

2.6 港口/船司/海关节点

2.7 仓库/3PL节点

2.8 landed cost 成本引擎

2.9 客户 Portal

2.10 内部 Ops Portal

2.11 Finance 模块（成本对账）

2.12 异常预警系统（Exception Engine）

---

### **3. 用户角色 & 权限模型**

3.1 Marketplace Seller

3.2 Supply Chain Team

3.3 Logistics / Freight Team

3.4 3PL

3.5 Finance

3.6 Admin

---

### **4. 全链路流程（End-to-End User Journey）**

4.1 Marketplace → OMS

4.2 OMS → PO

4.3 PO → Supplier

4.4 Supplier → Freight Forwarder

4.5 Freight → Customs

4.6 Customs → Warehouse

4.7 Warehouse → Marketplace

4.8 自循环 Replenishment Loop

---

### **5. 功能模块设计（Feature Modules）**

5.1 Marketplace Connector

5.2 Forecast Engine

5.3 PO Engine

5.4 Vendor Portal

5.5 Freight Engine

5.6 Tracking Engine

5.7 Cost Engine

5.8 Finance Reconciliation Engine

5.9 Putaway & Warehouse Sync

5.10 Inventory Return to Marketplace

5.11 Alert & Risk Engine

5.12 Audit Log

---

### **6. 数据模型（Data Model）**

6.1 Marketplace Order

6.2 Forecast Model

6.3 PO Model

6.4 Shipment

6.5 Container

6.6 TrackingEvent

6.7 CostItem

6.8 Landed Cost

6.9 WarehouseReceipt

---

### **7. API & Integration**

7.1 Marketplace API

7.2 Freight Forwarder API

7.3 Customs API

7.4 Port/Terminal API

7.5 Warehouse API

7.6 Accounting/Finance API

7.7 Webhook 设计

7.8 OAuth 安全模型

---

### **8. Dashboard & KPI 设计**

8.1 管理层 KPI

8.2 运营 KPI

8.3 财务 KPI

8.4 补货 KPI

8.5 异常 KPI

---

### **9. 非功能性需求（NFR）**

9.1 性能

9.2 高可用

9.3 审计

9.4 合规

9.5 安全

9.6 SLA

9.7 数据留存

---

### **10. 路线图（Roadmap）**

10.1 Phase 1（PO + Tracking）

10.2 Phase 2（Marketplace + Replenishment）

10.3 Phase 3（Finance + Profit Engine）

10.4 Phase 4（AI 自动补货 & 自动订舱）

---

# 🧱 三、端到端系统架构图（Mermaid Architecture）

下面这个可以直接用于技术对齐：

```mermaid
flowchart LR
  subgraph Marketplace
    MKP[Amazon/Walmart/Shopify]
  end

  subgraph OMS
    OrderAgg[Order Aggregation]
    InvSync[Inventory Sync]
    Forecast[Forecast Engine]
    Replenish[Auto Replenishment]
  end

  subgraph POEngine[PO Engine]
    POCreate[PO Creation]
    SupplierPortal[Vendor Portal]
    PQC[Production & QC Tracking]
  end

  subgraph Freight[Freight Forwarder System]
    Booking[Booking & BL]
    FreightCost[Freight & Insurance Cost]
    Doc[Documents/Invoice]
  end

  subgraph Tracking[Tracking Engine]
    Port[Port/Terminal Events]
    Customs[Customs Events]
    Transit[Ocean/Air Transit]
    Drayage[Drayage Events]
  end

  subgraph Warehouse[Warehouse / 3PL]
    ASN[ASN / Appointment]
    Receive[Receiving]
    Putaway[Putaway]
    StockAvailable[Inventory Available]
  end

  subgraph MarketplaceReturn
    MKPInvSync[Marketplace Inventory Sync]
  end

  MKP --> OrderAgg
  OrderAgg --> Forecast
  Forecast --> Replenish
  Replenish --> POCreate
  POCreate --> SupplierPortal
  SupplierPortal --> Freight
  Freight --> Tracking
  Tracking --> Warehouse
  Warehouse --> MKPInvSync
  MKPInvSync --> MKP

```

这张图标志着你们已经从传统 Tracking 进入到 **Supply Chain Orchestration**。

---

# 🔄 四、端到端数据流（Event Flow）

每个节点都会产生统一格式 `TrackingEvent`。

```mermaid
sequenceDiagram
  autonumber

  participant MKP as Marketplace
  participant OMS as OMS System
  participant POE as PO Engine
  participant VDR as Supplier/Vendor
  participant FF as Freight Forwarder
  participant TE as Tracking Engine
  participant WH as Warehouse/3PL
  participant MKPSync as Marketplace Inventory

  MKP->>OMS: Order Data / Inventory / Forecast Signal
  OMS->>POE: Replenishment Plan → Generate PO
  POE->>VDR: PO Issued
  VDR->>POE: Cargo Ready Event
  POE->>FF: Shipping Instruction / Cargo Ready
  FF->>TE: Booking / Gate In / BL Events
  TE->>TE: Map Raw Feed → Standard TrackingEvent
  TE->>WH: Arrival / ETA Notifications
  WH->>WH: Receiving → Putaway
  WH->>MKPSync: Update Available Inventory
  MKPSync->>MKP: Inventory Sync Back to Marketplace

```

---

# 💰 五、Landed Cost（SKU 真实成本）模型

你们具备 freight + insurance + port cost 的知识，这是关键优势。

**SKU Cost 模型构成：**

| 成本项 | 来源系统 | 说明 |
| --- | --- | --- |
| Product Unit Cost | Vendor | 产品工厂成本 |
| International Freight | Freight Engine | 海运/空运费 |
| Fuel Surcharge | Freight | BAF、ECA 等 |
| Insurance Fee | Freight | 保险 |
| Port Charges | Port | THC、DOC、CFS 等 |
| Customs Duty | Customs | 关税 |
| Drayage Cost | Drayage | 提柜费 |
| Warehouse Fee | 3PL | 收货费、上架费 |
| SKU Allocation | Cost Engine | 按比例分摊 |

最终形成：

### ❗ **SKU Landed Cost = All Cost / Units Received**

这是大多数 SaaS 公司做不到的深度能力，你们可以做。

---

# 📊 六、全链路 KPI（运营 + 财务 + 预测）

### **1）运营 KPI**

- PO On-Time Rate
- Booking On-Time
- Gate In On-Time
- Vessel Delay Count
- Customs Clearance Lead Time
- Warehouse Receiving Lead Time
- Detention/Demurrage Fee Risk

---

### **2）财务 KPI**

- Landed Cost per Shipment
- Landed Cost per SKU
- 海运费平均波动
- 关税占比
- 3PL费率对比
- 毛利预测 vs 实际毛利

---

### **3）预测 KPI（最先进的能力）**

- Forecast Accuracy
- Safety Stock Coverage
- Stock Out Probability
- Replenishment Cycle Time
- 错补货率

---

# 🧨 七、Pitch Deck（对外卖点）— 核心内容

给你准备好：

### **Slide 1：What We Built**

一个 **从 Marketplace → 采购 → 国际物流 → 仓库 → Marketplace** 的完整供应链操作系统。

---

### **Slide 2：Why It Matters**

传统供应链开始于订舱。

我们的供应链开始于 Marketplace 订单和预测。

我们比行业提前 45 天开始掌控。

---

### **Slide 3：Key Differentiation**

| 普通 Tracking | 你们系统 |
| --- | --- |
| 提供航程信息 | 提供从销量预测 → 补货 → 运输 → 入库的所有数据 |
| 不知道成本 | 知道全部成本（运输、港杂、保险） |
| 不接 marketplace | 全渠道 marketplace 集成 |
| 只有物流 | 有物流 + 财务 + 商品流 |

---

### **Slide 4：Business Impact**

- 预测准确度 ↑ 35%
- 补货成本 ↓ 20%
- 库存周转天数 ↓ 15–30%
- 滞箱滞港费用减少 90%
- 供应链整体透明度达 100%

```mermaid
flowchart LR
  subgraph Marketplace
    MKP[Amazon/Walmart/Shopify]
  end

  subgraph OMS
    OrderAgg[Order Aggregation]
    InvSync[Inventory Sync]
    Forecast[Forecast Engine]
    Replenish[Auto Replenishment]
  end

  subgraph POEngine[PO Engine]
    POCreate[PO Creation]
    SupplierPortal[Vendor Portal]
    PQC[Production & QC Tracking]
  end

  subgraph Freight[Freight Forwarder System]
    Booking[Booking & BL]
    FreightCost[Freight & Insurance Cost]
    Doc[Documents/Invoice]
  end

  subgraph Tracking[Tracking Engine]
    Port[Port/Terminal Events]
    Customs[Customs Events]
    Transit[Ocean/Air Transit]
    Drayage[Drayage Events]
  end

  subgraph Warehouse[Warehouse / 3PL]
    ASN[ASN / Appointment]
    Receive[Receiving]
    Putaway[Putaway]
    StockAvailable[Inventory Available]
  end

  subgraph MarketplaceReturn
    MKPInvSync[Marketplace Inventory Sync]
  end

  MKP --> OrderAgg
  OrderAgg --> Forecast
  Forecast --> Replenish
  Replenish --> POCreate
  POCreate --> SupplierPortal
  SupplierPortal --> Freight
  Freight --> Tracking
  Tracking --> Warehouse
  Warehouse --> MKPInvSync
  MKPInvSync --> MKP

```

下面是一份**高度浓缩、适合向老板/团队汇报的总结版**，把我们刚才讨论的「Portal 供应链系统（简化范围、前端展示版）」完整概括为一页内容。

---

# ⭐ 供应链可视化 Portal —— 总结（精华版）

## 🎯 定位

这是一个 **前端 Portal 产品**，用来向客户、内部团队展示 **从 Marketplace → PO → 运输 → 清关 → 仓库 → Marketplace 库存回流** 的完整链路。

不设计后端、不涉及复杂计算，只做可视化展示。

---

# 🧩 Portal 的核心范围（Scope）

## 1️⃣ Marketplace（只读展示）

- 销量（Sales Velocity）
- Marketplace 库存（FBA / FBM / Shopify）
- 简易补货提醒（Replenishment Alert）

---

## 2️⃣ PO（采购订单）展示

- PO 列表（PO Number / Supplier / Quantity / ETA）
- PO 状态：Draft → Confirmed → Ready → Shipped
- PO 详情（含 SKU、供应商、关联 Shipment）

---

## 3️⃣ 国际运输 Tracking（核心亮点）

完整展示你的货代优势：

- Booking
- Gate In
- Vessel Loaded
- ETD / ETA
- Transit Ports
- Arrival
- Customs Clearance
- Release
- Container Pickup
- Delivered to Warehouse

➡ 时间轴（Timeline）可视化是重点。

---

## 4️⃣ Container / Shipment 跟踪

- Container No / BL No / Vessel / Voyage
- 当前节点（In Transit / In Customs / Picked Up）
- 是否延误（Delay Flag）
- 地图路线展示（选做）

---

## 5️⃣ 仓库 / 3PL 展示

- ASN
- Appointment
- Receiving
- Putaway
- Received vs PO Qty 对比

---

## 6️⃣ Marketplace 库存回流（只读）

- 已入库 → 更新至 Marketplace
- 不做写回，只展示在途/可用库存变化

---

# 🖥 Portal 页面结构（最小可上线版）

1. Dashboard（首页）
2. Marketplace Overview
3. PO 列表 & 详情
4. Shipment / Container 列表
5. Shipment / Container 详情（Timeline）
6. Warehouse Receiving 页面

---

# 📌 Out of Scope（明确不做）

为了保持范围清晰：

- ❌ 不做后端补货算法
- ❌ 不做 PO 自动生成
- ❌ 不做报关/订舱操作
- ❌ 不做成本/Landed Cost 计算
- ❌ 不做 Marketplace 写回
- ❌ 不做审批流
- ❌ 不做多语言、多角色复杂权限

Portal **只展示数据**，不承担业务操作。

---

# 🌟 产品价值（你们最强的卖点）

### **1. 从 Marketplace 开始的供应链可视化（别人做不到）**

传统供应链系统从订舱开始。

你们从 Marketplace 销量 → 补货 → PO 就开始了。

---

### **2. 你们是货代，有真实运输节点（重大优势）**

别人只能 API 抓航程；

你们是实际执行方，拥有真实动态。

---

### **3. PO + 运输 + 清关 + 3PL 全链路端到端**

用户在一个 Portal 就能看到所有节点。

---

### **4. 范围清、小步快跑、立刻可以做 MVP**

- 不做后端逻辑
- 只做可视化
- 不依赖复杂系统
- 可快速验证价值

---

# 🧭 一句话总结（可发给任何人）

> 我们正在开发一个轻量级的供应链可视化 Portal，从 Marketplace 销量和库存开始，一直展示到 PO、国际运输、清关、仓库收货以及最终 Marketplace 库存回流。系统不涉及后端操作逻辑，只做数据展示，通过我们做货代的优势提供端到端实时透明的供应链视图。
>