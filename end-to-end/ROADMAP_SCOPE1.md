# 🚀 Supply Chain Brain (SCB) - 完整实施路线图

## 📅 基于 scope1.md 的迭代计划

**文档版本**: v1.0  
**创建日期**: 2024-11-17  
**状态**: Phase 0 → Phase 1 启动

---

## 🎯 总体目标

基于 scope1.md 的完整 PRD，构建一个端到端的供应链大脑系统：

**核心价值主张**：
> 从 Marketplace → OMS → PO → Freight → Customs → Warehouse → Marketplace 的完整闭环，实现供应链的全链路可视化、成本透明和智能补货。

---

## 📊 当前状态评估

### ✅ 已完成 (Current State - Phase 0)

| 模块 | 完成度 | 说明 |
|------|--------|------|
| 基础框架 | 100% | React + TypeScript + Vite + Tailwind |
| 左右布局 | 100% | 可折叠侧边栏 + Supply模块化 |
| Dashboard | 70% | 基础统计 + Pipeline可视化 |
| Marketplace | 60% | 只读展示 + 库存表格 |
| PO管理 | 70% | 列表 + 详情 + 状态流转 |
| Shipments | 90% | 11节点Timeline + Ports + Costs |
| Warehouse | 60% | ASN列表 + 基础流程 |

### 🔴 待实现 (Gap Analysis)

根据 scope1.md，以下是核心缺口：

| scope1 模块 | 当前状态 | 优先级 |
|------------|---------|--------|
| **Marketplace Connector** | 仅展示层 | P0 |
| **OMS 补货引擎** | 未实现 | P0 |
| **Forecast Engine** | 未实现 | P1 |
| **PO Engine** | 部分展示 | P1 |
| **Tracking Engine** | 基础完成 | P0 完善 |
| **Cost Engine** | 费用展示 | P1 完善 |
| **Exception Engine** | 未实现 | P1 |
| **Customs Module** | Timeline中有 | P2 |
| **Port & Drayage** | Timeline中有 | P2 |
| **Vendor Portal** | 未实现 | P2 |
| **API Hub** | 未实现 | P2 |
| **AI Auto Replenishment** | 未实现 | P3 |

---

## 🗓️ 分阶段实施计划

---

## **Phase 1: 核心引擎与数据模型** (Week 1-2)

### 目标
建立系统的数据基础和核心引擎

### 📋 任务清单

#### 1.1 完善数据模型
- [ ] 创建完整的 TypeScript 类型定义
  - `MarketplaceSales`
  - `MarketplaceInventory`
  - `ReplenishmentItem`
  - `POHeader` / `POItem`
  - `TrackingEvent` (标准化)
  - `CostItem`
  - `CustomsEvent`
  - `ASNDetail`

#### 1.2 Tracking Engine 增强
- [ ] 实现 TrackingEvent 标准化模型
- [ ] 添加事件去重逻辑
- [ ] 实现状态机完整流转
- [ ] 添加异常检测基础规则
  - ETA 延迟检测
  - 清关超时检测
  - 滞箱预警

#### 1.3 Mock Data 完善
- [ ] 扩充 Marketplace 模拟数据
  - 30/60/90天销量数据
  - 多渠道库存数据
- [ ] 添加完整的 Forecast 数据
- [ ] 添加 ReplenishmentItem 数据
- [ ] 添加 Exception 模拟数据

### 交付物
- ✅ 完整的类型定义文件
- ✅ TrackingEvent 标准化引擎
- ✅ 丰富的模拟数据集

---

## **Phase 2: Marketplace Connector 增强** (Week 2-3)

### 目标
实现完整的 Marketplace 数据展示和补货信号

### 📋 任务清单

#### 2.1 SKU 映射中心
- [ ] 创建 SKU 映射管理页面
- [ ] Marketplace SKU → Internal SKU 映射表
- [ ] 批量映射功能
- [ ] 映射状态跟踪

#### 2.2 销量与库存仪表盘增强
- [ ] 添加销量趋势图表 (30/60/90天)
  - 使用 Chart.js 或 Recharts
- [ ] FBA/3PL/在途库存可视化
- [ ] Days of Coverage 计算展示
- [ ] 缺货风险评分可视化

#### 2.3 补货信号面板
- [ ] 创建 ReplenishmentSignal 组件
- [ ] 显示所有需要补货的 SKU
- [ ] 最迟下单日 (Buy Deadline) 倒计时
- [ ] 一键生成 PO 功能

### 交付物
- ✅ SKU Mapping Center 页面
- ✅ 增强的 Marketplace Dashboard
- ✅ Replenishment Signal 面板

---

## **Phase 3: OMS 补货大脑** (Week 3-4)

