import React from 'react'
import { Check, Circle, Clock } from 'lucide-react'
import { TimelineEvent } from '@/types'
import { formatDateTime } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface TimelineProps {
  events: TimelineEvent[]
}

export function Timeline({ events }: TimelineProps) {
  return (
    <div className="relative">
      {events.map((event, index) => {
        const isLast = index === events.length - 1
        const isCompleted = event.completed
        const isNext = !isCompleted && events[index - 1]?.completed

        return (
          <div key={event.id} className="relative pb-8">
            {/* Vertical Line */}
            {!isLast && (
              <div
                className={cn(
                  'absolute left-4 top-8 w-0.5 h-full -ml-px',
                  isCompleted ? 'bg-purple-600' : 'bg-gray-300'
                )}
              />
            )}

            {/* Timeline Node */}
            <div className="relative flex items-start space-x-4">
              {/* Icon */}
              <div
                className={cn(
                  'relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2',
                  isCompleted
                    ? 'bg-purple-600 border-purple-600'
                    : isNext
                    ? 'bg-white border-purple-600'
                    : 'bg-white border-gray-300'
                )}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4 text-white" />
                ) : isNext ? (
                  <Clock className="w-4 h-4 text-purple-600 animate-pulse" />
                ) : (
                  <Circle className="w-3 h-3 text-gray-400" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div
                  className={cn(
                    'p-4 rounded-lg border',
                    isCompleted
                      ? 'bg-purple-50 border-purple-200'
                      : isNext
                      ? 'bg-white border-purple-300 shadow-sm'
                      : 'bg-gray-50 border-gray-200'
                  )}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4
                        className={cn(
                          'font-semibold',
                          isCompleted || isNext ? 'text-gray-900' : 'text-gray-600'
                        )}
                      >
                        {event.status}
                      </h4>
                      <p
                        className={cn(
                          'text-sm mt-1',
                          isCompleted || isNext ? 'text-gray-700' : 'text-gray-500'
                        )}
                      >
                        {event.description}
                      </p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                        <span className="flex items-center">
                          <svg
                            className="w-3 h-3 mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          {event.location}
                        </span>
                        <span className="flex items-center">
                          <svg
                            className="w-3 h-3 mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          {formatDateTime(event.timestamp)}
                        </span>
                      </div>
                    </div>
                    {isCompleted && (
                      <span className="ml-2 px-2 py-1 text-xs font-medium text-purple-700 bg-purple-100 rounded-full">
                        Completed
                      </span>
                    )}
                    {isNext && (
                      <span className="ml-2 px-2 py-1 text-xs font-medium text-orange-700 bg-orange-100 rounded-full animate-pulse">
                        In Progress
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

