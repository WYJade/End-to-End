import React, { useState, useMemo } from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'
import { Search, X, TrendingUp, Clock, Calendar, CheckCircle2, AlertCircle, BarChart3, MapPin, Warehouse, Ship } from 'lucide-react'
import { mockAppointments } from '@/data/mockAppointments'
import { AppointmentMapView } from '@/components/AppointmentMapView'
import { AppointmentCalendarView } from '@/components/AppointmentCalendarView'
import { AppointmentListView } from '@/components/AppointmentListView'
import type { Appointment, CalendarViewMode, AppointmentFilters, AppointmentStatus } from '@/types/appointment'
import { formatDate } from '@/lib/utils'

export function AppointmentView() {
  const [viewMode, setViewMode] = useState<ViewMode>('calendar') // 默认日历视图
  const availableViews: ViewMode[] = ['map', 'list', 'calendar', 'report'] // Appointment 支持 map, list, calendar, report
  
  const [calendarViewMode, setCalendarViewMode] = useState<CalendarViewMode>('month')
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date())
  const [filters, setFilters] = useState<AppointmentFilters>({
    type: 'all',
    status: 'all',
    warehouse: 'all',
  })
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null)

  // 获取所有唯一的warehouse列表
  const availableWarehouses = useMemo(() => {
    const warehouses = new Set<string>()
    mockAppointments.forEach(apt => {
      if (apt.type === 'Warehouse' && 'warehouseName' in apt) {
        warehouses.add(apt.warehouseName)
      }
    })
    return Array.from(warehouses).sort()
  }, [])

  // 筛选后的预约列表
  const filteredAppointments = useMemo(() => {
    let result = [...mockAppointments]

    // 类型筛选
    if (filters.type !== 'all') {
      result = result.filter(apt => apt.type.toLowerCase() === filters.type)
    }

    // 状态筛选
    if (filters.status !== 'all') {
      result = result.filter(apt => apt.status === filters.status)
    }

    // Warehouse筛选
    if (filters.warehouse && filters.warehouse !== 'all') {
      result = result.filter(apt => {
        if (apt.type === 'Warehouse' && 'warehouseName' in apt) {
          return apt.warehouseName === filters.warehouse
        }
        return false
      })
    }

    // 日期范围筛选
    if (filters.dateRange) {
      result = result.filter(apt => {
        const aptDate = apt.confirmedDate || apt.requestedDate
        const date = new Date(aptDate)
        return date >= filters.dateRange!.start && date <= filters.dateRange!.end
      })
    }

    // 搜索筛选
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(apt => {
        return (
          apt.appointmentNumber.toLowerCase().includes(query) ||
          (apt.type === 'Warehouse' && 'asnNumber' in apt && apt.asnNumber?.toLowerCase().includes(query)) ||
          (apt.type === 'Warehouse' && 'poNumber' in apt && apt.poNumber?.toLowerCase().includes(query)) ||
          (apt.type === 'Warehouse' && 'warehouseName' in apt && apt.warehouseName.toLowerCase().includes(query)) ||
          (apt.type === 'Terminal' && 'containerNumber' in apt && apt.containerNumber?.toLowerCase().includes(query)) ||
          (apt.type === 'Terminal' && 'shipmentNumber' in apt && apt.shipmentNumber?.toLowerCase().includes(query)) ||
          (apt.type === 'Terminal' && 'portName' in apt && apt.portName.toLowerCase().includes(query))
        )
      })
    }

    return result
  }, [filters, searchQuery])

  // 统计数据
  const stats = useMemo(() => {
    const statusCounts = mockAppointments.reduce((acc, apt) => {
      acc[apt.status] = (acc[apt.status] || 0) + 1
      return acc
    }, {} as Record<AppointmentStatus, number>)

    const typeCounts = mockAppointments.reduce((acc, apt) => {
      acc[apt.type] = (acc[apt.type] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const warehouseCounts = mockAppointments.reduce((acc, apt) => {
      if (apt.type === 'Warehouse' && 'warehouseName' in apt) {
        acc[apt.warehouseName] = (acc[apt.warehouseName] || 0) + 1
      }
      return acc
    }, {} as Record<string, number>)

    const completedCount = mockAppointments.filter(apt => apt.status === 'Completed').length
    const confirmedCount = mockAppointments.filter(apt => apt.status === 'Confirmed' || apt.status === 'Scheduled').length
    const inProgressCount = mockAppointments.filter(apt => apt.status === 'In Progress').length
    const pendingCount = mockAppointments.filter(apt => apt.status === 'Pending').length

    return {
      total: mockAppointments.length,
      statusCounts,
      typeCounts,
      warehouseCounts,
      completedCount,
      confirmedCount,
      inProgressCount,
      pendingCount,
    }
  }, [])

  // 获取状态颜色
  const getStatusColor = (status: AppointmentStatus): string => {
    const colors: Record<AppointmentStatus, string> = {
      'Pending': '#9ca3af',
      'Confirmed': '#3b82f6',
      'Scheduled': '#6366f1',
      'In Progress': '#eab308',
      'Completed': '#22c55e',
      'Cancelled': '#ef4444',
      'Rescheduled': '#f97316',
    }
    return colors[status] || '#6b7280'
  }

  return (
    <div className="h-full flex">
      {/* Left Sidebar - View Switcher */}
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header with Filters */}
        <div className="flex-shrink-0 bg-white border-b border-gray-200 p-4">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-900">Appointment Management</h2>
            <p className="text-sm text-gray-600 mt-1">
              管理仓库和港口预约
            </p>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search appointments, warehouse, PO, ASN, container..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value as any })}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="warehouse">Warehouse</option>
              <option value="terminal">Terminal</option>
            </select>
            {filters.type === 'all' || filters.type === 'warehouse' ? (
              <select
                value={filters.warehouse || 'all'}
                onChange={(e) => setFilters({ ...filters, warehouse: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Warehouses</option>
                {availableWarehouses.map(wh => (
                  <option key={wh} value={wh}>{wh}</option>
                ))}
              </select>
            ) : null}
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value as any })}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Map View */}
        {viewMode === 'map' && (
          <div className="flex-1 min-h-0 overflow-hidden">
            <AppointmentMapView
              appointments={filteredAppointments}
              selectedAppointment={selectedAppointment}
              onAppointmentSelect={setSelectedAppointment}
            />
          </div>
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <div className="flex-1 min-h-0 overflow-hidden">
            <AppointmentListView
              appointments={filteredAppointments}
              selectedAppointment={selectedAppointment}
              onAppointmentSelect={setSelectedAppointment}
            />
          </div>
        )}

        {/* Calendar View */}
        {viewMode === 'calendar' && (
          <div className="flex-1 min-h-0 overflow-hidden">
            <AppointmentCalendarView
              appointments={filteredAppointments}
              viewMode={calendarViewMode}
              selectedDate={selectedDate}
              onViewModeChange={setCalendarViewMode}
              onDateSelect={setSelectedDate}
              onAppointmentSelect={setSelectedAppointment}
            />
          </div>
        )}

        {/* Report View */}
        {viewMode === 'report' && (() => {
          const avgDuration = mockAppointments.reduce((sum, apt) => {
            return sum + (apt.actualDuration || apt.estimatedDuration || 0)
          }, 0) / mockAppointments.length

          const onTimeRate = stats.total > 0 
            ? (stats.completedCount / stats.total) * 100 
            : 0

          // 按仓库分组
          const byWarehouse = mockAppointments.reduce((acc, apt) => {
            if (apt.type === 'Warehouse' && 'warehouseName' in apt) {
              const warehouse = apt.warehouseName
              if (!acc[warehouse]) {
                acc[warehouse] = { count: 0, completed: 0, totalDuration: 0 }
              }
              acc[warehouse].count++
              if (apt.status === 'Completed') acc[warehouse].completed++
              acc[warehouse].totalDuration += apt.actualDuration || apt.estimatedDuration || 0
            }
            return acc
          }, {} as Record<string, { count: number; completed: number; totalDuration: number }>)

          const topWarehouses = Object.entries(byWarehouse)
            .sort((a, b) => b[1].count - a[1].count)
            .slice(0, 5)

          const getPercentage = (value: number, max: number) => {
            return max > 0 ? (value / max) * 100 : 0
          }

          const maxWarehouseCount = Math.max(...Object.values(byWarehouse).map(w => w.count), 1)

          return (
            <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Appointment Report</h2>
                <p className="text-sm text-gray-600 mt-1">
                  Comprehensive appointment analysis and insights
                </p>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total Appointments</p>
                        <p className="text-3xl font-bold text-blue-600 mt-2">
                          {stats.total}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {stats.completedCount} completed
                        </p>
                      </div>
                      <Calendar className="w-10 h-10 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Confirmed</p>
                        <p className="text-3xl font-bold text-green-600 mt-2">
                          {stats.confirmedCount}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {getPercentage(stats.confirmedCount, stats.total).toFixed(1)}% of total
                        </p>
                      </div>
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">In Progress</p>
                        <p className="text-3xl font-bold text-yellow-600 mt-2">
                          {stats.inProgressCount}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Currently active
                        </p>
                      </div>
                      <Clock className="w-10 h-10 text-yellow-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Avg Duration</p>
                        <p className="text-3xl font-bold text-purple-600 mt-2">
                          {Math.round(avgDuration)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          minutes
                        </p>
                      </div>
                      <TrendingUp className="w-10 h-10 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Status Distribution */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                    Status Distribution
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(stats.statusCounts).map(([status, count]) => {
                      const percentage = getPercentage(count, stats.total)
                      const color = getStatusColor(status as AppointmentStatus)

                      return (
                        <div key={status} className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium text-gray-900">{status}</span>
                            <span className="text-gray-600">
                              {count} ({percentage.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                            <div 
                              className="h-2.5 rounded-full transition-all duration-300"
                              style={{ width: `${percentage}%`, backgroundColor: color }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Type Distribution */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    Type Distribution
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(stats.typeCounts).map(([type, count]) => {
                      const percentage = getPercentage(count, stats.total)
                      const Icon = type === 'Warehouse' ? Warehouse : Ship

                      return (
                        <div key={type} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Icon className="w-5 h-5 text-blue-600" />
                              <span className="text-sm font-semibold text-gray-900">{type}</span>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-blue-600">{count}</p>
                              <p className="text-xs text-gray-500">{percentage.toFixed(1)}%</p>
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Top Warehouses */}
              {topWarehouses.length > 0 && (
                <Card className="mb-6">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Warehouse className="w-5 h-5 text-green-600" />
                      Top 5 Warehouses by Appointment Count
                    </h3>
                    <div className="space-y-4">
                      {topWarehouses.map(([warehouse, data], index) => {
                        const percentage = getPercentage(data.count, maxWarehouseCount)
                        const avgDuration = data.count > 0 ? Math.round(data.totalDuration / data.count) : 0

                        return (
                          <div key={warehouse} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-gray-900">
                                  #{index + 1} {warehouse}
                                </span>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-bold text-green-600">
                                  {data.count} appointments
                                </p>
                                <p className="text-xs text-gray-500">
                                  {data.completed} completed
                                </p>
                              </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                              <div 
                                className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                            <div className="text-xs text-gray-600">
                              Avg Duration: {avgDuration} minutes | Completion Rate: {data.count > 0 ? ((data.completed / data.count) * 100).toFixed(1) : 0}%
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Key Insights */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-orange-600" />
                    Key Insights
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Average Duration: {Math.round(avgDuration)} minutes
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Typical appointment duration across all appointments
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {stats.confirmedCount} Confirmed Appointments
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Scheduled and ready for execution
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-yellow-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {stats.inProgressCount} Appointments In Progress
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Currently being executed
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Completion Rate: {onTimeRate.toFixed(1)}%
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          {stats.completedCount} of {stats.total} appointments completed
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-orange-500 mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {stats.pendingCount} Pending Appointments
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Awaiting confirmation or scheduling
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )
        })()}
      </div>
    </div>
  )
}

