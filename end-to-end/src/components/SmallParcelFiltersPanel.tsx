import { X, Calendar, Truck, MapPin, Package } from 'lucide-react'
import { SmallParcelFilters } from '../types/smallParcel'

interface SmallParcelFiltersPanelProps {
  filters: SmallParcelFilters
  onFiltersChange: (filters: SmallParcelFilters) => void
  onClose: () => void
}

export function SmallParcelFiltersPanel({ 
  filters, 
  onFiltersChange, 
  onClose 
}: SmallParcelFiltersPanelProps) {
  const carriers = ['UPS', 'FedEx', 'USPS', 'DHL']
  const statuses = ['picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'exception', 'pending']
  const warehouses = ['WH-CA-LA', 'WH-TX-DAL', 'WH-NY-NYC', 'WH-IL-CHI', 'WH-GA-ATL']
  const regions = ['California', 'Texas', 'New York', 'Illinois', 'Georgia']
  const serviceTypes = ['ground', 'express', 'overnight', 'priority']

  const statusLabels: Record<string, string> = {
    'picked_up': '已揽收',
    'in_transit': '运输中',
    'out_for_delivery': '派送中',
    'delivered': '已送达',
    'exception': '异常',
    'pending': '待处理'
  }

  const serviceTypeLabels: Record<string, string> = {
    'ground': '陆运',
    'express': '快递',
    'overnight': '隔夜达',
    'priority': '优先'
  }

  const handleMultiSelectChange = (
    field: keyof Pick<SmallParcelFilters, 'carriers' | 'statuses' | 'warehouses' | 'regions' | 'serviceTypes'>,
    value: string,
    checked: boolean
  ) => {
    const currentValues = filters[field]
    const newValues = checked
      ? [...currentValues, value]
      : currentValues.filter(v => v !== value)
    
    onFiltersChange({
      ...filters,
      [field]: newValues
    })
  }

  const handleDateRangeChange = (field: 'start' | 'end', value: string) => {
    onFiltersChange({
      ...filters,
      dateRange: {
        ...filters.dateRange,
        [field]: value
      }
    })
  }

  const clearAllFilters = () => {
    onFiltersChange({
      dateRange: {
        start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        end: new Date().toISOString().split('T')[0]
      },
      carriers: [],
      statuses: [],
      warehouses: [],
      regions: [],
      serviceTypes: []
    })
  }

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-primary">筛选条件</h3>
        <button
          onClick={onClose}
          className="p-2 rounded-lg text-secondary hover:text-primary hover:bg-muted transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Filters Content */}
      <div className="flex-1 overflow-y-auto p-6 space-lg">
        {/* Date Range */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center">
              <Calendar className="w-4 h-4 text-primary" />
            </div>
            <label className="text-sm font-semibold text-primary">时间范围</label>
          </div>
          <div className="space-sm">
            <div>
              <label className="text-xs text-secondary font-medium">开始日期</label>
              <input
                type="date"
                value={filters.dateRange.start}
                onChange={(e) => handleDateRangeChange('start', e.target.value)}
                className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm bg-card text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-secondary font-medium">结束日期</label>
              <input
                type="date"
                value={filters.dateRange.end}
                onChange={(e) => handleDateRangeChange('end', e.target.value)}
                className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm bg-card text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Carriers */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-accent-light flex items-center justify-center">
              <Truck className="w-4 h-4 text-accent" />
            </div>
            <label className="text-sm font-semibold text-primary">承运商</label>
          </div>
          <div className="space-sm">
            {carriers.map(carrier => (
              <label key={carrier} className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.carriers.includes(carrier)}
                  onChange={(e) => handleMultiSelectChange('carriers', carrier, e.target.checked)}
                  className="rounded border-border text-primary focus:ring-primary/20 focus:ring-2"
                />
                <span className="ml-3 text-sm text-secondary group-hover:text-primary transition-colors">{carrier}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Status */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-success-light flex items-center justify-center">
              <Package className="w-4 h-4 text-success" />
            </div>
            <label className="text-sm font-semibold text-primary">状态</label>
          </div>
          <div className="space-sm">
            {statuses.map(status => (
              <label key={status} className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.statuses.includes(status)}
                  onChange={(e) => handleMultiSelectChange('statuses', status, e.target.checked)}
                  className="rounded border-border text-primary focus:ring-primary/20 focus:ring-2"
                />
                <span className="ml-3 text-sm text-secondary group-hover:text-primary transition-colors">
                  {statusLabels[status] || status}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Warehouses */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-info-light flex items-center justify-center">
              <MapPin className="w-4 h-4 text-info" />
            </div>
            <label className="text-sm font-semibold text-primary">发货仓库</label>
          </div>
          <div className="space-sm">
            {warehouses.map(warehouse => (
              <label key={warehouse} className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.warehouses.includes(warehouse)}
                  onChange={(e) => handleMultiSelectChange('warehouses', warehouse, e.target.checked)}
                  className="rounded border-border text-primary focus:ring-primary/20 focus:ring-2"
                />
                <span className="ml-3 text-sm text-secondary group-hover:text-primary transition-colors">{warehouse}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Service Types */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-warning-light flex items-center justify-center">
              <Package className="w-4 h-4 text-warning" />
            </div>
            <label className="text-sm font-semibold text-primary">服务类型</label>
          </div>
          <div className="space-sm">
            {serviceTypes.map(serviceType => (
              <label key={serviceType} className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.serviceTypes.includes(serviceType)}
                  onChange={(e) => handleMultiSelectChange('serviceTypes', serviceType, e.target.checked)}
                  className="rounded border-border text-primary focus:ring-primary/20 focus:ring-2"
                />
                <span className="ml-3 text-sm text-secondary group-hover:text-primary transition-colors">
                  {serviceTypeLabels[serviceType] || serviceType}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-border">
        <button
          onClick={clearAllFilters}
          className="w-full px-4 py-3 text-sm font-medium text-secondary bg-muted rounded-lg hover:bg-secondary hover:text-primary transition-colors"
        >
          清除所有筛选
        </button>
      </div>
    </div>
  )
}