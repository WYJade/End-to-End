import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'
import { Card, CardContent } from '@/components/ui/Card'
import type { ExceptionRecord, ExceptionType } from '@/types/scope1'

interface ExceptionChartProps {
  exceptions: ExceptionRecord[]
  onSelectType?: (type: ExceptionType | null) => void
}

// 异常类型显示名称
const exceptionTypeLabels: Record<ExceptionType, string> = {
  'ETA_DELAY': 'ETA Delay',
  'CUSTOMS_DELAY': 'Customs Delay',
  'DETENTION_RISK': 'Detention Risk',
  'DEMURRAGE_RISK': 'Demurrage Risk',
  'STOCK_OUT_RISK': 'Stock-out Risk',
  'CUSTOMS_HOLD': 'Customs Hold',
  'WAREHOUSE_DELAY': 'Warehouse Delay',
  'REPLENISHMENT_DELAY': 'Replenishment Delay',
  'CRD_RISK': 'CRD Risk',
  'CRD_DELAY': 'CRD Delay',
}

// 异常类型颜色
const exceptionTypeColors: Record<ExceptionType, string> = {
  'ETA_DELAY': '#f59e0b',        // amber-500
  'CUSTOMS_DELAY': '#ef4444',    // red-500
  'DETENTION_RISK': '#dc2626',   // red-600
  'DEMURRAGE_RISK': '#b91c1c',   // red-700
  'STOCK_OUT_RISK': '#ea580c',   // orange-600
  'CUSTOMS_HOLD': '#eab308',     // yellow-500
  'WAREHOUSE_DELAY': '#84cc16',  // lime-500
  'REPLENISHMENT_DELAY': '#06b6d4', // cyan-500
  'CRD_RISK': '#f59e0b',         // amber-500
  'CRD_DELAY': '#ef4444',        // red-500
}

export function ExceptionChart({ exceptions, onSelectType }: ExceptionChartProps) {
  // 统计各类异常数量
  const exceptionTypeCounts = exceptions.reduce((acc, exc) => {
    acc[exc.exceptionType] = (acc[exc.exceptionType] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // 转换为图表数据格式
  const chartData = Object.entries(exceptionTypeCounts).map(([type, count]) => ({
    type: type as ExceptionType,
    name: exceptionTypeLabels[type as ExceptionType] || type,
    count,
    color: exceptionTypeColors[type as ExceptionType] || '#6b7280'
  }))

  // 按数量排序
  chartData.sort((a, b) => b.count - a.count)

  // 计算统计信息
  const totalExceptions = exceptions.length
  const criticalCount = exceptions.filter(e => e.severity === 'Critical').length
  const highCount = exceptions.filter(e => e.severity === 'High').length
  const openCount = exceptions.filter(e => e.status === 'Open').length

  // 自定义 Tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      const percentage = ((data.count / totalExceptions) * 100).toFixed(1)
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="text-sm font-semibold text-gray-900">{data.name}</p>
          <p className="text-xs text-gray-600 mt-1">Count: <span className="font-bold">{data.count}</span></p>
          <p className="text-xs text-gray-600">Percentage: <span className="font-bold">{percentage}%</span></p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      {/* Header Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-gray-900">{totalExceptions}</div>
            <div className="text-xs text-gray-600 mt-1">Total Exceptions</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{criticalCount}</div>
            <div className="text-xs text-gray-600 mt-1">Critical</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{highCount}</div>
            <div className="text-xs text-gray-600 mt-1">High Severity</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{openCount}</div>
            <div className="text-xs text-gray-600 mt-1">Open Status</div>
          </CardContent>
        </Card>
      </div>

      {/* Chart Title */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-gray-900">Exception Distribution by Type</h3>
        <p className="text-sm text-gray-600">Click on a bar to filter exceptions by type</p>
      </div>

      {/* Bar Chart */}
      <Card className="shadow-lg">
        <CardContent className="p-6">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
              onClick={(data) => {
                if (data && data.activePayload && data.activePayload.length > 0) {
                  const type = data.activePayload[0].payload.type
                  onSelectType?.(type)
                }
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="name" 
                angle={-45}
                textAnchor="end"
                height={100}
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                label={{ value: 'Count', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="count" 
                radius={[8, 8, 0, 0]}
                cursor="pointer"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Legend with Details */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        {chartData.map((item) => {
          const percentage = ((item.count / totalExceptions) * 100).toFixed(1)
          return (
            <Card 
              key={item.type}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => onSelectType?.(item.type)}
            >
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{item.name}</div>
                      <div className="text-xs text-gray-600">{percentage}% of total</div>
                    </div>
                  </div>
                  <div className="text-xl font-bold text-gray-900">{item.count}</div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

