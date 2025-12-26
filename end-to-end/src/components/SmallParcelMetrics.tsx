import { Package, Clock, AlertTriangle, DollarSign, TrendingUp } from 'lucide-react'

interface SmallParcelMetricsProps {
  metrics: {
    totalOrders: number
    onTimeRate: number
    exceptionRate: number
    avgShippingCost: number
    totalVolume: number
  }
}

export function SmallParcelMetrics({ metrics }: SmallParcelMetricsProps) {
  const metricCards = [
    {
      title: '总订单量',
      value: metrics.totalOrders.toLocaleString(),
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: Package,
      bgColor: 'bg-primary'
    },
    {
      title: '准时交付率',
      value: `${metrics.onTimeRate}%`,
      change: '-2.1%',
      changeType: 'negative' as const,
      icon: Clock,
      bgColor: 'bg-success'
    },
    {
      title: '异常率',
      value: `${metrics.exceptionRate}%`,
      change: '+0.8%',
      changeType: 'negative' as const,
      icon: AlertTriangle,
      bgColor: 'bg-danger'
    },
    {
      title: '平均运费',
      value: `${metrics.avgShippingCost}`,
      change: '-3.2%',
      changeType: 'positive' as const,
      icon: DollarSign,
      bgColor: 'bg-warning'
    },
    {
      title: '日均包裹量',
      value: Math.round(metrics.totalVolume / 7).toLocaleString(),
      change: '+8.7%',
      changeType: 'positive' as const,
      icon: TrendingUp,
      bgColor: 'bg-accent'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-8">
      {metricCards.map((metric, index) => {
        const Icon = metric.icon
        
        return (
          <div key={index} className="card-elevated p-6">
            {/* Icon and Change Indicator */}
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg ${metric.bgColor} flex items-center justify-center`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className={`text-sm font-medium px-2 py-1 rounded-full ${
                metric.changeType === 'positive' 
                  ? 'bg-success-light text-success' 
                  : 'bg-danger-light text-danger'
              }`}>
                {metric.change}
              </div>
            </div>
            
            {/* Value and Title */}
            <div>
              <div className="text-2xl font-bold text-primary mb-1">{metric.value}</div>
              <div className="text-sm text-secondary font-medium">{metric.title}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}