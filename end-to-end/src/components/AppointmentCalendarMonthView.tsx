import React, { useMemo } from 'react'
import type { Appointment } from '@/types/appointment'

interface AppointmentCalendarMonthViewProps {
  appointments: Appointment[]
  currentDate: Date
  selectedDate: Date | null
  onDateSelect: (date: Date) => void
  onAppointmentSelect: (appointment: Appointment | null) => void
}

export function AppointmentCalendarMonthView({
  appointments,
  currentDate,
  selectedDate,
  onDateSelect,
  onAppointmentSelect,
}: AppointmentCalendarMonthViewProps) {
  // 获取月份的第一天
  const firstDayOfMonth = useMemo(() => {
    return new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
  }, [currentDate])

  // 获取日历网格的日期数组
  const calendarDays = useMemo(() => {
    const days: Date[] = []
    const startDate = new Date(firstDayOfMonth)
    startDate.setDate(startDate.getDate() - startDate.getDay()) // 从周日开始

    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + i)
      days.push(date)
    }
    return days
  }, [firstDayOfMonth])

  // 获取某日期的预约
  const getAppointmentsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0]
    return appointments.filter(apt => {
      const aptDate = apt.confirmedDate || apt.requestedDate
      return aptDate === dateStr
    })
  }

  // 判断是否是今天
  const isToday = (date: Date) => {
    const today = new Date()
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  // 判断是否是当前月份
  const isCurrentMonth = (date: Date) => {
    return (
      date.getMonth() === currentDate.getMonth() &&
      date.getFullYear() === currentDate.getFullYear()
    )
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="w-full">
      {/* Week Day Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map(day => (
          <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((date, index) => {
          const dayAppointments = getAppointmentsForDate(date)
          const isSelected = selectedDate && 
            date.getDate() === selectedDate.getDate() &&
            date.getMonth() === selectedDate.getMonth() &&
            date.getFullYear() === selectedDate.getFullYear()

          return (
            <div
              key={index}
              onClick={() => onDateSelect(date)}
              className={`min-h-[120px] p-3 border border-gray-200 rounded-lg cursor-pointer transition-all hover:bg-gray-50 ${
                !isCurrentMonth(date) ? 'opacity-40' : ''
              } ${
                isToday(date) ? 'bg-blue-50 border-blue-300' : ''
              } ${
                isSelected ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-sm font-medium ${
                  isToday(date) ? 'text-blue-600' : 'text-gray-900'
                }`}>
                  {date.getDate()}
                </span>
                {dayAppointments.length > 0 && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">
                    {dayAppointments.length}
                  </span>
                )}
              </div>
              
              {/* Appointment Badges */}
              <div className="space-y-1">
                {dayAppointments.slice(0, 2).map(apt => {
                  const warehouseName = apt.type === 'Warehouse' && 'warehouseName' in apt 
                    ? apt.warehouseName.split(' ')[0] // 只显示第一个单词，如 "Los" 而不是 "Los Angeles Distribution Center"
                    : null
                  const portName = apt.type === 'Terminal' && 'portName' in apt
                    ? apt.portName.split(' ')[0]
                    : null
                  
                  return (
                    <div
                      key={apt.id}
                      onClick={(e) => {
                        e.stopPropagation()
                        onAppointmentSelect(apt)
                      }}
                      className={`text-xs px-1.5 py-0.5 rounded truncate ${
                        apt.type === 'Warehouse'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-purple-100 text-purple-700'
                      }`}
                      title={`${apt.appointmentNumber}${warehouseName ? ` - ${warehouseName}` : ''}${portName ? ` - ${portName}` : ''}`}
                    >
                      {apt.type === 'Warehouse' ? '📅' : '🚢'} {apt.appointmentNumber.split('-').pop()}
                      {warehouseName && <span className="ml-1 text-[10px] opacity-75">({warehouseName})</span>}
                      {portName && <span className="ml-1 text-[10px] opacity-75">({portName})</span>}
                    </div>
                  )
                })}
                {dayAppointments.length > 2 && (
                  <div className="text-xs text-gray-500">
                    +{dayAppointments.length - 2} more
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