### 目标
实现智能补货计算和决策支持

### 📋 任务清单

#### 3.1 补货计算引擎
- [ ] 实现 ADS (Average Daily Sales) 计算
- [ ] 实现 Lead Time 管理
- [ ] 实现 Safety Stock 计算
- [ ] 实现补货公式：
  ```
  Recommended_Qty = ADS * (LeadTime + SafetyStockDays)
  ```

#### 3.2 补货仪表盘
- [ ] 创建 Replenishment Dashboard 页面
- [ ] SKU 覆盖天数表格
  - 红色 (<10天)
  - 黄色 (10-20天)
  - 绿色 (>20天)
- [ ] 补货优先级排序
- [ ] 批量生成 PO 功能

#### 3.3 Forecast 可视化
- [ ] 历史销量曲线
- [ ] 预测销量曲线
- [ ] 置信区间展示
- [ ] 季节性调整因子

### 交付物
- ✅ Replenishment Engine (计算逻辑)
- ✅ Replenishment Dashboard 页面
- ✅ Forecast 可视化组件

---

## **Phase 4: PO Engine 完善** (Week 4-5)

### 目标
实现完整的 PO 生命周期管理

### 📋 任务清单

#### 4.1 PO 自动生成
- [ ] 实现补货建议 → PO 草稿转换
- [ ] 按供应商自动聚单
- [ ] MOQ (最小起订量) 检查
- [ ] PO 草稿审核流程

#### 4.2 Supplier Portal (简化版)
- [ ] Supplier 列表管理
- [ ] PO 确认界面
- [ ] CRD (Cargo Ready Date) 填写
- [ ] 上传 Packing List / Invoice

#### 4.3 PO → Freight 流转
- [ ] PO Ready 状态触发
- [ ] 自动生成 Shipping Instruction
- [ ] 关联 Shipment 创建

### 交付物
- ✅ PO 自动生成逻辑
- ✅ Supplier Portal 基础版
- ✅ PO → Freight 流转机制

---

## **Phase 5: Cost Engine - Landed Cost** (Week 5-6)

### 目标
实现完整的成本追踪和 SKU Landed Cost 计算

### 📋 任务清单

#### 5.1 Cost Item 管理
- [ ] 创建 Cost Item 管理界面
- [ ] 7类费用录入
  - Freight
  - Documentation
  - Customs
  - Port Charges
  - Inland Transport
  - Insurance
  - Other
- [ ] 费用状态跟踪 (Paid/Pending)
- [ ] 到期日期提醒

#### 5.2 Landed Cost 计算器
- [ ] 实现 Landed Cost 公式：
  ```
  SKU Landed Cost = (Total Cost) / (Units Received)
  ```
- [ ] 费用分摊到 SKU
- [ ] Cost Breakdown 可视化
- [ ] 成本对比分析

#### 5.3 财务报表
- [ ] Shipment 成本报表
- [ ] SKU 成本分析
- [ ] 供应商成本对比
- [ ] 线路成本分析

### 交付物
- ✅ Cost Management 界面
- ✅ Landed Cost Calculator
- ✅ 成本报表模块

---

## **Phase 6: Exception Engine** (Week 6-7)

### 目标
实现智能异常检测和预警

### 📋 任务清单

#### 6.1 异常检测规则
- [ ] ETA 延迟检测
  - 规则：ETA delay > 2 days → Alert
- [ ] 清关超时检测
  - 规则：Customs > 5 days → Alert
- [ ] 滞箱/滞港预警
  - 规则：Free time - 2 days → Warning
- [ ] 补货延迟预警
  - 规则：Days of Coverage < 10 → Alert

#### 6.2 异常监控中心
- [ ] 创建 Exception Dashboard
- [ ] 异常类型分类展示
- [ ] 异常优先级排序
- [ ] 异常处理工作流
- [ ] 异常影响分析

#### 6.3 通知系统
- [ ] Portal 内消息中心
- [ ] 异常提醒 Badge
- [ ] 异常详情弹窗
- [ ] 异常处理记录

### 交付物
- ✅ Exception Detection Engine
- ✅ Exception Dashboard
- ✅ Notification System

---

## **Phase 7: Customs & Port 模块完善** (Week 7-8)

### 目标
完善清关和港口操作的详细追踪

### 📋 任务清单

#### 7.1 Customs 模块
- [ ] 创建独立的 Customs 页面
- [ ] 清关状态详细追踪
  - Declaration Submitted
  - Under Review
  - Inspection
  - Released
- [ ] HS Code 管理
- [ ] Duty 计算展示
- [ ] 清关文档管理

