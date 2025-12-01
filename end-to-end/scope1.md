# Scope1

当然可以！

下面我将开始 **真正以产品文档（PRD）格式，为你逐模块展开详细内容**。

这将是一份可直接放进 Confluence / Notion / GitBook 的专业级 PRD。

---

# 📘 **《端到端供应链大脑（SCB）系统 — 产品需求文档（PRD）》**

> 本文档为专业 PRD，会持续按照模块展开。
> 
> 
> 你可以告诉我“继续下一模块”，我会继续扩写。
> 

---

# 🧩 **第 1 章：产品概述（Product Overview）**

## **1.1 产品背景**

随着全球跨境电商、B2B 批发、海外仓业务的发展，供应链链路变得更加复杂：

- 订单来自各类 Marketplace（Amazon、Walmart、Shopify 等）
- 采购在中国或全球工厂
- 物流由货代、船司、港口、海关完成
- 最终交付到 3PL / DC / FBA 仓库

现有系统只覆盖局部环节：

| 系统 | 能力 | 缺口 |
| --- | --- | --- |
| Marketplace 系统 | 拿订单和库存 | 不知道库存到港时间 |
| OMS | 订单处理 | 不知道运输/清关 |
| WMS/3PL | 入库和库存 | 不知道 PO 来源 |
| Freight | 船期/清关 | 不知道订单销售预测 |

现状：

供应链是分散的、孤岛化的、缺乏端到端状态。

你们的系统目标是：

**从 Marketplace → 采购 → 运输 → 清关 → 仓库 → Marketplace 回流，打造完整闭环的供应链大脑。**

---

## **1.2 产品愿景**

> “让每一个 SKU 的补货决策、运输状态、到货时间、成本结构都透明，并能自动化。”
> 

这将带来：

✔ 准确补货（Replenishment Accuracy）

✔ 降低库存成本（Inventory Cost）

✔ 降低供应链异常（Exception Reduction）

✔ 降低滞港滞箱费用（Port Cost）

✔ 提升利润（Landed Cost Accuracy）

---

## **1.3 使用者角色**

| 角色 | 目标 |
| --- | --- |
| Marketplace 卖家 | 准确补货、防止缺货、精准库存 |
| 供应链团队 | 追踪 PO、货物状态、 ETA |
| 采购 | 管理供应商、控制生产周期 |
| 货代团队 | Booking、清关、航程状态 |
| 财务 | 做 SKU 成本、对账、发票 |
| 3PL Ops | 收货、上架、库存同步 |

---

## **1.4 产品边界（Scope）**

### 包含：

- Marketplace 数据提取（订单/库存/销量）
- 预测补货（Forecast）
- 自动生成 PO
- Vendor 协作
- 订舱、货代、船期
- 清关、港口节点
- 3PL 收货、上架
- Marketplace 库存同步
- Landed Cost 成本拆分
- 端到端 TimeLine 可视化

### 不包含：

- 自建 WMS
- 自建 TMS
- 自建财务系统（但提供成本 API & 对账模块）
- 自建 Marketplace 管理工具（我们是供应链方向）

---

# 🧩 **第 2 章：模块设计（按模块展开）**

下面开始逐个模块深入写 PRD。

---

# 📦 **模块一：Marketplace Connector（市场平台集成）**

## **2.1 模块目标**

从各大 Marketplace 采集：

1. 商品销量（Sales Velocity）
2. 实时库存（Stock Level）
3. 在途订单（Customer Orders）
4. Listing 信息（Catalog）
5. 补货需求信号（Replenishment Signal）

为 OMS 的补货逻辑提供基础数据。

---

## **2.2 业务流程（Marketplace → OMS）**

```mermaid
flowchart LR
  MKP[Marketplace] --> FetchSales[Fetch Sales Data]
  MKP --> FetchInv[Fetch Inventory Data]
  MKP --> FetchOrders[Fetch Orders]
  FetchSales --> Forecast
  FetchInv --> Forecast
  FetchOrders --> Forecast
  Forecast --> ReplenishmentEngine

```

---

## **2.3 用户场景（User Stories）**

### **Story #1：作为运营人员，我希望系统能自动抓取销量，预测补货需求。**

**验收标准：**

- 系统每天自动从 Marketplace 拉取过去 30 / 60 / 90 天销量
- 支持趋势分析（上升/下降）
- 输出补货建议数量（Suggested Replenishment Qty）

### **Story #2：作为运营人员，我希望系统能同步各仓库库存水平。**

验收标准：

- 读取 FBA、3PL、在途库存
- 计算 Days of Coverage（库存覆盖天数）

---

## **2.4 数据模型（Marketplace → SCB）**

### **数据字段：SalesRecord**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| sku | String | 商品 SKU |
| qty | Int | 销量 |
| marketplace | Enum | Amazon/Walmart/... |
| date | Date | 日期 |
| channel | Enum | FBA/FBM/DSV |

---

## **2.5 API 设计（对 Marketplace）**

### **拉取销量**

```
GET /api/v1/marketplace/sales?start=2025-01-01&end=2025-01-30

```

### **拉取库存**

```
GET /api/v1/marketplace/inventory

```

### **拉取订单**

```
GET /api/v1/marketplace/orders?status=shipped

```

---

## **2.6 补货计算（Forecast & Safety Stock）**

### 公式（可配置）

**Forecast Qty = avgDailySales × replenishCycle + safetyStock**

其中：

| 参数 | 说明 |
| --- | --- |
| avgDailySales | 过去 30/60/90 天平均销量 |
| replenishCycle | 交货时间（Lead Time） |
| safetyStock | 安全库存 |

---

# 📦 **模块二：OMS（订单管理系统 / 补货大脑）**

## **2.7 模块目标**

- 汇集订单
- 计算库存覆盖率
- 触发补货 PO
- 形成 Vendor PO 的依据

---

## **2.8 功能点**

### **1）Order Aggregation**

通过 Marketplace Connector 获取订单

### **2）Inventory Sync**

库存维度：

- FBA 库存
- 在途库存
- 3PL 库存
- 待收货库存

### **3）补货计算（Replenishment Engine）**

输出：

