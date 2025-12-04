/**
 * Customs Release Status Types - 海关放行状态模块类型定义
 */

export type CustomsReleaseStatusType = 
  | 'Declaration Submitted'  // 报关已提交
  | 'Under Review'           // 审核中
  | 'Inspection'             // 查验中
  | 'Hold'                   // 扣留
  | 'Released'               // 已放行
  | 'Partial Release'        // 部分放行
  | 'Rejected'               // 拒绝

export type ExamType = 'Document' | 'Physical' | 'Combined'
export type ExamResult = 'Passed' | 'Failed' | 'Pending'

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
  status: CustomsReleaseStatusType
  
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
  examType?: ExamType
  examResult?: ExamResult
  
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


