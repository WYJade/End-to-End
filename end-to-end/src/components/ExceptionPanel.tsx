import React from 'react'
import { AlertTriangle, XCircle, X, TrendingUp, Clock, AlertCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { ExceptionRecord } from '@/types/scope1'

interface ExceptionPanelProps {
  exceptions: ExceptionRecord[]
  onClose?: () => void
  onExceptionClick?: (exceptionId: string) => void
  selectedExceptionId?: string | null
}

export function ExceptionPanel({ exceptions, onClose, onExceptionClick, selectedExceptionId }: ExceptionPanelProps) {
  const criticalCount = exceptions.filter(e => e.severity === 'Critical').length
  const highCount = exceptions.filter(e => e.severity === 'High').length
  const mediumCount = exceptions.filter(e => e.severity === 'Medium').length
  const lowCount = exceptions.filter(e => e.severity === 'Low').length
  const openCount = exceptions.filter(e => e.status === 'Open' || e.status === 'In_Progress').length

  return (
    <Card className="shadow-xl border-2 border-red-100">
      <CardContent className="p-4">
        {/* 标题 */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="text-sm font-bold text-gray-900">Exception Monitor</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs text-gray-500">Real-time</div>
            {onClose && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                title="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 总异常数 */}
        <div className="mb-4">
          <div className="text-2xl font-bold text-red-600">
            {exceptions.length}
          </div>
          <div className="text-xs text-gray-600 mt-0.5">Total Exceptions</div>
        </div>

        {/* 异常分布 */}
        <div className="space-y-2 mb-4">
          {/* Critical */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-gray-700">Critical</span>
            </div>
            <span className="font-semibold text-red-600">{criticalCount}</span>
          </div>

          {/* High */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-gray-700">High</span>
            </div>
            <span className="font-semibold text-orange-600">{highCount}</span>
          </div>

          {/* Medium */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-gray-700">Medium</span>
            </div>
            <span className="font-semibold text-yellow-600">{mediumCount}</span>
          </div>

          {/* Low */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-gray-700">Low</span>
            </div>
            <span className="font-semibold text-blue-600">{lowCount}</span>
          </div>
        </div>

        {/* 状态统计 */}
        <div className="pt-3 border-t border-gray-200 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-orange-600" />
              <span className="text-gray-700">Open/In Progress</span>
            </div>
            <span className="font-semibold text-orange-600">{openCount}</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5 text-red-600" />
              <span className="text-gray-700">Requires Action</span>
            </div>
            <span className="font-semibold text-red-600">{criticalCount + highCount}</span>
          </div>
        </div>

        {/* 异常列表（最多显示5个） */}
        <div className="mt-3 pt-3 border-t border-gray-200 max-h-64 overflow-y-auto">
          <div className="text-xs font-medium text-gray-600 mb-2">Recent Exceptions</div>
          <div className="space-y-2">
            {exceptions.slice(0, 5).map((exception) => (
              <button
                key={exception.exceptionId}
                onClick={() => onExceptionClick?.(exception.exceptionId)}
                className={`w-full text-left p-2 rounded-lg transition-colors border ${
                  selectedExceptionId === exception.exceptionId
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-gray-900 truncate flex-1">
                    {exception.title}
                  </span>
                  <Badge className={`text-[10px] px-1.5 py-0.5 ml-2 ${
                    exception.severity === 'Critical' ? 'bg-red-600 text-white' :
                    exception.severity === 'High' ? 'bg-orange-600 text-white' :
                    exception.severity === 'Medium' ? 'bg-yellow-600 text-white' :
                    'bg-blue-600 text-white'
                  }`}>
                    {exception.severity}
                  </Badge>
                </div>
                <div className="text-[10px] text-gray-600">
                  {exception.referenceType}: {exception.referenceId}
                </div>
              </button>
            ))}
          </div>
          {exceptions.length > 5 && (
            <div className="text-center text-xs text-gray-500 mt-2">
              +{exceptions.length - 5} more exceptions
            </div>
          )}
        </div>

        {/* 图例说明 */}
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="text-xs text-gray-500 text-center">
            Click on exception to view details on map
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