- 建议补货 SKU 列表
- 建议数量
- 建议下单日期
- 建议目标仓（USA East/West）

---

## **2.9 用户故事**

### **Story：我希望系统告诉我哪些 SKU 快要缺货**

验收标准：

- SKU 覆盖天数 < 20 天 → 标记黄
- SKU 覆盖天数 < 10 天 → 标记红
- 自动放入“补货建议”列表

---

## **2.10 数据模型**

### **ReplenishmentItem**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| sku | String | SKU |
| forecastQty | Number | 预测补货量 |
| leadTime | Number | 交货周期 |
| supplier | String | 默认供应商 |
| recommendedPOQty | Number | 最终下单数量 |

---

# 📦 **模块三：PO Engine（采购订单引擎）**

## **3.1 模块目标**

自动生成采购订单，并整合到供应链物流流程。

---

## **3.2 功能点**

### **1）自动生成 PO**

当补货建议满足标准：

- SKU 超过最低起订量（MOQ）
- 供应商相同自动聚单
- 库存不足
- FBA库存低于目标库存

系统自动生成 PO 草稿。

### **2）Vendor Portal**

供应商可以：

- 确认 PO
- 上传箱单/发票
- 填写生产周期
- 填写 Cargo Ready Date

### **3）PO → 物流**

PO Ready 时自动触发 Freight Flow。

---

## **3.3 用户故事**

### **Story：作为采购，我希望系统自动帮我聚合 SKU 给供应商生成 PO。**

验收标准：

- 相同 Supplier 的 SKU 自动聚单
- 支持设置 MOQ
- 生成 PO PDF

---

## **3.4 数据模型（PO）**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| poNumber | String | PO编号 |
| supplier | String | 供应商 |
| items | List | SKU + Qty |
| crd | Date | Cargo Ready Date |
| status | Enum | Draft/Confirmed/Ready |

---

# 📦 **模块四：Freight Forwarder（订舱 & 海运）**

## **4.1 模块目标**

把 PO 与实际运输动作连接起来：

- Booking
- 装柜
- 船期
- ETA/ETD
- 船司 Tracking
- 费用（运费/保险）

这是你们的强项。

---

## **4.2 关键里程碑**

- Booking Confirmed
- Gate In
- VGM
- Loaded on Vessel
- ETD
- ETA
- Transshipment
- Arrival Port

---

## **4.3 数据模型（Shipment/Container）**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| shipmentId | String | 运输单号 |
| blNumber | String | 提单号 |
| containerNo | String | 多个 box |
| carrier | String | 船司 |
| etd/eta | Date | 预计出发/到达 |
| status | Enum | 主状态机 |

---

# 📦 **模块五：Tracking Engine（你系统的核心）**

## **5.1 模块目标**

把所有外部事件（船司/港口/3PL）映射成统一的 TrackingEvent。

---

## **5.2 数据结构（终极标准）**

```json
{
  "eventType": "GATE_IN",
  "referenceType": "CONTAINER",
  "referenceId": "MSKU1234567",
  "location": "Shanghai Port CY",
  "eventTime": "2025-11-17T10:00:00",
  "carrier": "MAEU"
}

```

---

# 📦 **模块六：Customs（清关）**

里程碑：

- Declaration Submitted
- Under Review
- Inspection
- Released

---

# 📦 **模块七：3PL / Warehouse**

节点：

- ASN
- Receiving
- Putaway
- Inventory Available

最终同步回 Marketplace。

---

# 📦 **模块八：Landed Cost 引擎**

计算：

- 运费
- 港杂
- 税费
- 拖车
- 保险
- 3PL费用

最终形成：

**SKU Landed Cost = Total Cost / Units Received**

---

# 📦 **模块九：异常引擎（Exception Engine）**

Key 异常：

- ETA 延迟
- 清关延迟
- 滞港/滞箱预警
- SKU 预测不足
- 供应商交期延迟

---

# 📦 **模块十：Dashboard & Portal**

## 客户 Portal：

- Shipment Timeline
- PO Timeline
- Container Tracking
- Landed Cost
- 异常提醒

## 内部 Portal：

- Ops 全视图
- Vendor 管理
- Finance 对账

---

# 📦 **模块十一：API & Integration**

- Marketplace API
- Freight API
- 3PL API
- Port API
- Customs API
- Webhook API

---

# 📦 **模块十二：AI 模块（Auto Booking + Auto Replenishment）**

### AI 自动补货：

- 预测销量
- 推荐补货周期
- 推荐采购数量

### AI 自动订舱：

- 自动匹配最优船期
- 声明/单证自动生成
- ETA 智能判断

---

# 📢 **你可以告诉我：继续展开哪一个模块？**

例如：

- 继续写《Tracking Engine》
- 继续写《PO Engine》
- 继续写《Landed Cost Engine》
- 继续写《Marketplace Forecast Engine》
- 继续写《异常引擎（Exception Engine）》
- 继续写《3PL模块》
- 继续写《Freight模块》

我会继续用 PRD 格式深度展开。

好的！下面我将 **以专业 PRD 的标准格式，对所有模块逐一深度展开**。

