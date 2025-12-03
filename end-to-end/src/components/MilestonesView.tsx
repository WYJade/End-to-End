import React, { useState } from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { Ship, Plane, Truck, Building2 } from 'lucide-react'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'

interface MilestoneData {
  category: string
  count: number
  atOrigin: { [key: string]: number }
  inTransit: { [key: string]: number }
  atDestination: { [key: string]: number }
}

const milestonesData: MilestoneData[] = [
  {
    category: 'All Ocean',
    count: 365,
    atOrigin: { 'Ocean FCL': 40, 'Ocean LCL': 25, 'Air': 2, 'Int Trucking': 8, 'Dom Trucking': 5 },
    inTransit: { 'Ocean FCL': 120, 'Ocean LCL': 40, 'Air': 3, 'Int Trucking': 5, 'Dom Trucking': 2 },
    atDestination: { 'Ocean FCL': 50, 'Ocean LCL': 30, 'Air': 5, 'Int Trucking': 3, 'Dom Trucking': 2 }
  }
]

const transportModes = [
  { name: 'All Ocean', total: 365 },
  { name: 'Ocean FCL', total: 255 },
  { name: 'Ocean LCL', total: 110 },
  { name: 'Air', total: 15 },
  { name: 'International trucking', total: 21 },
  { name: 'Domestic Trucking', total: 14 }
]

const milestoneCategories = [
  { 
    name: 'Shipments at origin', 
    data: { oceanFCL: 40, oceanLCL: 25, air: 2, intTruck: 8, domTruck: 5 },
    total: 80
  },
  { 
    name: 'Shipments in transit', 
    data: { oceanFCL: 120, oceanLCL: 40, air: 3, intTruck: 5, domTruck: 2 },
    total: 170
  },
  { 
    name: 'Shipments at destination', 
    data: { oceanFCL: 50, oceanLCL: 30, air: 5, intTruck: 3, domTruck: 2 },
    total: 90
  }
]

const colors = {
  oceanFCL: '#4A90E2',    // Blue
  oceanLCL: '#7EB8E8',    // Light Blue
  air: '#C084FC',         // Purple
  intTruck: '#FB923C',    // Orange
  domTruck: '#FDBA74'     // Light Orange
}

