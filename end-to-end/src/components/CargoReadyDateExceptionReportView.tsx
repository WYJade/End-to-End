import React, { useMemo } from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { Package, AlertTriangle, TrendingUp, Calendar, DollarSign, Clock, BarChart3 } from 'lucide-react'
import type { CargoReadyDateException } from '@/types/cargoReadyDateException'

interface CargoReadyDateExceptionReportViewProps {
  exceptions: CargoReadyDateException[]
}

export function CargoReadyDateExceptionReportView({
  exceptions,
}: CargoReadyDateExceptionReportViewProps) {
  
  // 统计数据
  const stats = useMemo(() => {
    const total = exceptions.length
    const bySeverity = exceptions.reduce((acc, ex) => {
      acc[ex.severity] = (acc[ex.severity] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const byStatus = exceptions.reduce((acc, ex) => {
      acc[ex.status] = (acc[ex.status] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const byType = exceptions.reduce((acc, ex) => {
      acc[ex.exceptionType] = (acc[ex.exceptionType] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const totalFinancialImpact = exceptions.reduce((sum, ex) => sum + (ex.financialImpact || 0), 0)
    const totalAffectedQuantity = exceptions.reduce((sum, ex) => sum + (ex.affectedQuantity || 0), 0)
    
    const avgDelayDays = exceptions
      .filter(ex => ex.delayDays !== undefined)
      .reduce((sum, ex) => sum + (ex.delayDays || 0), 0) / exceptions.filter(ex => ex.delayDays !== undefined).length || 0

    const delayedCount = exceptions.filter(ex => ex.delayDays !== undefined && ex.delayDays > 0).length
    const earlyCount = exceptions.filter(ex => ex.delayDays !== undefined && ex.delayDays < 0).length
    const onTimeCount = exceptions.filter(ex => ex.delayDays === 0 || ex.delayDays === undefined).length

    return {
      total,
      bySeverity,
      byStatus,
      byType,
      totalFinancialImpact,
      totalAffectedQuantity,
      avgDelayDays,
      delayedCount,
      earlyCount,
      onTimeCount,
    }
  }, [exceptions])

  // 获取异常类型中文名
  const getExceptionTypeName = (type: string) => {
    const names: Record<string, string> = {
      'EARLY_READY': '提前准备',
      'DELAYED_READY': '延迟准备',
      'MISSING_DATE': '日期缺失',
      'DATE_MISMATCH': '日期不匹配',
      'SCHEDULE_CONFLICT': '计划冲突',
      'DOCUMENTATION_ISSUE': '文档问题',
    }
    return names[type] || type
  }

  return (
    <div className="h-full overflow-y-auto p-6 bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Cargo Ready Date Exception Report</h1>
          <p className="text-sm text-gray-600">货物准备日期异常分析报告</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Total Exceptions</p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">{stats.total}</p>
                </div>
                <Package className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Financial Impact</p>
                  <p className="text-2xl font-bold text-red-600 mt-1">
                    ${(stats.totalFinancialImpact / 1000).toFixed(1)}K
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Affected Quantity</p>
                  <p className="text-2xl font-bold text-orange-600 mt-1">
                    {stats.totalAffectedQuantity.toLocaleString()}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">Avg Delay</p>
                  <p className="text-2xl font-bold text-yellow-600 mt-1">
                    {stats.avgDelayDays > 0 ? '+' : ''}{stats.avgDelayDays.toFixed(1)} days
                  </p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Distribution Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* By Severity */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">By Severity</h3>
              </div>
              <div className="space-y-3">
                {Object.entries(stats.bySeverity).map(([severity, count]) => {
                  const percentage = (count / stats.total) * 100
                  const colors: Record<string, string> = {
                    'Critical': 'bg-red-600',
                    'High': 'bg-orange-600',
                    'Medium': 'bg-yellow-600',
                    'Low': 'bg-blue-600',
                  }
                  return (
                    <div key={severity}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">{severity}</span>
                        <span className="text-sm font-bold text-gray-900">{count} ({percentage.toFixed(1)}%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${colors[severity] || 'bg-gray-600'}`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* By Status */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">By Status</h3>
              </div>
              <div className="space-y-3">
                {Object.entries(stats.byStatus).map(([status, count]) => {
                  const percentage = (count / stats.total) * 100
                  const colors: Record<string, string> = {
                    'Open': 'bg-red-600',
                    'In_Progress': 'bg-blue-600',
                    'Resolved': 'bg-green-600',
                    'Closed': 'bg-gray-600',
                  }
                  return (
                    <div key={status}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">{status.replace('_', ' ')}</span>
                        <span className="text-sm font-bold text-gray-900">{count} ({percentage.toFixed(1)}%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${colors[status] || 'bg-gray-600'}`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* By Exception Type */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">By Exception Type</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(stats.byType).map(([type, count]) => {
                const percentage = (count / stats.total) * 100
                return (
                  <div key={type} className="bg-gray-50 p-3 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{getExceptionTypeName(type)}</span>
                      <span className="text-sm font-bold text-gray-900">{count}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-blue-600"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{percentage.toFixed(1)}%</p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Delay Analysis */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Delay Analysis</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-red-50 p-4 rounded">
                <p className="text-xs font-medium text-gray-600 mb-1">Delayed</p>
                <p className="text-2xl font-bold text-red-600">{stats.delayedCount}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {stats.total > 0 ? ((stats.delayedCount / stats.total) * 100).toFixed(1) : 0}% of total
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded">
                <p className="text-xs font-medium text-gray-600 mb-1">Early</p>
                <p className="text-2xl font-bold text-green-600">{stats.earlyCount}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {stats.total > 0 ? ((stats.earlyCount / stats.total) * 100).toFixed(1) : 0}% of total
                </p>
              </div>
              <div className="bg-blue-50 p-4 rounded">
                <p className="text-xs font-medium text-gray-600 mb-1">On Time</p>
                <p className="text-2xl font-bold text-blue-600">{stats.onTimeCount}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {stats.total > 0 ? ((stats.onTimeCount / stats.total) * 100).toFixed(1) : 0}% of total
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Impact Exceptions */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Top Impact Exceptions</h3>
            </div>
            <div className="space-y-3">
              {exceptions
                .sort((a, b) => (b.financialImpact || 0) - (a.financialImpact || 0))
                .slice(0, 5)
                .map((exception) => (
                  <div key={exception.exceptionId} className="bg-gray-50 p-3 rounded">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{exception.title}</p>
                        <p className="text-xs text-gray-600">{exception.poNumber}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-red-600">
                          ${((exception.financialImpact || 0) / 1000).toFixed(1)}K
                        </p>
                        {exception.delayDays !== undefined && (
                          <p className={`text-xs ${
                            exception.delayDays > 0 ? 'text-red-600' : 
                            exception.delayDays < 0 ? 'text-green-600' : 
                            'text-gray-600'
                          }`}>
                            {exception.delayDays > 0 ? '+' : ''}{exception.delayDays} days
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