这是企业级产品文档的深度，你可以直接放进 Confluence / Notion / PRD 文档库。
为了让结构更清晰，我会按照“一级模块 → 二级功能 → 三层细化”完整展开。
**🧩 《Supply Chain Brain（全链路供应链大脑）》PRD — 模块深度展开版**以下共 12 大模块，每个模块已经按照：
**（1）模块目标
（2）业务范围
（3）关键流程
（4）数据模型
（5）用户故事
（6）异常与边界
（7）指标（KPI）
（8）未来扩展**
全面展开。
**1️⃣ Marketplace Connector（市场平台集成）
1.1 模块目标**
连接 Amazon、Walmart、Shopify、TikTok Shop 等平台，获取销售、库存、订单等数据，形成补货驱动信号。
**1.2 范围**
• 订单（Orders）
• 销量（Sales Velocity）
• 库存（Inventory）
• Listing / Catalog
• 补货信号（Replenishment Signal）
• 异常提醒（如库存低、销量飙升）
**1.3 功能点
F1 — 销量同步**
• 每日 / 每时自动从 Marketplace 拉取销量
• 多渠道：FBA / FBM / 1P / DSV / Dropship
**F2 — 库存同步**
• FBA 可用库存
• FBA 在途库存
• 3PL 库存
• Marketplace 库存
**F3 — 订单同步**
• 未发货
• 已发货
• 退货
**F4 — Listing 信息同步**
• SKU 映射 ASIN / UPC / EAN
• 父子体（Parent-Child）
**F5 — 补货信号生成**
基于销量曲线生成 Replenishment Signal。
**1.4 数据模型
SalesRecord**字段类型说明skuStringSKUmarketplaceEnumAmazon/Walmartqtynumber销量dateDate日期
**1.5 用户故事**
**作为运营人员，我希望系统能自动告诉我哪些 SKU 快缺货，让我提前补货。
1.6 异常场景**
• API 限额
• 数据缺失
• 多 SKU 映射冲突
**1.7 关键 KPI**
• 数据拉取成功率
• 需求预测准确率
**2️⃣ OMS（Order Management & Replenishment System）
2.1 模块目标**
构建补货大脑，负责：
• 聚合订单
• 计算库存覆盖
• 输出补货建议
• 触发 PO 引擎
**2.2 范围**
• Order Aggregation
• Inventory Aggregation
• Forecast Engine
• Safety Stock
• Auto Replenishment
**2.3 功能点
F1 — 多渠道订单汇总**
• 按 SKU 汇总所有 Marketplace 订单
• 按日粒度聚合
**F2 — 库存汇总**
维度：类型来源FBA库存Amazon3PL库存Warehouse API在途库存Tracking Engine待采购PO Engine
**F3 — 补货计算**
参数：
• 平均销量（ADS）
• 补货周期（Lead Time）
• 安全库存（Safety Stock）
• 季节性系数（Seasonal Factor）
算法：

`Recommended_Qty = ADS * (LeadTime + SafetyStockDays)`

**F4 — 补货优先级（Priority）**
• 缺货风险评分
• 渠道权重：Walmart > Amazon > Shopify
• GMROI 权重（利润贡献）
**2.4 数据模型（核心 ReplenishmentItem）**字段说明skuSKUforecastQty预测数量riskScore缺货风险评分leadTime交货周期supplier供应商
**2.5 用户故事**
作为采购，我希望看到每个 SKU 的补货建议与补货截止时间（Replenishment Deadline）。
**2.6 KPI**
• 补货预测准确率
• 缺货减少率
• 库存周转提升率
**3️⃣ PO Engine（采购订单引擎）
3.1 模块目标**
自动将补货建议变成实际采购订单。
**3.2 功能范围**
• 自动生成 PO
• 多供应商聚单规则
• Supplier Portal（协作）
• 生产计划
• CRD（Cargo Ready Date）管理
**3.3 功能点
F1 — 自动生成采购订单**
条件满足触发：
• SKU Forecast > MOQ
• SKU 覆盖天数 < 阈值
• 供应商一致
**F2 — 供应商确认流程**
供应商可以：
• 接受 PO
• 修改 CRD
• 上传箱单/发票
• 填写生产时间
**F3 — 物流准备**
PO Ready → 自动生成 Shipping Instruction（SI）。
**3.4 数据模型
POHeader**
• poNumber
• supplier
• createdDate
• status
**POItem**
• sku
• qty
• unitCost
**3.5 用户故事**
作为采购，我需要一个面板显示：
• 新产生的 PO
• 供应商确认状态
• 即将 CRD 超时的 PO
**3.6 KPI**
• CRD 准时率
• PO 生成自动化率
**4️⃣ Freight Module（订舱 & 国际运输）
4.1 模块目标**
对接货代流程，将 PO → Shipment 转换为物流操作。
**4.2 范围**
• Booking
• Container 分配
• 装柜（Stuffing）
• 封条号记录（Seal No）
• VGM
• 船期（ETD/ETA）
• 费用结构（Freight, BAF, Insurance）
**4.3 功能点
F1 — Booking 管理**
• Booking 申请
• Booking Confirmed
• 船司分配 SO Number
• 提单草稿校稿
**F2 — 装柜流程**
• 装柜任务
• 称重 → VGM
• Gate In
**F3 — 船期管理**
• ETD
• ETA
• 移泊（Transshipment）
• Delay 判断（算法）
**F4 — 运费录入**
• Ocean Freight
• Fuel Surcharge
• Insurance
• THC / DOC / Origin Charges
**4.4 数据模型（Shipment）**字段说明shipmentId内部 IDblNumber提单号carrier船司containers箱列表etd/eta预计时间costItems运费项
**4.5 KPI**
• 船期准点率
• Gate In 准点率
• 运费准确率
**5️⃣ Tracking Engine（轨迹引擎 - 核心）
5.1 模块目标**
整合多来源事件（船司 / 港口 / 海关 / 3PL），转换成统一格式的 Tracking Event。
**5.2 范围**
• 事件标准化
• 事件去重
• 多维跟踪（PO / Shipment / Container / SKU）
• Timeline 生成
• 自动异常检测
**5.3 功能点
F1 — 数据源整合**
• Carrier API
• Terminal API
• Customs Broker API
• 3PL API
• 手工录入（Ops）
**F2 — 事件标准化（核心能力）**
统一成：

`TrackingEvent
  - eventType
  - referenceType
  - referenceId
  - time
  - location
  - description
  - costImpact`

