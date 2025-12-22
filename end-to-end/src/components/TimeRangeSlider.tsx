import React, { useState, useCallback, useRef, useEffect } from 'react'
import { Calendar, X } from 'lucide-react'

interface TimeRangeSliderProps {
  startDate: Date
  endDate: Date
  minDate: Date
  maxDate: Date
  onRangeChange: (start: Date, end: Date) => void
  className?: string
}

export function TimeRangeSlider({
  startDate,
  endDate,
  minDate,
  maxDate,
  onRangeChange,
  className = '',
}: TimeRangeSliderProps) {
  const [isDraggingStart, setIsDraggingStart] = useState(false)
  const [isDraggingEnd, setIsDraggingEnd] = useState(false)
  const [isDraggingRange, setIsDraggingRange] = useState(false)
  const sliderRef = useRef<HTMLDivElement>(null)
  const dragStartPos = useRef<number>(0)

  const totalDays = Math.ceil((maxDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24))
  const startOffset = Math.ceil((startDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24))
  const endOffset = Math.ceil((endDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24))
  const rangeWidth = endOffset - startOffset

  const getDateFromOffset = useCallback((offset: number): Date => {
    const days = Math.max(0, Math.min(totalDays, offset))
    const date = new Date(minDate)
    date.setDate(date.getDate() + days)
    return date
  }, [minDate, totalDays])

  const handleMouseDown = useCallback((type: 'start' | 'end' | 'range', clientX: number) => {
    if (type === 'start') {
      setIsDraggingStart(true)
    } else if (type === 'end') {
      setIsDraggingEnd(true)
    } else {
      setIsDraggingRange(true)
      dragStartPos.current = clientX
    }
  }, [])

  const handleMouseMove = useCallback((clientX: number) => {
    if (!sliderRef.current) return

    const rect = sliderRef.current.getBoundingClientRect()
    const percentage = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
    const offset = Math.round((percentage / 100) * totalDays)

    if (isDraggingStart) {
      const newStart = getDateFromOffset(offset)
      if (newStart < endDate) {
        onRangeChange(newStart, endDate)
      }
    } else if (isDraggingEnd) {
      const newEnd = getDateFromOffset(offset)
      if (newEnd > startDate) {
        onRangeChange(startDate, newEnd)
      }
    } else if (isDraggingRange) {
      const deltaX = clientX - dragStartPos.current
      const deltaDays = Math.round((deltaX / rect.width) * totalDays)
      const newStart = getDateFromOffset(startOffset + deltaDays)
      const newEnd = getDateFromOffset(endOffset + deltaDays)
      
      if (newStart >= minDate && newEnd <= maxDate) {
        onRangeChange(newStart, newEnd)
        dragStartPos.current = clientX
      }
    }
  }, [isDraggingStart, isDraggingEnd, isDraggingRange, startDate, endDate, startOffset, endOffset, totalDays, minDate, maxDate, getDateFromOffset, onRangeChange])

  const handleMouseUp = useCallback(() => {
    setIsDraggingStart(false)
    setIsDraggingEnd(false)
    setIsDraggingRange(false)
  }, [])

  useEffect(() => {
    if (isDraggingStart || isDraggingEnd || isDraggingRange) {
      const handleMouseMoveGlobal = (e: MouseEvent) => handleMouseMove(e.clientX)
      const handleMouseUpGlobal = () => handleMouseUp()

      window.addEventListener('mousemove', handleMouseMoveGlobal)
      window.addEventListener('mouseup', handleMouseUpGlobal)

      return () => {
        window.removeEventListener('mousemove', handleMouseMoveGlobal)
        window.removeEventListener('mouseup', handleMouseUpGlobal)
      }
    }
  }, [isDraggingStart, isDraggingEnd, isDraggingRange, handleMouseMove, handleMouseUp])

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className={`bg-white rounded-xl shadow-xl border border-gray-200 p-4 backdrop-blur-md bg-white/95 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-gray-900 text-sm">Time Range</h3>
        </div>
        <div className="text-xs text-gray-600">
          {formatDate(startDate)} - {formatDate(endDate)}
        </div>
      </div>
      
      <div className="relative" ref={sliderRef}>
        {/* Background track */}
        <div className="h-2 bg-gray-200 rounded-full relative">
          {/* Selected range */}
          <div
            className="absolute h-2 bg-blue-500 rounded-full"
            style={{
              left: `${(startOffset / totalDays) * 100}%`,
              width: `${(rangeWidth / totalDays) * 100}%`,
            }}
          />
        </div>

        {/* Start handle */}
        <div
          className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg cursor-grab active:cursor-grabbing hover:bg-blue-700 transition-colors z-10"
          style={{ left: `${(startOffset / totalDays) * 100}%` }}
          onMouseDown={(e) => {
            e.preventDefault()
            handleMouseDown('start', e.clientX)
          }}
        />

        {/* End handle */}
        <div
          className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg cursor-grab active:cursor-grabbing hover:bg-blue-700 transition-colors z-10"
          style={{ left: `${(endOffset / totalDays) * 100}%` }}
          onMouseDown={(e) => {
            e.preventDefault()
            handleMouseDown('end', e.clientX)
          }}
        />

        {/* Range area (for dragging the whole range) */}
        <div
          className="absolute top-1/2 transform -translate-y-1/2 cursor-move"
          style={{
            left: `${(startOffset / totalDays) * 100}%`,
            width: `${(rangeWidth / totalDays) * 100}%`,
            height: '20px',
          }}
          onMouseDown={(e) => {
            e.preventDefault()
            handleMouseDown('range', e.clientX)
          }}
        />
      </div>

      {/* Date labels */}
      <div className="flex justify-between mt-2 text-xs text-gray-500">
        <span>{formatDate(minDate)}</span>
        <span>{formatDate(maxDate)}</span>
      </div>
    </div>
  )
}

