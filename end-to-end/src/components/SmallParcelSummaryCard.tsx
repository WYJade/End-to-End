import { Package, TrendingUp, Clock, AlertTriangle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { mockSmallParcelDashboardData } from '../data/mockSmallParcel'

interface SmallParcelSummaryCardProps {
  onClick?: () => void
}

export function SmallParcelSummaryCard({ onClick }: SmallParcelSummaryCardProps) {
  const data = mockSmallParcelDashboardData
  const orders = data.fulfillmentData.orders
  
  // 计算关键指标
  const totalOrders = orders.length
  const deliveredOrders = orders.filter(o => o.status === 'delivered').length
  const exceptionOrders = orders.filter(o => o.status === 'exception').length
  const onTimeRate = Math.round((deliveredOrders / totalOrders) * 100)
  const exceptionRate = Math.round((exceptionOrders / totalOrders) * 100)
  
  return (
    <Card 
      className="card-interactive"
      onClick={onClick}
    >
      <CardContent className="p-6">
        {/* Header with Icon and Title */}
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center mr-3">
            <Package className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-primary">Small Parcel</h3>
            <p className="text-sm text-secondary">包裹配送管理</p>
          </div>
        </div>
        
        {/* Main Metric */}
        <div className="flex items-end justify-between mb-4">
          <div>
            <div className="text-3xl font-bold text-primary mb-1">{totalOrders}</div>
            <div className="text-sm text-secondary">总订单量</div>
          </div>
          <div className="flex items-center text-sm text-success">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span className="font-medium">+12.5%</span>
          </div>
        </div>
        
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          <div className="text-center">
            <div className="flex items-center justify-center text-xs text-secondary mb-2">
              <Clock className="w-3 h-3 mr-1" />
              <span>准时率</span>
            </div>
            <div className={`text-lg font-bold ${
              onTimeRate >= 90 ? 'text-success' : 
              onTimeRate >= 80 ? 'text-warning' : 'text-danger'
            }`}>
              {onTimeRate}%
            </div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center text-xs text-secondary mb-2">
              <AlertTriangle className="w-3 h-3 mr-1" />
              <span>异常率</span>
            </div>
            <div className={`text-lg font-bold ${
              exceptionRate <= 5 ? 'text-success' : 
              exceptionRate <= 10 ? 'text-warning' : 'text-danger'
            }`}>
              {exceptionRate}%
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}