**F3 — 状态机（State Machine）**
• PO → Cargo Ready
• Cargo Ready → Gate In
• Gate In → Loaded
• Loaded → Departure
• Arrival → Customs
• Customs → Delivery
• Delivery → Putaway
**F4 — 异常检测**
• 船期延误
• 滞港/滞箱预警
• 清关延迟
• 无事件数据（Dead Shipment）
**5.4 数据模型**
已定义，不重复。
**5.5 KPI**
• Tracking Event 准确率
• 事件延迟刷新率
• 异常检测提前量
**6️⃣ Customs Module（清关模块）
6.1 模块目标**
跟踪目的港清关节点。
**6.2 功能点
F1 — 报关状态记录**
• Declaration Submitted
• Under Review
• Inspection
• Released
**F2 — 关税记录**
• Duty Amount
• Tax Code
• HS Code
**F3 — 清关异常**
• 文件缺失
• 查验
• 商检
**6.3 KPI**
• 清关平均 Lead Time
• 清关异常率
• 查验率
**7️⃣ Port & Drayage Module（港口 & 提柜）
7.1 范围**
• 到港
• 放箱
• Terminal Appointment
• 提柜（Container Pickup）
• 还柜（Container Return）
• 滞港/滞箱计费
**7.2 功能点
F1 — 港口事件**
• Discharged
• Gate Out
• Gate In Return
**F2 — 拖车管理**
• Appointment
• 提柜任务指派
• 拖车费用
**7.3 KPI**
• 提柜准时率
• 滞箱费用减少
**8️⃣ Warehouse / 3PL Module（仓库模块）
8.1 范围**
• ASN
• Receiving
• Putaway
• 库存同步至 Marketplace
**8.2 功能点
F1 — ASN 自动生成**
从 Shipment 自动生成 ASN。
**F2 — 收货管理**
• 收货数量
• 差异（Short / Over）
**F3 — 上架**
• 上架至库位
**F4 — Marketplace 库存同步**
自动更新 Marketplace Available Inventory。
**8.3 KPI**
• 收货 Lead Time
• 上架 Lead Time
• 差异率
**9️⃣ Cost Engine（成本引擎）— Landed Cost 核心
9.1 范围**
• 运费
• 港杂费
• 保险
• 清关税费
• 拖车费
• 3PL费
• SKU 分摊
**9.2 最终结果**
**SKU Landed Cost = (Total Cost) / (Units Received)
9.3 KPI**
• Landed Cost 准确率
• 成本录入完整性
**🔟 Exception Engine（异常引擎）**
检测：
• 清关超时
• 船期延误
• 滞箱滞港
• PO CRD 延迟
• 补货延迟
• 3PL 收货延迟
输出：
• 异常类型
• 影响（ETA、库存断货风险）
• 处理建议（Action Required）
**1️⃣1️⃣ Dashboard & Portal（用户前台）**
提供：
• PO Timeline
• Shipment Timeline
• Container 跟踪
• SKU 补货状态
• 成本分析
• 异常看板
**1️⃣2️⃣ API Hub（集成中心）**
提供：
• Marketplace API
• Freight API
• 3PL API
• Customs API
• Webhook API
**🎯 下一步我可以继续输出：**
👇你可以指定继续深入的方向：
**A. 生成所有模块的详细流程图（Flowchart）
B. 为每个模块生成详细 UI 原型结构（页面级）
C. 为每个模块生成详细字段字典（Field Dictionary）
D. 为每个模块生成 SOP（操作流程）
E. 为整个系统生成“事件驱动架构（Event-Driven Architecture）”
F. 生成该系统的系统架构（Microservices Architecture）**
你想继续让哪个部分深入？
**你说：**

好的，我们继续 **全面深入扩展**，进入 **第二阶段：模块级深度输出**。

> 本阶段将输出 所有模块的：
（1）详细流程图（Flowcharts）
（2）页面结构（UI/UX 信息架构）
（3）字段字典（Field Dictionary）
（4）操作 SOP
（5）事件驱动架构（Event-Driven）
（6）微服务架构（Microservices）
> 

这份内容你可以直接放进：

- Confluence 产品库
- 供应链系统设计
- 公司战略项目文档
- 需求评审文档

我们将以模块为基础，按顺序展开。

---

# 🧩 **模块 1：Marketplace Connector — 深度输出**

---

# 1.1 Marketplace Connector — 详细流程图（Flowchart）

```mermaid
flowchart TD
  A[Start] --> B[Marketplace API Auth & Token Refresh]
  B --> C[拉取销量 Sales]
  C --> D[拉取库存 Inventory]
  D --> E[拉取订单 Orders]
  E --> F[拉取 Listing / Catalog]
  F --> G[数据清洗与 SKU 映射]
  G --> H[写入 Marketplace Data Lake]
  H --> I{ADS / Forecast 触发?}
  I -->|Yes| J[生成 Replenishment Signal]
  I -->|No| K[结束]
  J --> L[Update OMS Replenishment Queue]
  L --> K[结束]

```

---

# 1.2 Marketplace Connector — 页面结构（UI）

### **页面 1：Marketplace 设置页面**

- 添加 Marketplace 账号（Amazon SP-API、Walmart、Shopify）
- Token 状态显示（有效/过期）
- 同步选项（订单、库存、销量、Listing）
- 同步频率（15min / 1h / Daily）

### **页面 2：SKU 映射中心**

- Marketplace SKU → 内部 SKU 映射
- 多市场、多 Listing 聚合

### **页面 3：销量 & 库存仪表盘**

- 按 SKU 查看：
    - 最近 30/60/90 天销量曲线
    - FBA 库存
    - 3PL库存
    - 缺货风险评分

### **页面 4：补货信号面板**

- 所有 SKU 的补货建议
- 最迟下单日（Buy Deadline）
- 覆盖天数（Days of Coverage）

---

# 1.3 Marketplace Connector — 字段字典（Field Dictionary）

### **MarketplaceSales Table**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 唯一 ID |
| sku | String | 我方 SKU |
| marketplace_sku | String | Marketplace SKU |
| platform | Enum | Amazon/Walmart/... |
| qty | Int | 销量 |
| date | Date | 销售日期 |
| fulfillment | Enum | FBA/FBM/DSV |

---

### **MarketplaceInventory Table**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| available | number | 可用库存 |
| inbound | number | 在途 |
| reserved | number | 已锁定 |
| warehouse | String | 仓库（FBA/3PL） |

---

# 1.4 Marketplace Connector — SOP（操作流程）

## **SOP：新增 Marketplace 账号**

1. 打开“Marketplace Settings”
2. 点击“Add Account”
3. 选择 Marketplace
4. 跳转 OAuth 页面
5. 用户授权访问
6. 系统获取 Access Token
7. 验证 token 是否有效
8. 完成绑定
9. 自动同步历史数据（7/30/90 天）

---

# 1.5 Marketplace Connector — 事件驱动架构（Event-Driven）