#### 7.2 Port & Drayage 模块
- [ ] 创建 Drayage Tasks 页面
- [ ] Terminal Appointment 管理
- [ ] Container Pickup 任务分配
- [ ] 提柜状态追踪
- [ ] 滞箱费用计算

### 交付物
- ✅ Customs Management 页面
- ✅ Drayage Tasks 页面
- ✅ 港口操作完整流程

---

## **Phase 8: API Hub & Integration** (Week 8-9)

### 目标
建立开放的 API 体系

### 📋 任务清单

#### 8.1 API 控制台
- [ ] 创建 API Hub 页面
- [ ] API Key 管理
- [ ] API 权限配置
- [ ] API 文档生成

#### 8.2 Webhook 系统
- [ ] Webhook 配置界面
- [ ] 事件订阅管理
  - Shipment Update
  - Customs Update
  - ASN Update
  - Exception Alert
- [ ] Webhook 测试工具
- [ ] Webhook 日志

#### 8.3 API 日志与监控
- [ ] API 调用日志
- [ ] API 性能监控
- [ ] API 错误追踪
- [ ] API 使用统计

### 交付物
- ✅ API Hub 页面
- ✅ Webhook 系统
- ✅ API 文档和监控

---

## **Phase 9: 端到端 Timeline 可视化** (Week 9-10)

### 目标
实现旗舰级的全链路可视化页面

### 📋 任务清单

#### 9.1 全链路 Timeline
- [ ] 创建 End-to-End Timeline 页面
- [ ] 集成所有模块节点：
  ```
  Marketplace Order → OMS Forecast → PO Created → 
  Vendor Confirmed → Cargo Ready → Booking → 
  Gate In → Loaded → ETD → Transit → Arrival → 
  Customs → Released → Pickup → Warehouse → 
  Putaway → Inventory Sync → Back to Marketplace
  ```
- [ ] 每个节点显示详细信息
- [ ] 节点间连接线动画
- [ ] 当前进度高亮

#### 9.2 交互式可视化
- [ ] 点击节点查看详情
- [ ] 悬停显示 Tooltip
- [ ] 延迟节点红色标识
- [ ] 完成节点绿色标识
- [ ] 进行中节点蓝色脉动

#### 9.3 多维度查询
- [ ] 按 PO 查询
- [ ] 按 Shipment 查询
- [ ] 按 SKU 查询
- [ ] 按供应商查询

### 交付物
- ✅ End-to-End Timeline 页面
- ✅ 交互式可视化组件
- ✅ 多维度查询功能

---

## **Phase 10: AI & 自动化** (Week 10-12)

### 目标
引入 AI 能力，实现智能补货和自动订舱

### 📋 任务清单

#### 10.1 AI 销量预测
- [ ] 集成时间序列预测模型
- [ ] 季节性调整
- [ ] 趋势识别
- [ ] 置信区间计算

#### 10.2 智能补货建议
- [ ] AI 推荐补货数量
- [ ] 考虑因素：
  - 历史销量
  - 季节性
  - 促销计划
  - Lead Time
  - 供应商可靠性
- [ ] 补货时机优化

#### 10.3 自动订舱
- [ ] 船期推荐引擎
- [ ] 最优路线推荐
- [ ] 成本优化
- [ ] ETA 预测

### 交付物
- ✅ AI Forecast Engine
- ✅ Smart Replenishment
- ✅ Auto Booking Recommendation

---

## 📈 关键指标 (KPI)

### 业务指标

| 指标 | 当前 | Phase 6 目标 | Phase 10 目标 |
|------|------|------------|-------------|
| 补货准确率 | - | 85% | 95% |
| 缺货率降低 | - | 30% | 50% |
| 库存周转提升 | - | 15% | 30% |
| ETA 准确率 | - | 80% | 90% |
| 成本透明度 | 60% | 90% | 100% |
| 异常提前预警 | - | 2天 | 5天 |

### 技术指标

| 指标 | Phase 6 目标 | Phase 10 目标 |
|------|------------|-------------|
| 页面响应时间 | <500ms | <300ms |
| API 可用性 | 99% | 99.9% |
| 数据刷新延迟 | <5min | <1min |
| 前端测试覆盖率 | 60% | 80% |

---

## 🎯 优先级矩阵

### P0 - 必须立即实现
1. ✅ Tracking Engine 标准化
2. ✅ OMS 补货计算
3. ✅ Cost Engine 基础
4. ✅ Exception Engine 核心

### P1 - 近期实现
5. Marketplace Connector 增强
6. PO Engine 完善
7. Customs 详细追踪
8. Landed Cost 完整

### P2 - 中期实现
9. API Hub
10. Vendor Portal
11. Port & Drayage 完整
12. 报表系统