export function MilestonesView() {
  const [viewMode, setViewMode] = useState<ViewMode>('report')
  const availableViews: ViewMode[] = ['report', 'list'] // Milestones 支持 report 和 list
  const maxValue = 160

  return (
    <div className="h-full flex">
      {/* Left Sidebar - View Switcher */}
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {viewMode === 'report' && (
          <div className="h-full flex flex-col p-6 bg-white overflow-y-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Shipment Milestones</h1>
        <p className="text-sm text-gray-600">Track shipments across different transport modes and stages</p>
      </div>

      {/* Transport Mode Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {transportModes.map((mode, idx) => (
          <Card key={idx} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                {mode.name.includes('Ocean') ? (
                  <Ship className="w-4 h-4 text-blue-600" />
                ) : mode.name === 'Air' ? (
                  <Plane className="w-4 h-4 text-purple-600" />
                ) : (
                  <Truck className="w-4 h-4 text-orange-600" />
                )}
                <span className="text-xs text-gray-600">{mode.name}</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{mode.total}</p>
              {idx === 0 && (
                <p className="text-xs text-green-600 mt-1">+15 since last week</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Milestone Chart */}
      <Card className="flex-1">
        <CardContent className="p-6">
          <div className="flex items-start gap-8">
            {/* Y-axis labels */}
            <div className="flex flex-col justify-around h-96 py-4">
              {milestoneCategories.map((cat, idx) => (
                <div key={idx} className="text-sm text-gray-700 text-right pr-4 w-40">
                  {cat.name}
                </div>
              ))}
            </div>

            {/* Chart area */}
            <div className="flex-1">
              <div className="space-y-12">
                {milestoneCategories.map((category, idx) => (
                  <div key={idx} className="relative">
                    <div className="flex items-center h-16">
                      {/* Stacked bars */}
                      <div className="flex h-12 w-full rounded-lg overflow-hidden bg-gray-100">
                        <div 
                          className="bg-orange-500 hover:bg-orange-600 transition-colors cursor-pointer flex items-center justify-center"
                          style={{ width: `${(category.data.intTruck / maxValue) * 100}%` }}
                          title={`International Trucking: ${category.data.intTruck}`}
                        >
                          {category.data.intTruck > 5 && (
                            <span className="text-white text-xs font-semibold">{category.data.intTruck}</span>
                          )}
                        </div>
                        <div 
                          className="bg-orange-300 hover:bg-orange-400 transition-colors cursor-pointer flex items-center justify-center"
                          style={{ width: `${(category.data.domTruck / maxValue) * 100}%` }}
                          title={`Domestic Trucking: ${category.data.domTruck}`}
                        >
                          {category.data.domTruck > 5 && (
                            <span className="text-white text-xs font-semibold">{category.data.domTruck}</span>
                          )}
                        </div>
                        <div 
                          className="bg-purple-400 hover:bg-purple-500 transition-colors cursor-pointer flex items-center justify-center"
                          style={{ width: `${(category.data.air / maxValue) * 100}%` }}
                          title={`Air: ${category.data.air}`}
                        >
                          {category.data.air > 5 && (
                            <span className="text-white text-xs font-semibold">{category.data.air}</span>
                          )}
                        </div>
                        <div 
                          className="bg-blue-500 hover:bg-blue-600 transition-colors cursor-pointer flex items-center justify-center"
                          style={{ width: `${(category.data.oceanFCL / maxValue) * 100}%` }}
                          title={`Ocean FCL: ${category.data.oceanFCL}`}
                        >
                          {category.data.oceanFCL > 5 && (
                            <span className="text-white text-xs font-semibold">{category.data.oceanFCL}</span>
                          )}
                        </div>
                        <div 
                          className="bg-blue-300 hover:bg-blue-400 transition-colors cursor-pointer flex items-center justify-center"
                          style={{ width: `${(category.data.oceanLCL / maxValue) * 100}%` }}
                          title={`Ocean LCL: ${category.data.oceanLCL}`}
                        >
                          {category.data.oceanLCL > 5 && (
                            <span className="text-white text-xs font-semibold">{category.data.oceanLCL}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* X-axis */}
              <div className="flex justify-between mt-4 text-xs text-gray-500">
                <span>0</span>
                <span>20</span>
                <span>40</span>
                <span>60</span>
                <span>80</span>
                <span>100</span>
                <span>120</span>
                <span>140</span>
                <span>160</span>
              </div>
              <p className="text-center text-xs text-gray-600 mt-2"># of shipments</p>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-6 mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-orange-500"></div>
              <span className="text-xs text-gray-700">International Trucking</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-orange-300"></div>
              <span className="text-xs text-gray-700">Domestic Trucking</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-purple-400"></div>
              <span className="text-xs text-gray-700">Air</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-blue-500"></div>
              <span className="text-xs text-gray-700">Ocean FCL</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-blue-300"></div>
              <span className="text-xs text-gray-700">Ocean LCL</span>
            </div>
          </div>
        </CardContent>
      </Card>
          </div>
        )}
        
        {viewMode === 'list' && (
          <div className="h-full overflow-auto p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Shipment Milestones - List View</h1>
              <p className="text-sm text-gray-600">Detailed list of shipments by transport mode and stage</p>
            </div>

            {/* Transport Mode Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              {transportModes.map((mode, idx) => (
                <Card key={idx} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      {mode.name.includes('Ocean') ? (
                        <Ship className="w-4 h-4 text-blue-600" />
                      ) : mode.name === 'Air' ? (
                        <Plane className="w-4 h-4 text-purple-600" />
                      ) : (
                        <Truck className="w-4 h-4 text-orange-600" />
                      )}
                      <span className="text-xs text-gray-600">{mode.name}</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{mode.total}</p>
                    {idx === 0 && (
                      <p className="text-xs text-green-600 mt-1">+15 since last week</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Detailed List */}
            <div className="space-y-4">
              {milestoneCategories.map((category, catIdx) => (
                <Card key={catIdx}>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">{category.name} ({category.total})</h3>
                    <div className="space-y-3">
                      {Object.entries(category.data).map(([key, value]) => {
                        const modeName = key === 'oceanFCL' ? 'Ocean FCL' :
                                         key === 'oceanLCL' ? 'Ocean LCL' :
                                         key === 'air' ? 'Air' :
                                         key === 'intTruck' ? 'International Trucking' :
                                         'Domestic Trucking'
                        const color = colors[key as keyof typeof colors]
                        return (
                          <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-4 h-4 rounded" style={{ backgroundColor: color }}></div>
                              <span className="text-sm font-medium text-gray-900">{modeName}</span>
                            </div>
                            <span className="text-lg font-bold text-gray-900">{value}</span>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