事件：

| Event Name | Description |
| --- | --- |
| MKP_SALES_UPDATED | 拉取销量完成 |
| MKP_INVENTORY_UPDATED | 库存完成 |
| MKP_ORDER_UPDATED | 订单更新 |
| MKP_FORECAST_TRIGGERED | 触发补货计算 |
| MKP_REPLENISHMENT_SIGNAL_CREATED | 生成补货信号 |

---

# 1.6 Marketplace Connector — 微服务架构

```
marketplace-service
  ├── connectors
  │     ├── amazon-sp-api
  │     ├── walmart-api
  │     ├── shopify-api
  ├── scheduler (定时任务)
  ├── mapping-engine (SKU 映射)
  ├── forecast-publisher (发布到 OMS)

```

---

# 🧩 **模块 2：OMS（补货 & 库存）— 深度输出**

---

# 2.1 OMS — 全流程图

```mermaid
flowchart TD
  A[Start] --> B[汇总订单]
  B --> C[汇总库存 (FBA/3PL/在途)]
  C --> D[计算 ADS 平均销量]
  D --> E[计算需求 FC Forecast]
  E --> F[补货周期 Lead Time 运算]
  F --> G[计算 Days of Coverage]
  G --> H{库存覆盖不足?}
  H -->|Yes| I[生成补货建议]
  H -->|No| J[结束]
  I --> K[触发 PO Engine]
  K --> J[结束]

```

---

# 2.2 OMS — UI 结构

### 页面 1：订单汇总

- 多渠道订单统一展示
- 查看销量趋势

### 页面 2：SKU 全局库存视图

- FBA 可用
- 3PL 可用
- 在途
- 待收货

### 页面 3：补货仪表盘

- 所有 SKU 的：
    - 覆盖天数
    - 缺货风险
    - 建议补货数量

### 页面 4：Forecast 详情

- 预测模块
- 历史曲线 + 预测曲线

---

# 2.3 OMS — 字段字典

### ReplenishmentItem

| 字段 | 说明 |
| --- | --- |
| sku | SKU |
| forecastQty | 预测补货量 |
| replenishmentDeadline | 最迟下单日 |
| riskScore | 缺货风险 |
| leadTime | 补货周期 |
| recommendedQty | 建议补货量 |

---

# 2.4 OMS — SOP

## SOP：补货审核流程

1. 系统自动生成补货列表
2. 采购审核补货建议
3. 采购点击“生成 PO 草稿”
4. 推送 PO Engine

---

# 2.5 OMS — 事件驱动

| Event | Trigger |
| --- | --- |
| OMS_FORECAST_UPDATED | Forecast 计算完成 |
| OMS_REPLENISHMENT_CREATED | 生成补货建议 |
| OMS_TRIGGER_PO | 推送 PO Engine |

---

# 2.6 OMS — 微服务架构

```
oms-service
   ├── order-aggregation
   ├── inventory-aggregation
   ├── forecast-engine
   ├── replenishment-engine
   ├── po-publisher

```

---

# 🧩 **模块 3：PO Engine — 深度输出**

---

# 3.1 PO Engine — 全流程图

```mermaid
flowchart TD
  A[收到补货建议] --> B[SKU 聚单分类]
  B --> C[按供应商拆单]
  C --> D[生成 PO 草稿]
  D --> E[采购审核]
  E --> F[发送给供应商确认]
  F --> G{供应商确认?}
  G -->|Yes| H[供应商填写 CRD/装箱信息]
  G -->|No| I[退回修改]
  H --> J[PO Ready → 进入 Freight Flow]

```

---

# 3.2 PO Engine — UI 结构

- **PO 列表**
    - PO Number
    - Supplier
    - CRD
    - 状态（Draft / Confirmed / Ready）
- **PO 详情**
    - SKU 列表
    - 供应商信息
    - CRD 时间
    - 上传文档（Packing List / Invoice）
- **Supplier Portal**
    - 厂商确认 PO
    - 填写生产周期
    - 填写 CRD

---

# 3.3 PO Engine — 字段字典

### PO Header

| 字段 | 说明 |
| --- | --- |
| poNumber | PO 编号 |
| supplier | 供应商 |
| createdAt | 创建时间 |
| status | Draft/Confirmed/Ready |

---

### PO Item

| 字段 | 说明 |
| --- | --- |
| sku | 商品 SKU |
| qty | 数量 |
| unitCost | 单价 |
| cartonInfo | 箱信息 |

---

# 3.4 PO Engine — SOP

## SOP：供应商确认

1. 系统自动发送 PO
2. 供应商登录 Portal
3. 填写：
    - 生产周期
    - CRD
    - 包装规格
4. 返回确认状态
5. 系统进入 Freight 流程

---

# 3.5 PO Engine — 事件驱动

| Event | Description |
| --- | --- |
| PO_CREATED | PO 草稿生成 |
| PO_CONFIRMED | 供应商确认 |
| PO_READY | 可以开始订舱 |

---

# 3.6 PO Engine — 微服务架构

```
po-service
   ├── po-generator
   ├── po-workflow
   ├── supplier-portal
   ├── freight-publisher

```

---

# 🧩 **模块 4：Freight Module（订舱 & 国际运输）深度**

---

# 4.1 Freight — 全流程图

```mermaid
flowchart TD
  A[PO Ready] --> B[Booking Request]
  B --> C[Booking Confirmed]
  C --> D[装柜计划]
  D --> E[装柜确认/Seal No]
  E --> F[Gate In]
  F --> G[VGM 提交]
  G --> H[Loaded on Vessel]
  H --> I[ETD 出发]
  I --> J[Transit 中转]
  J --> K[ETA 到港]

```

---

# 4.2 Freight — UI 结构

### 页面：Booking 页面

- Booking 申请
- 船司选择
- 船期列表
- 附件上传（SI）

### 页面：Shipment 列表

- Shipment ID
- BL Number
- ETD / ETA

### Container 页面

- Container No
- Seal No
- VGM
- Gate In 状态

---

# 4.3 Freight — 字段字典

### Shipment

