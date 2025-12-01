# 供应链可视化 Portal

一个现代化的前端供应链可视化系统，展示从 Marketplace 销量和库存到 PO、国际运输、清关、仓库收货以及最终 Marketplace 库存回流的完整链路。

## ✨ 产品特色

### 🎯 核心定位

这是一个**前端 Portal 产品**，用来向客户、内部团队展示完整供应链链路的可视化系统。

### 🌟 产品价值

1. **从 Marketplace 开始的供应链可视化** - 从销量、库存到补货，完整的端到端视图
2. **真实运输节点跟踪** - 基于货代实际执行的真实动态数据
3. **全链路端到端可视化** - PO + 运输 + 清关 + 3PL 在一个 Portal 查看
4. **清晰的范围定位** - 只做可视化展示，不涉及后端操作逻辑

## 📋 功能范围

### 1️⃣ Marketplace（只读展示）
- 销量（Sales Velocity）
- Marketplace 库存（FBA / FBM / Shopify）
- 补货提醒（Replenishment Alert）

### 2️⃣ PO（采购订单）展示
- PO 列表（PO Number / Supplier / Quantity / ETA）
- PO 状态：Draft → Confirmed → Ready → Shipped
- PO 详情（含 SKU、供应商、关联 Shipment）

### 3️⃣ 国际运输 Tracking（核心亮点）

完整展示货代优势的运输节点：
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

**时间轴（Timeline）可视化是重点功能**

### 4️⃣ Container / Shipment 跟踪
- Container No / BL No / Vessel / Voyage
- 当前节点（In Transit / In Customs / Picked Up）
- 延误标识（Delay Flag）

### 5️⃣ 仓库 / 3PL 展示
- ASN
- Appointment
- Receiving
- Putaway
- Received vs PO Qty 对比

### 6️⃣ Marketplace 库存回流（只读）
- 已入库 → 更新至 Marketplace
- 只展示在途/可用库存变化

## 🖥️ 页面结构

1. **Dashboard** - 首页统计与概览
2. **Marketplace Overview** - 库存与销量分析
3. **Purchase Orders** - PO 列表 & 详情
4. **Shipments** - Shipment / Container 列表
5. **Shipment Detail** - Shipment 详情（含 Timeline）
6. **Warehouse & 3PL** - 仓库收货页面

## 🛠️ 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 快速构建工具
- **React Router** - 路由管理
- **Tailwind CSS** - 样式框架
- **Lucide React** - 图标库

## 🚀 快速开始

### 环境要求

- Node.js 18+ 
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

服务将在 `http://localhost:5173` 启动

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 📁 项目结构

```
tracking/
├── src/
│   ├── components/          # UI 组件
│   │   ├── ui/             # 基础 UI 组件
│   │   │   ├── Badge.tsx
│   │   │   ├── Button.tsx
│   │   │   └── Card.tsx
│   │   ├── layout/         # 布局组件
│   │   │   └── Layout.tsx
│   │   ├── Timeline.tsx    # 时间轴组件
│   │   └── StatusBadge.tsx # 状态徽章
│   ├── pages/              # 页面组件
│   │   ├── Dashboard.tsx
│   │   ├── Marketplace.tsx
│   │   ├── POList.tsx
│   │   ├── PODetail.tsx
│   │   ├── ShipmentList.tsx
│   │   ├── ShipmentDetail.tsx
│   │   └── Warehouse.tsx
│   ├── data/               # 模拟数据
│   │   └── mockData.ts
│   ├── types/              # TypeScript 类型
│   │   └── index.ts
│   ├── lib/                # 工具函数
│   │   └── utils.ts
│   ├── App.tsx             # 主应用组件
│   ├── main.tsx            # 应用入口
│   └── index.css           # 全局样式
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🎨 设计风格

本项目遵循 [item.com](https://design.item.com/) 设计风格：
- 简洁现代的界面设计
- 专业的视觉呈现
- 优秀的用户体验
- 清晰的信息层级

## 📊 数据说明

当前版本使用模拟数据（Mock Data）进行展示。在实际部署时，可以：

1. 连接到真实的 API 接口
2. 集成现有的数据源
3. 通过 API Gateway 获取数据

所有数据接口都在 `src/data/mockData.ts` 中定义，便于后续替换为真实 API 调用。

## 🚫 Out of Scope（明确不做）

为保持范围清晰，以下功能**不在本系统范围内**：

- ❌ 后端补货算法
- ❌ PO 自动生成
- ❌ 报关/订舱操作
- ❌ 成本/Landed Cost 计算
- ❌ Marketplace 写回操作
- ❌ 审批流程
- ❌ 多语言/多角色复杂权限

**Portal 只展示数据，不承担业务操作。**

## 📝 开发说明

### 添加新页面

1. 在 `src/pages/` 创建新的页面组件
2. 在 `src/App.tsx` 中添加路由
3. 在 `src/components/layout/Layout.tsx` 中添加导航链接

### 修改数据

修改 `src/data/mockData.ts` 中的模拟数据，页面会自动更新。

### 自定义样式

- 全局样式在 `src/index.css`
- 使用 Tailwind CSS 工具类进行样式定制
- 自定义主题颜色在 `tailwind.config.js`

## 📄 许可证

Copyright © 2024 Supply Chain Portal. All rights reserved.

---

## 🔗 相关文档

- [产品需求文档](./scope.md) - 详细的产品范围说明
- [技术规范](./tech.md) - 设计风格指南

---

**开发团队**: Supply Chain Tech Team  
**最后更新**: 2024-11





