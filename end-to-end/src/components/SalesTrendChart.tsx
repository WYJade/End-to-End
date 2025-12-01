import React from 'react'
import { SalesTrendDataPoint } from '../types/scope1'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface SalesTrendChartProps {
  data: SalesTrendDataPoint[]
  sku: string
  productName: string
}

export function SalesTrendChart({ data, sku, productName }: SalesTrendChartProps) {
  const chartWidth = 800
  const chartHeight = 300
  const padding = { top: 20, right: 20, bottom: 40, left: 60 }
  const innerWidth = chartWidth - padding.left - padding.right
  const innerHeight = chartHeight - padding.top - padding.bottom

  // 计算数据范围
  const maxValue = Math.max(...data.map(d => d.actual || 0), ...data.map(d => d.forecast || 0).filter(Boolean)) * 1.1
  const minValue = 0

  // 创建比例尺函数
  const xScale = (index: number) => (index / (data.length - 1)) * innerWidth + padding.left
  const yScale = (value: number) => chartHeight - padding.bottom - ((value - minValue) / (maxValue - minValue)) * innerHeight

  // 生成路径
  const actualPath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(d.actual)}`)
    .join(' ')

  const forecastPath = data
    .filter(d => d.forecast !== undefined)
    .map((d, i) => {
      const actualIndex = data.indexOf(d)
      return `${i === 0 ? 'M' : 'L'} ${xScale(actualIndex)} ${yScale(d.forecast!)}`
    })
    .join(' ')

  // 计算趋势
  const last30Days = data.slice(-30)
  const avgLast30 = last30Days.reduce((sum, d) => sum + d.actual, 0) / last30Days.length
  const previous30Days = data.slice(-60, -30)
  const avgPrevious30 = previous30Days.reduce((sum, d) => sum + d.actual, 0) / previous30Days.length
  const trend = ((avgLast30 - avgPrevious30) / avgPrevious30) * 100

  // X 轴标签 (显示每15天)
  const xLabels = data.filter((_, i) => i % 15 === 0 || i === data.length - 1)

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{productName}</h3>
          <p className="text-sm text-gray-500">{sku}</p>
        </div>
        <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
          trend >= 0 ? 'bg-green-100' : 'bg-red-100'
        }`}>
          {trend >= 0 ? (
            <TrendingUp className="w-5 h-5 text-green-600" />
          ) : (
            <TrendingDown className="w-5 h-5 text-red-600" />
          )}
          <div>
            <div className={`text-sm font-bold ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend >= 0 ? '+' : ''}{trend.toFixed(1)}%
            </div>
            <div className="text-xs text-gray-600">vs 30 days ago</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4 overflow-x-auto">
        <svg width={chartWidth} height={chartHeight} className="mx-auto">
          {/* 网格线 */}
          {[0, 0.25, 0.5, 0.75, 1].map((percent) => {
            const y = chartHeight - padding.bottom - innerHeight * percent
            return (
              <g key={percent}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={chartWidth - padding.right}
                  y2={y}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                />
                <text
                  x={padding.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="12"
                  fill="#6b7280"
                >
                  {Math.round(minValue + (maxValue - minValue) * percent)}
                </text>
              </g>
            )
          })}

          {/* X 轴标签 */}
          {xLabels.map((d, i) => {
            const index = data.indexOf(d)
            return (
              <text
                key={i}
                x={xScale(index)}
                y={chartHeight - padding.bottom + 20}
                textAnchor="middle"
                fontSize="12"
                fill="#6b7280"
              >
                {new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </text>
            )
          })}

          {/* 预测区域 (置信区间) */}
          {data.filter(d => d.upperBound !== undefined).length > 0 && (
            <path
              d={`
                M ${xScale(data.findIndex(d => d.upperBound !== undefined))} ${yScale(data.find(d => d.upperBound !== undefined)!.upperBound!)}
                ${data
                  .filter(d => d.upperBound !== undefined)
                  .map((d, i) => {
                    const actualIndex = data.indexOf(d)
                    return `L ${xScale(actualIndex)} ${yScale(d.upperBound!)}`
                  })
                  .join(' ')}
                ${data
                  .filter(d => d.lowerBound !== undefined)
                  .reverse()
                  .map((d) => {
                    const actualIndex = data.indexOf(d)
                    return `L ${xScale(actualIndex)} ${yScale(d.lowerBound!)}`
                  })
                  .join(' ')}
                Z
              `}
              fill="#dbeafe"
              opacity="0.5"
            />
          )}

          {/* 实际销量线 */}
          <path
            d={actualPath}
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 预测线 */}
          {forecastPath && (
            <path
              d={forecastPath}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="5,5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* 数据点 */}
          {data.filter((_, i) => i % 3 === 0).map((d, i) => {
            const actualIndex = data.indexOf(d)
            return (
              <circle
                key={i}
                cx={xScale(actualIndex)}
                cy={yScale(d.actual)}
                r="4"
                fill="#8b5cf6"
                stroke="#fff"
                strokeWidth="2"
              />
            )
          })}
        </svg>

        {/* 图例 */}
        <div className="flex items-center justify-center space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-0.5 bg-purple-600"></div>
            <span className="text-sm text-gray-600">Actual Sales</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-0.5 bg-blue-600 border-t-2 border-dashed"></div>
            <span className="text-sm text-gray-600">Forecast</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-3 bg-blue-100 opacity-50"></div>
            <span className="text-sm text-gray-600">Confidence Interval</span>
          </div>
        </div>
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-4 gap-4 mt-4">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-xs text-gray-500">Avg Daily (90d)</div>
          <div className="text-lg font-bold text-gray-900">
            {Math.round(data.slice(0, -30).reduce((sum, d) => sum + d.actual, 0) / (data.length - 30))}
          </div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-xs text-gray-500">Avg Daily (30d)</div>
          <div className="text-lg font-bold text-gray-900">
            {Math.round(avgLast30)}
          </div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-xs text-gray-500">Max Daily</div>
          <div className="text-lg font-bold text-gray-900">
            {Math.max(...data.map(d => d.actual))}
          </div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-xs text-gray-500">Min Daily</div>
          <div className="text-lg font-bold text-gray-900">
            {Math.min(...data.map(d => d.actual))}
          </div>
        </div>
      </div>
    </div>
  )
}

