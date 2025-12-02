import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Appointment, CalendarViewMode } from '@/types/appointment'
import { AppointmentCalendarMonthView } from './AppointmentCalendarMonthView'
import { AppointmentCalendarWeekView } from './AppointmentCalendarWeekView'
import { AppointmentCalendarDayView } from './AppointmentCalendarDayView'

interface AppointmentCalendarViewProps {
  appointments: Appointment[]
  viewMode: CalendarViewMode
  selectedDate: Date | null
  onViewModeChange: (mode: CalendarViewMode) => void
  onDateSelect: (date: Date | null) => void
  onAppointmentSelect: (appointment: Appointment | null) => void
}

export function AppointmentCalendarView({
  appointments,
  viewMode,
  selectedDate,
  onViewModeChange,
  onDateSelect,
  onAppointmentSelect,
}: AppointmentCalendarViewProps) {
  const [currentDate, setCurrentDate] = useState<Date>(selectedDate || new Date())

  const handlePrevious = () => {
    const newDate = new Date(currentDate)
    if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() - 1)
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() - 7)
    } else {
      newDate.setDate(newDate.getDate() - 1)
    }
    setCurrentDate(newDate)
  }

  const handleNext = () => {
    const newDate = new Date(currentDate)
    if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() + 1)
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() + 7)
    } else {
      newDate.setDate(newDate.getDate() + 1)
    }
    setCurrentDate(newDate)
  }

  const handleToday = () => {
    const today = new Date()
    setCurrentDate(today)
    onDateSelect(today)
  }

  const formatDateHeader = () => {
    if (viewMode === 'month') {
      return currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    } else if (viewMode === 'week') {
      const startOfWeek = new Date(currentDate)
      startOfWeek.setDate(currentDate.getDate() - currentDate.getDay())
      const endOfWeek = new Date(startOfWeek)
      endOfWeek.setDate(startOfWeek.getDate() + 6)
      return `${startOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
    } else {
      return currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
    }
  }

  return (
    <div className="w-full">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevious}
            className="p-2 bg-white hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 shadow-sm"
            title="Previous"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={handleToday}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium shadow-sm"
          >
            Today
          </button>
          <button
            onClick={handleNext}
            className="p-2 bg-white hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 shadow-sm"
            title="Next"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
          <h2 className="ml-4 text-lg font-semibold text-gray-900">
            {formatDateHeader()}
          </h2>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onViewModeChange('month')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'month'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Month
          </button>
          <button
            onClick={() => onViewModeChange('week')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'week'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => onViewModeChange('day')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'day'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Day
          </button>
        </div>
      </div>

      {/* Calendar Content */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 min-h-[700px]">
        {viewMode === 'month' && (
          <AppointmentCalendarMonthView
            appointments={appointments}
            currentDate={currentDate}
            selectedDate={selectedDate}
            onDateSelect={(date) => {
              setCurrentDate(date)
              onDateSelect(date)
              onViewModeChange('day')
            }}
            onAppointmentSelect={onAppointmentSelect}
          />
        )}
        {viewMode === 'week' && (
          <AppointmentCalendarWeekView
            appointments={appointments}
            currentDate={currentDate}
            selectedDate={selectedDate}
            onDateSelect={(date) => {
              setCurrentDate(date)
              onDateSelect(date)
            }}
            onAppointmentSelect={onAppointmentSelect}
          />
        )}
        {viewMode === 'day' && (
          <AppointmentCalendarDayView
            appointments={appointments}
            currentDate={currentDate}
            selectedDate={selectedDate}
            onDateSelect={(date) => {
              setCurrentDate(date)
              onDateSelect(date)
            }}
            onAppointmentSelect={onAppointmentSelect}
          />
        )}
      </div>
    </div>
  )
}