| 字段 | 说明 |
| --- | --- |
| shipmentId | 唯一 ID |
| blNumber | 提单号 |
| carrier | 船司 |
| etd | 预计出发时间 |
| eta | 预计到港 |

### Container

| 字段 | 说明 |
| --- | --- |
| containerNo | 箱号 |
| sealNo | 封条 |
| weight | 重量 |

---

# 4.4 Freight — KPI

- 船期准点率
- Gate In 准时率
- 装柜准确率

---

# 4.5 Freight — 微服务架构

```
freight-service
   ├── booking-workflow
   ├── vessel-schedule
   ├── container-engine
   ├── cost-calculator

```

---

# 🧩 **模块 5：Tracking Engine — 深度**

---

# 5.1 Tracking Engine — 全流程图

```mermaid
flowchart TD
  A[接收外部事件] --> B[识别来源]
  B --> C[字段映射标准化]
  C --> D[状态机推进]
  D --> E[写入 TrackingEvent Store]
  E --> F[更新 Shipment/PO/Container 状态]
  F --> G[触发异常检测]
  G --> H[推送到 Portal & 通知系统]

```

---

# 5.2 Tracking — 字段字典（核心）

### TrackingEvent

| 字段 | 说明 |
| --- | --- |
| eventType | GateIn/Loaded/ETA |
| referenceType | Container/Shipment |
| referenceId | MSKU012345 |
| eventTime | 时间 |
| location | 港口/城市 |
| source | 数据来源（船司/3PL） |

---

# 5.3 Tracking — 状态机图

```mermaid
stateDiagram-v2
    [*] --> Cargo_Ready
    Cargo_Ready --> Gate_In
    Gate_In --> Loaded
    Loaded --> ETD
    ETD --> Transit
    Transit --> Arrival
    Arrival --> Customs
    Customs --> Released
    Released --> Delivered
    Delivered --> Putaway
    Putaway --> [*]

```

---

# 5.4 Tracking — KPI

- Tracking Event 完整率
- ETA 准确率
- 异常检测提前量

---

# 5.5 微服务架构

```
tracking-service
   ├── event-normalizer
   ├── state-machine
   ├── anomaly-detector
   ├── timeline-generator

```

---

# 🧩 **模块 6：Customs（清关）深度**

---

# 6.1 Customs — 流程

```mermaid
flowchart TD
  A[Arrival] --> B[Declaration Submitted]
  B --> C[Customs Review]
  C --> D{Hold?}
  D -->|Yes| E[Inspection]
  D -->|No| F[Released]
  E --> F
  F --> G[Delivery to Warehouse]

```

---

# 6.2 Customs — 字段字典

### CustomsEvent

- hsCode
- duty
- checkType（查验 / 通关）
- releaseTime

---

# 6.3 Customs — KPI

- 清关平均时间
- 查验率
- 异常率

---

# 🧩 模块 7：Port & Drayage 深度

---

# 7.1 Workflow

```mermaid
flowchart TD
  A[Arrival Notice] --> B[Terminal Appointment]
  B --> C[Container Pickup]
  C --> D[Delivery to 3PL]
  D --> E[Container Return]

```

---

---

# 🧩 模块 8：Warehouse / 3PL 深度

---

# 8.1 Workflow

```mermaid
flowchart TD
  A[ASN Generated] --> B[Arrival]
  B --> C[Receiving]
  C --> D[Putaway]
  D --> E[Inventory Available]
  E --> F[Sync Back to Marketplace]

```

---

---

# 🧩 模块 9：Cost Engine 深度

---

# 9.1 核心公式：SKU Landed Cost

```
Landed Cost = (All Freight Cost + Port Cost + Duty + Drayage + 3PL Fees) / Units Received

```

---

# 9.2 数据结构

### CostItem

| 字段 | 说明 |
| --- | --- |
| costType | Freight/Duty/Port |
| amount | 金额 |
| currency | 币种 |
| refId | PO/Shipment |

---

---

# 🧩 模块 10：Exception Engine 深度

---

# 10.1 异常类型

- 船期延误
- 清关延迟
- 滞港滞箱
- 补货延迟
- 生产延迟
- 3PL 收货延迟

---

# 10.2 规则引擎（Rule Engine）

```
IF (ETA 延迟 > 2天)
THEN 触发 DelayException

```

---

# 10.3 KPI

- 异常处理时效
- 异常预警提前量

---

---

# 🧩 模块 11：Portal / Dashboard 深度

---

# 11.1 UI 结构（关键页面）

### **1）全链路总览页面（神图）**

- 供应链从 Marketplace → PO → Shipment → Customs → 3PL 的 Timeline

### **2）Shipment 详情**

- 所有事件节点
- ETA预测
- 异常列表

### **3）PO 详情**

### **4）SKU 补货页面**

### **5）成本页面**

- SKU Landed Cost
- Shipment Cost

---

---

# 🧩 模块 12：API Hub 深度

---

# 12.1 API 类别

- Public API（客户）
- System API（内部）
- Webhook API（第三方）

---

# 📢 下一步可以继续输出：

你可以从下面选择继续扩展：

### ✔ A. **输出整套系统的微服务架构图（Microservices Architecture）**

### ✔ B. **输出所有模块的 Database Schema（表结构）**

### ✔ C. **输出每个模块的 UI 原型（按页面画框架）**

### ✔ D. **输出整套事件驱动架构（Event Bus + Topic）**

### ✔ E. **输出端到端 Timeline 模型（所有节点）**

### ✔ F. **输出一版企业战略 PPT（适合对老板讲的 10 页）**

告诉我你想继续哪一部分？

下面我将为你 **逐个模块输出完整 UI 原型（Wireframe 级别）**。

你可以直接把这些 UI 结构用到 Figma / Axure / Balsamiq，也可以继续让我生成更细的组件级原型。

---

# 🎨 **《Supply Chain Brain — 全模块 UI 原型（高保真结构版）》**

> 说明：
> 
> - 全部页面按产品逻辑划分模块
> - 每个页面包含布局、栏目、操作按钮、信息结构
> - 你只需要告诉我“给我画成完整 Figma Wireframe 风格”，我可以继续深化

---

# 1️⃣ **Marketplace Connector 模块 — UI 原型**

