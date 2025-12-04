/**
 * Demurrage & Detention Types
 */

export type ChargeType = 'Demurrage' | 'Detention'
export type ChargeStatus = 'Pending' | 'Active' | 'Paid' | 'Waived' | 'Disputed'
export type ContainerType = '20GP' | '40GP' | '40HQ' | '45HQ' | '20RF' | '40RF'

export interface DemurrageDetentionCharge {
  id: string
  chargeNumber: string // DD-2024-001
  chargeType: ChargeType
  
  // 关联信息
  containerNumber: string
  containerType: ContainerType
  shipmentId?: string
  shipmentNumber?: string
  poId?: string
  poNumber?: string
  
  // 港口/码头信息
  portId: string
  portName: string
  terminalId?: string
  terminalName?: string
  portLocation: string
  portCoordinates?: [number, number]
  
  // 时间信息
  freeTimeEndDate: string // 免费期结束日期
  startDate: string // 计费开始日期
  endDate?: string // 计费结束日期（如果已还箱）
  daysCharged: number // 计费天数
  freeDays: number // 免费天数
  
  // 费用信息
  dailyRate: number // 每日费率
  totalAmount: number // 总费用
  currency: string // 币种
  status: ChargeStatus
  
  // 付款信息
  invoiceNumber?: string
  invoiceDate?: string
  dueDate?: string
  paidDate?: string
  paidAmount?: number
  
  // 责任方
  responsibleParty?: 'Carrier' | 'Shipper' | 'Consignee' | 'Customs' | 'Other'
  responsiblePartyName?: string
  
  // 备注和异常
  notes?: string[]
  disputeReason?: string
  waiverReason?: string
  
  // 时间戳
  createdAt: string
  updatedAt: string
  resolvedAt?: string
}


