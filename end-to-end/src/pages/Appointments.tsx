import React, { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { mockAppointments } from '@/data/mockAppointments'
import type { Appointment, CalendarViewMode, AppointmentFilters } from '@/types/appointment'
import { AppointmentMapView } from '@/components/AppointmentMapView'
import { AppointmentCalendarView } from '@/components/AppointmentCalendarView'
import { AppointmentListView } from '@/components/AppointmentListView'

interface AppointmentsProps {
  embedded?: boolean // 是否嵌入模式（在 Dashboard 中显示）
  onClose?: () => void // 关闭回调（仅在嵌入模式时使用）
}

type AppointmentViewMode = 'map' | 'calendar' | 'list' | 'report'

export function Appointments({ embedded = false, onClose }: AppointmentsProps = { embedded: false }) {
  const [viewMode, setViewMode] = useState<AppointmentViewMode>('map') // 默认 map 模式
  const [calendarViewMode, setCalendarViewMode] = useState<CalendarViewMode>('month')
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date())
  const [filters, setFilters] = useState<AppointmentFilters>({
    type: 'all',
    status: 'all',
    warehouse: 'all',
  })
  const [searchQuery, setSearchQuery] = useState('')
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
    if (searchQuery) {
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

  return (
    <div className={`${embedded ? 'h-full w-full' : 'h-full'}`}>
      <Card className={embedded ? 'h-full w-full border-0 shadow-none flex flex-col' : 'h-full flex flex-col'}>
          <CardContent className={`${embedded ? 'p-4 h-full flex flex-col' : 'p-4'} flex-1 flex flex-col min-h-0 overflow-hidden`}>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              {embedded ? (
                <>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">Appointment Management</h1>
                    <p className="text-sm text-gray-600 mt-1">
                      Manage warehouse and terminal appointments
                    </p>
                  </div>
                  {onClose && (
                    <button
                      onClick={onClose}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      Close
                    </button>
                  )}
                </>
              ) : (
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Appointment Management</h1>
                  <p className="text-sm text-gray-600 mt-1">
                    Manage warehouse and terminal appointments
                  </p>
                </div>
              )}
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search appointments, warehouse, PO, ASN, container..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value as any })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Types</option>
                  <option value="warehouse">Warehouse</option>
                  <option value="terminal">Terminal</option>
                </select>
                {filters.type === 'all' || filters.type === 'warehouse' ? (
                  <select
                    value={filters.warehouse || 'all'}
                    onChange={(e) => setFilters({ ...filters, warehouse: e.target.value })}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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

            {/* View Content */}
            <div className="flex-1 min-h-0 overflow-hidden">
              {viewMode === 'map' && (
                <div className="h-full">
                  <AppointmentMapView
                    appointments={filteredAppointments}
                    selectedAppointment={selectedAppointment}
                    onAppointmentSelect={setSelectedAppointment}
                  />
                </div>
              )}
              {viewMode === 'calendar' && (
                <div className="h-full overflow-auto">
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
              {viewMode === 'list' && (
                <div className="h-full overflow-auto">
                  <AppointmentListView
                    appointments={filteredAppointments}
                    selectedAppointment={selectedAppointment}
                    onAppointmentSelect={setSelectedAppointment}
                  />
                </div>
              )}
              {viewMode === 'report' && (
                <div className="h-full flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <p className="text-lg mb-2">Report View</p>
                    <p className="text-sm">Coming soon...</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
    </div>
  )
}

