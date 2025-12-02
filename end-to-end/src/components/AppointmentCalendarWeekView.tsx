import React, { useMemo } from 'react'
import { Clock, MapPin } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from './StatusBadge'
import type { Appointment } from '@/types/appointment'
import { formatDate } from '@/lib/utils'

interface AppointmentCalendarWeekViewProps {
  appointments: Appointment[]
  currentDate: Date
  selectedDate: Date | null
  onDateSelect: (date: Date) => void
  onAppointmentSelect: (appointment: Appointment | null) => void
}

export function AppointmentCalendarWeekView({
  appointments,
  currentDate,
  selectedDate,
  onDateSelect,
  onAppointmentSelect,
}: AppointmentCalendarWeekViewProps) {
  // 获取当前周的日期数组
  const weekDays = useMemo(() => {
    const days: Date[] = []
    const startOfWeek = new Date(currentDate)
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay())
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek)
      date.setDate(startOfWeek.getDate() + i)
      days.push(date)
    }
    return days
  }, [currentDate])

  // 获取某日期的预约
  const getAppointmentsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0]
    return appointments.filter(apt => {
      const aptDate = apt.confirmedDate || apt.requestedDate
      return aptDate === dateStr
    })
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  const weekDayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

  return (
    <div className="space-y-4">
      {weekDays.map((date, index) => {
        const dayAppointments = getAppointmentsForDate(date)

        return (
          <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
            <div
              onClick={() => onDateSelect(date)}
              className={`flex items-center gap-3 mb-3 cursor-pointer ${
                isToday(date) ? 'text-blue-600' : ''
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-semibold ${
                isToday(date) ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}>
                {date.getDate()}
              </div>
              <div>
                <div className="font-semibold text-gray-900">{weekDayNames[index]}</div>
                <div className="text-sm text-gray-600">{formatDate(date.toISOString())}</div>
              </div>
              {dayAppointments.length > 0 && (
                <span className="ml-auto text-sm text-gray-600">
                  {dayAppointments.length} appointment{dayAppointments.length > 1 ? 's' : ''}
                </span>
              )}
            </div>

            {dayAppointments.length === 0 ? (
              <div className="text-sm text-gray-400 ml-13">No appointments</div>
            ) : (
              <div className="space-y-2 ml-13">
                {dayAppointments.map(apt => {
                  const timeSlot = apt.confirmedTimeSlot || apt.requestedTimeSlot
                  return (
                    <Card
                      key={apt.id}
                      className="cursor-pointer hover:shadow-md transition-all"
                      onClick={() => onAppointmentSelect(apt)}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                                apt.type === 'Warehouse'
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-purple-100 text-purple-700'
                              }`}>
                                {apt.type}
                              </span>
                              <StatusBadge status={apt.status} />
                            </div>
                            <h4 className="font-semibold text-gray-900 mb-1">{apt.appointmentNumber}</h4>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                <span>{timeSlot}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                <span>
                                  {apt.type === 'Warehouse'
                                    ? apt.warehouseName
                                    : apt.portName}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

