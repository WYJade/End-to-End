# Hold or Exam Module Design (海关查验/扣留模块设计)

## 📋 业务概述

Hold or Exam（海关查验/扣留）模块用于跟踪和管理海关对货物的查验和扣留情况。这是清关流程中的关键环节，直接影响货物的放行时间和成本。

## 🎯 业务目标

1. **查验跟踪**：跟踪海关查验的完整流程
2. **扣留管理**：管理货物被扣留的原因和处理流程
3. **时效监控**：监控查验时长，避免延误
4. **成本控制**：跟踪查验产生的额外费用
5. **异常预警**：提前预警可能被查验或扣留的货物

## 🔄 业务流程

### 1. 查验流程

```
货物到达港口
    ↓
海关申报提交
    ↓
海关审核
    ↓
是否被选中查验？
    ├─ 否 → 直接放行
    └─ 是 → 进入查验流程
        ↓
    查验类型确定
    ├─ 文件查验（Document Exam）
    ├─ 物理查验（Physical Exam）
    └─ 混合查验（Combined Exam）
        ↓
    查验执行
    ├─ 文件查验：检查单证
    ├─ 物理查验：开箱检查
    └─ 混合查验：文件+物理
        ↓
    查验结果
    ├─ 通过 → 放行
    ├─ 发现问题 → 扣留（Hold）
    └─ 需要补充材料 → 等待补充
        ↓
    扣留处理（如适用）
    ├─ 确定扣留原因
    ├─ 制定处理方案
    ├─ 提交补充材料/说明
    └─ 等待海关决定
        ↓
    最终结果
    ├─ 放行（Released）
    ├─ 部分放行（Partial Release）
    └─ 拒绝（Rejected）
```

### 2. 扣留类型

1. **文件扣留（Document Hold）**
   - 单证不完整
   - 单证错误
   - 需要补充证明文件

2. **货物扣留（Cargo Hold）**
   - 货物与申报不符
   - 货物质量问题
   - 需要进一步检测

3. **合规扣留（Compliance Hold）**
   - 违反进口规定
   - 需要特殊许可
   - 涉及敏感商品

4. **安全扣留（Security Hold）**
   - 安全审查
   - 反恐检查
   - 其他安全原因

## 📊 数据模型设计

### 1. HoldOrExam（查验/扣留记录）

```typescript
export type HoldExamType = 'Document Exam' | 'Physical Exam' | 'Combined Exam'
export type HoldExamStatus = 
  | 'Pending'           // 待查验
  | 'In Exam'           // 查验中
  | 'On Hold'           // 扣留中
  | 'Released'          // 已放行
  | 'Partial Release'   // 部分放行
  | 'Rejected'          // 拒绝
  | 'Resolved'          // 已解决

export type HoldReason = 
  | 'Document Missing'      // 文件缺失
  | 'Document Error'         // 文件错误
  | 'Cargo Mismatch'         // 货物不符
  | 'Quality Issue'          // 质量问题
  | 'Compliance Issue'       // 合规问题
  | 'Security Check'         // 安全检查
  | 'Random Inspection'     // 随机查验
  | 'Other'                  // 其他

export interface HoldOrExam {
  id: string
  caseNumber: string              // HOLD-2024-001
  
  // 关联信息
  shipmentId?: string
  shipmentNumber?: string
  containerId?: string
  containerNumber: string
  containerType?: string
  poId?: string
  poNumber?: string
  entryNumber?: string            // 报关单号
  
  // 港口信息
  portId: string
  portName: string
  portLocation: string
  portCoordinates?: [number, number]
  
  // 查验信息
  examType: HoldExamType
  examDate?: string               // 查验日期
  examStartTime?: string           // 查验开始时间
  examEndTime?: string             // 查验结束时间
  examDuration?: number            // 查验时长（小时）
  
  // 扣留信息
  isOnHold: boolean                // 是否被扣留
  holdReason?: HoldReason          // 扣留原因
  holdDate?: string                // 扣留日期
  holdStartTime?: string           // 扣留开始时间
  holdEndTime?: string             // 扣留结束时间
  holdDuration?: number            // 扣留时长（天）
  
  // 状态
  status: HoldExamStatus
  
  // 海关信息
  customsOffice?: string           // 海关办事处
  customsOfficer?: string          // 海关官员
  customsBroker?: string           // 报关行
  customsBrokerContact?: string    // 报关行联系方式
  
  // 费用信息
  examFee?: number                 // 查验费
  storageFee?: number               // 仓储费
  demurrageFee?: number             // 滞港费
  otherFees?: number                // 其他费用
  totalCost?: number                // 总费用
  currency?: string
  
  // 处理信息
  actionRequired?: string           // 需要采取的行动
  documentsSubmitted?: string[]     // 已提交的文件
  documentsRequired?: string[]      // 需要的文件
  resolution?: string               // 解决方案
  resolutionDate?: string           // 解决日期
  
  // 备注和异常
  notes?: string[]
  exceptionReason?: string
  
  // 时间戳
  createdAt: string
  updatedAt: string
  resolvedAt?: string
}
```

## 🎨 UI/UX 设计

### 视图模式

1. **GIS View（地图视图）**
   - 显示港口位置
   - 显示查验/扣留标记
   - 标记颜色表示状态
   - 点击标记查看详情

2. **List View（列表视图）**
   - 查验/扣留列表
   - 筛选和搜索
   - 状态统计
   - 详情卡片

### 核心功能

1. **查验跟踪**
   - 查验状态更新
   - 查验进度跟踪
   - 查验结果记录

2. **扣留管理**
   - 扣留原因记录
   - 处理方案制定
   - 文件提交跟踪

3. **费用管理**
   - 费用记录
   - 费用统计
   - 成本分析

4. **预警功能**
   - 查验预警
   - 扣留预警
   - 费用预警

## 🔗 与其他模块的关联

1. **Shipment**：关联Shipment信息
2. **Container**：关联Container信息
3. **Demurrage & Detention**：查验可能导致滞港/滞箱费用
4. **Exception**：查验/扣留触发异常记录
5. **Customs Release Status**：查验完成后更新放行状态

## 📈 KPI指标

1. **时效指标**
   - 平均查验时长
   - 平均扣留时长
   - 查验通过率

2. **成本指标**
   - 平均查验费用
   - 平均扣留费用
   - 总费用

3. **效率指标**
   - 查验率
   - 扣留率
   - 及时放行率