### P3 - 长期实现
13. AI 预测
14. 自动化决策
15. 移动端
16. 高级分析

---

## 🏗️ 技术架构演进

### 当前架构 (Phase 0)
```
Frontend (React)
  └── Mock Data Layer
```

### Phase 6 目标架构
```
Frontend (React)
  ├── State Management (Redux/Zustand)
  ├── API Client Layer
  └── Mock Data / Real API Toggle

Backend API (Future)
  ├── Tracking Service
  ├── OMS Service
  ├── Cost Service
  └── Exception Service
```

### Phase 10 目标架构
```
Frontend (React + TypeScript)
  ├── State Management
  ├── API Client
  └── Real-time Updates (WebSocket)

Backend Microservices
  ├── Marketplace Connector
  ├── OMS Engine
  ├── PO Engine
  ├── Tracking Engine
  ├── Cost Engine
  ├── Exception Engine
  ├── Customs Service
  ├── Port Service
  ├── Warehouse Service
  ├── API Gateway
  └── AI/ML Service

Infrastructure
  ├── Event Bus (Kafka)
  ├── Database (PostgreSQL)
  ├── Cache (Redis)
  └── Message Queue
```

---

## 📚 文档计划

### 每个 Phase 交付文档
1. **功能说明文档** - 新增功能详细说明
2. **API 文档** - 接口定义和示例
3. **用户手册** - 操作指南
4. **测试报告** - 测试用例和结果
5. **更新日志** - CHANGELOG.md

### 持续维护文档
- README.md
- ARCHITECTURE.md
- API_REFERENCE.md
- USER_GUIDE.md
- DEPLOYMENT.md

---

## 🚦 风险与依赖

### 风险

| 风险 | 影响 | 缓解措施 |
|------|------|---------|
| Scope 过大 | 高 | 分阶段实施，MVP 优先 |
| 数据模型变更 | 中 | 预留扩展字段，版本化 |
| 性能问题 | 中 | 及早测试，优化关键路径 |
| 集成复杂度 | 高 | 标准化 API，模块解耦 |

### 依赖

| 依赖项 | 状态 | 影响模块 |
|-------|------|---------|
| Marketplace API | 未对接 | Marketplace Connector |
| 后端 API | 未开发 | 所有模块 |
| 图表库 | 需选型 | Dashboard, OMS |
| AI/ML 服务 | 未规划 | Phase 10 |

---

## 🎉 里程碑

### Milestone 1: MVP 完成 (End of Phase 3)
- ✅ 核心 Tracking 完整
- ✅ 基础补货功能
- ✅ PO 管理完整
- ✅ 端到端可视化

### Milestone 2: 生产就绪 (End of Phase 6)
- ✅ 所有核心功能完整
- ✅ 异常监控完善
- ✅ 成本完全透明
- ✅ 用户体验优化

### Milestone 3: 智能化 (End of Phase 10)
- ✅ AI 预测上线
- ✅ 自动化决策
- ✅ API 完全开放
- ✅ 移动端支持

---

## 📞 下一步行动

### 立即开始 (本周)

1. **创建完整类型定义** ✅
   ```bash
   创建 src/types/scope1.ts
   ```

2. **扩充 Mock Data** ✅
   ```bash
   更新 src/data/mockData.ts
   添加 30/60/90天销量数据
   添加 Forecast 数据
   ```

3. **创建 Replenishment Signal 组件** ✅
   ```bash
   src/components/ReplenishmentSignal.tsx
   ```

4. **更新 Dashboard** ✅
   ```bash
   添加更多端到端可视化
   ```

### 本周目标
- [ ] 完成 Phase 1 所有任务
- [ ] 开始 Phase 2 的 SKU Mapping Center

---

## 💡 建议

### 短期建议 (Phase 1-3)
1. **专注 MVP**: 先完成核心功能，再做增强
2. **模拟数据优先**: 用丰富的 Mock Data 验证 UX
3. **组件化**: 创建可复用的图表和表格组件
4. **响应式**: 确保所有新页面都是响应式的

### 中期建议 (Phase 4-6)
1. **性能优化**: 大量数据时的性能测试
2. **代码质量**: 引入单元测试
3. **文档完善**: 每个模块都有使用文档
4. **用户反馈**: 收集早期用户反馈

### 长期建议 (Phase 7-10)
1. **后端对接**: 逐步替换 Mock Data
2. **实时更新**: 引入 WebSocket
3. **AI 集成**: 引入预测模型
4. **国际化**: 支持多语言

---

**更新时间**: 2024-11-17  
**版本**: v1.0  
**状态**: ✅ 路线图已制定，Phase 1 启动

---

🎊 **下一步：立即开始 Phase 1 的实施！**

