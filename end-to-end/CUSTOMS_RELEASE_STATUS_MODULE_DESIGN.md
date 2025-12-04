# Customs Release Status Module Design (海关放行状态模块设计)

## 📋 业务概述

Customs Release Status（海关放行状态）模块用于跟踪和管理海关清关流程的各个阶段，从报关提交到最终放行的完整状态跟踪。这是供应链中货物到达目的港后的关键环节。

## 🎯 业务目标

1. **清关状态跟踪**：实时跟踪海关清关的各个阶段
2. **时效监控**：监控清关时长，识别延误风险
3. **异常预警**：提前预警可能被查验或扣留的货物
4. **成本跟踪**：跟踪清关产生的费用
5. **效率优化**：优化清关流程，提高放行速度

## 🔄 业务流程

### 1. 清关状态流转

```
货物到达目的港
    ↓
报关申报提交（Declaration Submitted）
    ↓
海关审核中（Under Review）
    ├─ 通过审核 → 直接放行（Released）
    ├─ 需要查验 → 进入查验流程（Inspection）
    └─ 发现问题 → 扣留（Hold）
        ↓
    查验流程（如适用）
    ├─ 文件查验
    ├─ 物理查验
    └─ 查验结果
        ├─ 通过 → 放行（Released）
        └─ 未通过 → 扣留（Hold）
            ↓
        扣留处理（如适用）
        ├─ 补充材料
        ├─ 说明情况
        └─ 等待海关决定
            ↓
        最终放行（Released）
```

### 2. 清关状态类型

1. **Declaration Submitted（报关已提交）**
   - 报关单已提交给海关
   - 等待海关审核

2. **Under Review（审核中）**
   - 海关正在审核报关单
   - 检查单证和货物信息

3. **Inspection（查验中）**
   - 被选中进行查验
   - 可能包括文件查验或物理查验

4. **Hold（扣留）**
   - 因各种原因被扣留
   - 需要采取行动解决问题

5. **Released（已放行）**
   - 海关放行
   - 可以提柜

6. **Partial Release（部分放行）**
   - 部分货物放行
   - 部分货物仍需处理

7. **Rejected（拒绝）**
   - 清关被拒绝
   - 需要重新申报或处理

## 📊 数据模型设计

### 1. CustomsReleaseStatus（海关放行状态）

```typescript
export type CustomsReleaseStatus = 
  | 'Declaration Submitted'  // 报关已提交
  | 'Under Review'           // 审核中
  | 'Inspection'             // 查验中
  | 'Hold'                   // 扣留
  | 'Released'               // 已放行
  | 'Partial Release'        // 部分放行
  | 'Rejected'               // 拒绝

export interface CustomsReleaseStatus {
  id: string
  entryNumber: string              // 报关单号 ENTRY-2024-001
  
  // 关联信息
  shipmentId?: string
  shipmentNumber?: string
  containerId?: string
  containerNumber: string
  containerType?: string
  poId?: string
  poNumber?: string
  
  // 港口信息
  portId: string
  portName: string
  portLocation: string
  portCoordinates?: [number, number]
  
  // 清关状态
  status: CustomsReleaseStatus
  
  // 时间信息
  declarationSubmittedDate?: string  // 报关提交日期
  underReviewDate?: string          // 审核开始日期
  inspectionDate?: string           // 查验日期
  holdDate?: string                 // 扣留日期
  releasedDate?: string             // 放行日期
  rejectedDate?: string             // 拒绝日期
  
  // 清关时长
  clearanceDuration?: number         // 清关时长（天）
  expectedClearanceDate?: string     // 预计放行日期
  actualClearanceDate?: string       // 实际放行日期
  
  // 海关信息
  customsOffice?: string             // 海关办事处
  customsBroker?: string             // 报关行
  customsBrokerContact?: string      // 报关行联系方式
  customsOfficer?: string            // 海关官员
  
  // 报关信息
  declarationType?: string           // 报关类型
  hsCode?: string                    // HS编码
  dutyAmount?: number                // 关税金额
  taxAmount?: number                 // 税费金额
  totalDutyTax?: number              // 总税费
  currency?: string
  
  // 查验信息（如果被查验）
  examRequired?: boolean             // 是否需要查验
  examType?: 'Document' | 'Physical' | 'Combined'
  examResult?: 'Passed' | 'Failed' | 'Pending'
  
  // 扣留信息（如果被扣留）
  holdReason?: string                // 扣留原因
  holdDuration?: number              // 扣留时长（天）
  actionRequired?: string            // 需要采取的行动
  
  // 文件信息
  documentsSubmitted?: string[]     // 已提交的文件
  documentsRequired?: string[]       // 需要的文件
  
  // 备注和异常
  notes?: string[]
  exceptionReason?: string
  delayReason?: string               // 延误原因
  delayDays?: number                 // 延误天数
  
  // 时间戳
  createdAt: string
  updatedAt: string
  releasedAt?: string
}
```

## 🎨 UI/UX 设计

### 视图模式

1. **GIS View（地图视图）**
   - 显示港口位置
   - 显示清关状态标记
   - 标记颜色表示状态
   - 点击标记查看详情

2. **List View（列表视图）**
   - 清关状态列表
   - 筛选和搜索
   - 状态统计
   - 详情卡片

3. **Timeline View（时间线视图）**（可选）
   - 显示清关流程时间线
   - 各阶段时间节点
   - 状态流转可视化

### 核心功能

1. **状态跟踪**
   - 实时状态更新
   - 状态流转历史
   - 预计放行时间

2. **异常预警**
   - 延误预警
   - 查验预警
   - 扣留预警

3. **费用管理**
   - 关税记录
   - 税费记录
   - 费用统计

4. **文件管理**
   - 文件提交跟踪
   - 文件需求提醒

## 🔗 与其他模块的关联

1. **Shipment**：关联Shipment信息
2. **Container**：关联Container信息
3. **Hold or Exam**：查验/扣留关联
4. **Demurrage & Detention**：清关延误可能导致滞港/滞箱费用
5. **Drayage**：清关放行后才能提柜
6. **Exception**：清关异常触发异常记录

## 📈 KPI指标

1. **时效指标**
   - 平均清关时长
   - 平均放行时间
   - 及时放行率

2. **成本指标**
   - 平均关税费用
   - 平均清关费用
   - 总费用

3. **效率指标**
   - 查验率
   - 扣留率
   - 一次通过率

4. **异常指标**
   - 延误率
   - 异常率
   - 平均延误天数