---

## **📄 页面 1：Marketplace 账号管理**

```
-----------------------------------------
| Marketplace Accounts                  |
-----------------------------------------
| + Add New Marketplace Account         |
-----------------------------------------

[Account List Table]
--------------------------------------------------------------
| Platform | Account Name | Status | Last Sync | Actions     |
--------------------------------------------------------------
| Amazon   | US-Store-01  | Active | 2025-01-23 | View | Edit |
| Walmart  | WM-Brand     | Active | 2025-01-22 | View | Edit |
| Shopify  | Shop-Global  | Error  | Retry Now  | View | Edit |
--------------------------------------------------------------

```

⚙ **右侧浮动配置面板**

- OAuth Token 状态
- Token Refresh
- Data Scope（Orders/Sales/Inventory）
- Sync Frequency
- History Log

---

## **📄 页面 2：SKU 映射中心**

```
---------------------------------------------------------
| SKU Mapping Center                                    |
---------------------------------------------------------
Search: [__________]   Filter: Platform ▼  Unmapped ▼
---------------------------------------------------------

[Mapping Table]
-----------------------------------------------------------------------
| Marketplace SKU | Platform | Internal SKU | Status  | Actions       |
-----------------------------------------------------------------------
| B0ABC123        | Amazon   | SKU-1001     | Mapped  | Edit | Remove |
| WM-998877       | Walmart  | —            | Missing | Map Now      |
| SHP-121212      | Shopify  | SKU-2009     | Mapped  | Edit | Remove |
-----------------------------------------------------------------------

```

操作面板：

- 映射 SKU → 自动建议
- 批量映射
- 导出 SKU 映射模板

---

## **📄 页面 3：销量与库存仪表盘**

### 顶部筛选器：

- Platform
- SKU
- Date Range

```
-----------------------------------------
| SKU Overview: SKU-1001                |
-----------------------------------------
| Sales Curve (30/60/90 days chart)     |
| Inventory Chart (FBA / 3PL / Inbound) |
-----------------------------------------
| ADS: 120 units/day                    |
| Days of Coverage: 14 days (RED)       |
-----------------------------------------

```

---

# 2️⃣ **OMS 模块 — UI 原型**

---

## **📄 页面 1：订单 & 库存汇总**

```
-----------------------------------------------------------
| OMS Dashboard                                           |
-----------------------------------------------------------

[Metrics Cards]
--------------------------------------------------
| Total Orders Today | Total Inventory | Sell Rate |
--------------------------------------------------

[Orders Table]
-------------------------------------------------------------
| Order ID | SKU | Qty | Channel | Date | Status             |
-------------------------------------------------------------
| 981233   | SKU-1001 | 2 | Amazon | 1/22 | Shipped        |
| 345987   | SKU-2002 | 1 | Walmart | 1/22 | Pending       |
-------------------------------------------------------------

```

---

## **📄 页面 2：补货仪表盘（核心 UI）**

```
---------------------------------------------------------
| Replenishment Dashboard                               |
---------------------------------------------------------

[Filters] SKU ▼ Supplier ▼ Risk Level ▼

[Replenishment Table]
------------------------------------------------------------------------
| SKU       | ADS | Coverage Days | Lead Time | Recommended Qty | Action |
------------------------------------------------------------------------
| SKU-1001  | 120 | 14 (RED)      | 35 days   | 4,200 qty       | Create PO |
| SKU-2002  | 30  | 25 (YELLOW)   | 40 days   | 1,200 qty       | Create PO |
| SKU-3003  | 5   | 90 (GREEN)    | 20 days   | 0               | —         |
------------------------------------------------------------------------

```

右侧详情弹窗：

- 历史销量折线图
- 库存变化折线图
- Forecast 预测曲线
- 补货计算公式（透明）

---

# 3️⃣ **PO Engine 模块 — UI 原型**

---

## **📄 页面 1：PO 列表**

```
--------------------------------------------------------
| Purchase Orders                                      |
--------------------------------------------------------

[Filters] Supplier ▼ Status ▼ Date ▼

[PO Table]
-------------------------------------------------------------------
| PO Number | Supplier | CRD | Total Qty | Status | Actions        |
-------------------------------------------------------------------
| PO-2025-001 | ABC Factory | Feb 18 | 5000 | Draft | View | Edit |
| PO-2025-002 | XYZ Mfg     | Feb 20 | 3000 | Ready | View       |
-------------------------------------------------------------------

```

---

## **📄 页面 2：PO 详情**

```
---------------------------------------------------------
| PO-2025-001 Detail                                     |
---------------------------------------------------------

[Header Info Panel]
---------------------------------------------------------
Supplier: ABC Factory
Status: Draft
Created: 2025-01-20
CRD: Feb 18, 2025
---------------------------------------------------------

[Items Table]
---------------------------------------------------------
| SKU       | Description | Qty | Unit Cost | Total     |
---------------------------------------------------------
| SKU-1001  | Product A   | 1200 | 3.50     | 4200.00   |
| SKU-1002  | Product B   | 800  | 4.00     | 3200.00   |
---------------------------------------------------------

[Vendor Actions Panel]
- Confirm PO
- Upload Invoice
- Upload Packing List
- Enter CRD

```

---

# 4️⃣ **Freight 模块 — UI 原型**

---

## **📄 页面 1：Booking 管理**

```
---------------------------------------------------------
| Booking Management                                     |
---------------------------------------------------------

[Booking Table]
---------------------------------------------------------------------
| Booking ID | Carrier | POL/POD     | ETD   | CRD | Status | Action |
---------------------------------------------------------------------
| BK-001     | MAERSK  | SHA → LAX   | Feb10 | Feb8| Confirmed | View |
| BK-002     | COSCO   | YTN → NYC   | Feb14 | Feb12| Pending | Edit |
---------------------------------------------------------------------

```

---

## **📄 页面 2：Shipment 详情（关键页面）**

