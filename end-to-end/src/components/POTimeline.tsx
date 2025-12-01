import React from 'react'
import { CheckCircle2, Clock, AlertCircle, MapPin, Package, Ship, Calendar } from 'lucide-react'
import type { POTimelineEvent } from '@/types'
import { formatDate } from '@/lib/utils'

interface POTimelineProps {
  timeline: POTimelineEvent[]
  currentStatus?: string
}

export function POTimeline({ timeline, currentStatus }: POTimelineProps) {
  if (!timeline || timeline.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <Clock className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <p>No timeline data available</p>
      </div>
    )
  }

  const getEventIcon = (eventType: string, completed: boolean, isCurrent: boolean) => {
    if (completed) {
      return <CheckCircle2 className="w-5 h-5 text-blue-600" />
    }
    if (isCurrent) {
      return <Clock className="w-5 h-5 text-orange-600 animate-pulse" />
    }
    return <Clock className="w-5 h-5 text-gray-400" />
  }

  const getEventColor = (eventType: string, completed: boolean, isCurrent: boolean) => {
    if (completed) {
      return 'text-blue-600 border-blue-600'
    }
    if (isCurrent) {
      return 'text-orange-600 border-orange-600'
    }
    return 'text-gray-400 border-gray-300'
  }

  const isEventCompleted = (event: POTimelineEvent) => {
    return !!event.eventTime && new Date(event.eventTime) <= new Date()
  }

  const isCurrentEvent = (event: POTimelineEvent, index: number) => {
    if (index === 0) return false
    const prevEvent = timeline[index - 1]
    const prevCompleted = isEventCompleted(prevEvent)
    const currentCompleted = isEventCompleted(event)
    return prevCompleted && !currentCompleted
  }

  return (
    <div className="space-y-6">
      {timeline.map((event, index) => {
        const completed = isEventCompleted(event)
        const isCurrent = isCurrentEvent(event, index)
        const Icon = getEventIcon(event.eventType, completed, isCurrent)
        const colorClass = getEventColor(event.eventType, completed, isCurrent)

        return (
          <div key={event.id} className="relative flex items-start space-x-4">
            {/* Timeline Line */}
            {index < timeline.length - 1 && (
              <div
                className={`absolute left-5 top-10 w-0.5 h-full ${
                  completed ? 'bg-blue-600' : isCurrent ? 'bg-orange-300 border-dashed' : 'bg-gray-300'
                }`}
                style={{ height: 'calc(100% + 1.5rem)' }}
              />
            )}

            {/* Icon */}
            <div
              className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-full border-2 bg-white ${colorClass}`}
            >
              {Icon}
            </div>

            {/* Content */}
            <div className="flex-1 pb-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className={`font-semibold ${completed ? 'text-gray-900' : isCurrent ? 'text-orange-600' : 'text-gray-500'}`}>
                      {event.eventType}
                    </h4>
                    {isCurrent && (
                      <span className="px-2 py-0.5 text-xs font-medium bg-orange-100 text-orange-700 rounded">
                        Current
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                  
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    {event.eventTime ? (
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(event.eventTime)}</span>
                        {event.operator && <span>by {event.operator}</span>}
                      </div>
                    ) : event.expectedTime ? (
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>Expected: {formatDate(event.expectedTime)}</span>
                      </div>
                    ) : null}
                    
                    {event.location && (
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3" />
                        <span>{event.location.city}, {event.location.country}</span>
                      </div>
                    )}
                  </div>

                  {/* Metadata */}
                  {event.metadata && (
                    <div className="mt-2 pt-2 border-t border-gray-200">
                      <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                        {event.metadata.containerNo && (
                          <span className="px-2 py-1 bg-gray-100 rounded">
                            Container: {event.metadata.containerNo}
                          </span>
                        )}
                        {event.metadata.vessel && (
                          <span className="px-2 py-1 bg-gray-100 rounded">
                            Vessel: {event.metadata.vessel}
                          </span>
                        )}
                        {event.metadata.port && (
                          <span className="px-2 py-1 bg-gray-100 rounded">
                            Port: {event.metadata.port}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Related Shipment */}
                  {event.relatedShipmentId && (
                    <div className="mt-2">
                      <a
                        href={`/shipments/${event.relatedShipmentId.replace('ship-', '')}`}
                        className="text-xs text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                      >
                        <Ship className="w-3 h-3" />
                        <span>View Shipment: {event.relatedShipmentId}</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

