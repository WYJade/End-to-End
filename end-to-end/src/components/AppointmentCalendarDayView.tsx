import React, { useMemo } from 'react'
import { Clock, MapPin, Calendar as CalendarIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from './StatusBadge'
import type { Appointment } from '@/types/appointment'

interface AppointmentCalendarDayViewProps {
  appointments: Appointment[]
  currentDate: Date
  selectedDate: Date | null
  onDateSelect: (date: Date) => void
  onAppointmentSelect: (appointment: Appointment | null) => void
}

// 移除未使用的 selectedDate 参数警告

export function AppointmentCalendarDayView({
  appointments,
  currentDate,
  selectedDate,
  onAppointmentSelect,
}: AppointmentCalendarDayViewProps) {
  // 获取当天的预约
  const dayAppointments = useMemo(() => {
    const dateStr = currentDate.toISOString().split('T')[0]
    return appointments.filter(apt => {
      const aptDate = apt.confirmedDate || apt.requestedDate
      return aptDate === dateStr
    }).sort((a, b) => {
      const aTime = (a.confirmedTimeSlot || a.requestedTimeSlot).split('-')[0]
      const bTime = (b.confirmedTimeSlot || b.requestedTimeSlot).split('-')[0]
      return aTime.localeCompare(bTime)
    })
  }, [appointments, currentDate])

  // 将时间转换为分钟数（用于排序和定位）
  const timeToMinutes = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number)
    return hours * 60 + minutes
  }

  // 获取时间块的样式
  const getTimeBlockStyle = (timeSlot: string) => {
    const [startTime, endTime] = timeSlot.split('-')
    const startMinutes = timeToMinutes(startTime)
    const endMinutes = timeToMinutes(endTime)
    const top = (startMinutes / 60) * 100 // 百分比位置
    const height = ((endMinutes - startMinutes) / 60) * 100 // 百分比高度
    
    return {
      top: `${top}%`,
      height: `${height}%`,
    }
  }

  // 生成时间轴（每小时）
  const timeSlots = useMemo(() => {
    const slots: string[] = []
    for (let i = 0; i < 24; i++) {
      slots.push(`${i.toString().padStart(2, '0')}:00`)
    }
    return slots
  }, [])

  const isToday = (date: Date) => {
    const today = new Date()
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  return (
    <div className="w-full">
      {/* Day Header */}
      <div className="mb-4 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-semibold ${
            isToday(currentDate) ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
          }`}>
            {currentDate.getDate()}
          </div>
          <div>
            <div className="font-semibold text-lg text-gray-900">
              {currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </div>
            <div className="text-sm text-gray-600">
              {dayAppointments.length} appointment{dayAppointments.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Time Axis */}
        <div className="absolute left-0 top-0 bottom-0 w-16 border-r border-gray-200">
          {timeSlots.map((time, index) => (
            <div
              key={index}
              className="absolute left-0 right-0 border-t border-gray-100"
              style={{ top: `${(index / 24) * 100}%` }}
            >
              <span className="absolute left-2 -top-2 text-xs text-gray-500 bg-white px-1">
                {time}
              </span>
            </div>
          ))}
        </div>

        {/* Appointments */}
        <div className="ml-16 relative" style={{ minHeight: '1200px' }}>
          {dayAppointments.map(apt => {
            const timeSlot = apt.confirmedTimeSlot || apt.requestedTimeSlot
            const style = getTimeBlockStyle(timeSlot)
            
            return (
              <div
                key={apt.id}
                className="absolute left-0 right-0 cursor-pointer"
                style={style}
                onClick={() => onAppointmentSelect(apt)}
              >
                <Card className="h-full hover:shadow-lg transition-all">
                  <CardContent className="p-3 h-full flex flex-col">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                          apt.type === 'Warehouse'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-purple-100 text-purple-700'
                        }`}>
                          {apt.type}
                        </span>
                        <StatusBadge status={apt.status} />
                      </div>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm">{apt.appointmentNumber}</h4>
                    <div className="space-y-1 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{timeSlot}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">
                          {apt.type === 'Warehouse'
                            ? apt.warehouseName
                            : apt.portName}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      </div>

      {/* No Appointments Message */}
      {dayAppointments.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <CalendarIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p>No appointments scheduled for this day</p>
        </div>
      )}
    </div>
  )
}