```
---------------------------------------------------
| Shipment SHP-2025-001                           |
---------------------------------------------------

Timeline View (left side)
------------------------------------
Cargo Ready (Jan 18)
Gate In (Jan 20)
Loaded (Jan 22)
ETD (Jan 23)
Transit
ETA (Feb 20)
------------------------------------

Container Panel (right side)
------------------------------------
Container No.: MSKU1234567
Size: 40HQ
Seal No: 998877
VGM: 25,000 kg
Status: Gate In
------------------------------------

Cost Panel
------------------------------------
Freight: $4,000
BAF: $200
Insurance: $50
------------------------------------

```

---

# 5️⃣ **Tracking Engine — UI 原型**

---

## **📄 页面 1：Shipment Tracking Timeline**

```
---------------------------------------------------------
| Tracking Timeline: Shipment SHP-2025-001               |
---------------------------------------------------------

Vertical Timeline Component
---------------------------------------------------------
● Cargo Ready — Jan 18 (Supplier)
   Details: Supplier completed packing

● Gate In — Jan 20 (Terminal)
   Location: Shanghai Yangshan Terminal

● Loaded on Vessel — Jan 22 (Carrier)
   Vessel: Maersk Essen

● ETD — Jan 23
   Delay: +1 day

● Transit — Jan 25–Feb 15
   Status: On the Ocean

● ETA — Feb 20
---------------------------------------------------------

Right Side Panel:
- Last Event Source
- ETA Confidence Score
- Delay Explanation

```

---

# 6️⃣ **Customs 模块 — UI 原型**

---

## **📄 页面：清关状态页面**

```
---------------------------------------------------------
| Customs Status — SHP-2025-001                         |
---------------------------------------------------------

[Customs Info Panel]
----------------------------
HS Code: 9403.20
Duty Rate: 8%
Customs Broker: XXX
----------------------------

[Status Timeline]
● Declaration Submitted — Feb 22
● Under Review — Feb 23
● Inspection — Feb 24
● Released — Feb 25

```

---

# 7️⃣ **Port & Drayage 模块 — UI 原型**

---

## **📄 页面：提柜任务中心**

```
---------------------------------------------------------
| Drayage Tasks                                          |
---------------------------------------------------------

[Task Table]
-----------------------------------------------------------------------
| Task ID | Container | Terminal | Appointment | Status   | Action     |
-----------------------------------------------------------------------
| DR-001  | MSKU1234  | LAX T12  | Feb 28 10:00| Pending  | Assign     |
| DR-002  | TEMU5566  | LAX T06  | Feb 29 14:00| In Transit | View    |
-----------------------------------------------------------------------

```

---

# 8️⃣ **Warehouse / 3PL 模块 — UI 原型**

---

## **📄 页面：ASN & 收货**

```
---------------------------------------------------------
| ASN Receiving                                          |
---------------------------------------------------------

[ASN Table]
-------------------------------------------------------------------
| ASN Number | Shipment | ETA | Qty | Status | Actions            |
-------------------------------------------------------------------
| ASN-0001   | SHP-001  | Feb 20 | 5000 | Receiving | View | Complete |
-------------------------------------------------------------------

右侧面板（Receiving Form）：
- 实收数量
- 差异数量
- 上架位置选择
- 上传收货图片

```

---

# 9️⃣ **Cost Engine 模块 — UI 原型**

---

## **📄 页面：成本拆分 & SKU Landed Cost**

```
---------------------------------------------------------
| Landed Cost Calculator — Shipment SHP-2025-001        |
---------------------------------------------------------

[Cost Breakdown]
---------------------------------------------------------
Ocean Freight:        $4,000
Insurance:            $50
Port Charges:         $320
Duty:                 $1,200
Drayage:              $450
3PL Receiving:        $150
---------------------------------------------------------
Total Cost:           $6,170

[SKU Allocation Table]
-------------------------------------------------------------
| SKU       | Qty Received | Allocated Cost | Cost per Unit |
-------------------------------------------------------------
| SKU-1001  | 3000         | $4,000         | $1.33         |
| SKU-1002  | 2000         | $2,170         | $1.08         |
-------------------------------------------------------------

```

---

# 🔟 **Exception Engine — UI 原型**

---

## **📄 页面：异常监控中心（Exception Dashboard）**

```
---------------------------------------------------------
| Exception Dashboard                                    |
---------------------------------------------------------

[Metrics Cards]
-------------------------------------
| Delay Shipments: 12 (RED)        |
| Customs Hold: 4                  |
| Detention Risk: 8 (YELLOW)       |
-------------------------------------

[Exception Table]
---------------------------------------------------------------------
| Type         | Shipment | Description            | Impact | Action |
---------------------------------------------------------------------
| ETA Delay    | SHP-001  | Vessel delayed +3 days | High   | View   |
| Customs Hold | SHP-004  | Document missing       | High   | Fix    |
| DEM Risk     | CTN-9921 | Free time ends in 1 day| High   | Pay    |
---------------------------------------------------------------------

```

---

# 1️⃣1️⃣ **Dashboard & Portal — UI 原型（最终端）**

---

## **🌐 页面：全链路可视化（旗舰页面）**

```
-------------------------------------------
| End-to-End Supply Chain Visualization  |
-------------------------------------------

Marketplace → PO → Production → Booking →
Gate In → Loaded → ETD → Transit → Arrival →
Customs → Drayage → Warehouse → Marketplace Sync

横向 Timeline（含图标 + 状态）：
[Marketplace Orders] — [PO] — [Shipment] — [Customs] — [3PL]

右侧信息面板：
- ETA / Delay
- Latest Event
- Risk Score
- Cost Summary

```

---

# 1️⃣2️⃣ **API Hub — UI 原型**

---

## **📄 页面：API 控制台**

```
---------------------------------------------------------
| API Hub                                                |
---------------------------------------------------------

[API Keys Panel]
- Create New API Key
- Permissions: Read / Write / Tracking Only

[Webhook Settings]
- SUBSCRIBE: Shipment Update
- SUBSCRIBE: Customs Update
- SUBSCRIBE: ASN Update

[API Logs]
---------------------------------------------------------
| Time       | Endpoint            | Method | Status     |
---------------------------------------------------------
| 10:22:31   | /v1/shipment        | GET    | 200 OK     |
| 10:23:02   | /v1/tracking-event  | POST   | 401 (Auth) |
---------------------------------------------------------

```