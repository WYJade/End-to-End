/**
 * Hold or Exam Types - 海关查验/扣留模块类型定义
 */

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
  | 'Random Inspection'       // 随机查验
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


