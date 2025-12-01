import React, { useState } from 'react'
import { 
  BarChart3, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  DollarSign,
  ChevronDown,
  ChevronUp,
  X
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'

interface AnalysisSection {
  id: string
  title: string
  icon: React.ElementType
  isOpen: boolean
}

export function MapAnalysisTools() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [sections, setSections] = useState<AnalysisSection[]>([
    { id: 'shipment-status', title: 'Shipment Status', icon: BarChart3, isOpen: true },
    { id: 'ports', title: 'Ports', icon: TrendingUp, isOpen: false },
  ])

  const toggleSection = (id: string) => {
    setSections(sections.map(section => 
      section.id === id ? { ...section, isOpen: !section.isOpen } : section
    ))
  }

  return (
    <>
      {/* Collapsed Button View */}
      {!isExpanded && (
        <button
          onClick={() => setIsExpanded(true)}
          className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
        >
          <BarChart3 className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-medium text-gray-700">Analysis</span>
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </button>
      )}

      {/* Expanded Panel View */}
      {isExpanded && (
        <Card className="absolute top-16 left-4 z-10 w-64 shadow-xl">
          <CardContent className="p-0">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white">
              <h3 className="text-sm font-semibold text-gray-900 flex items-center">
                <BarChart3 className="w-4 h-4 mr-2 text-blue-600" />
                Map Analysis
              </h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {/* Shipment Status Analysis */}
            <div className="border-b border-gray-200">
              <button
                onClick={() => toggleSection('shipment-status')}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center">
                  <BarChart3 className="w-4 h-4 mr-2 text-blue-600" />
                  <span className="text-sm font-medium text-gray-900">Shipment Status</span>
                </div>
                {sections.find(s => s.id === 'shipment-status')?.isOpen ? (
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </button>
              {sections.find(s => s.id === 'shipment-status')?.isOpen && (
                <div className="px-4 py-3 space-y-3 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                      <span className="text-xs text-gray-700">Active</span>
                    </div>
                    <span className="text-xs font-semibold text-gray-900">2</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                      <span className="text-xs text-gray-700">Delayed</span>
                    </div>
                    <span className="text-xs font-semibold text-gray-900">1</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-xs text-gray-700">Completed</span>
                    </div>
                    <span className="text-xs font-semibold text-gray-900">1</span>
                  </div>
                </div>
              )}
            </div>

            {/* Ports Analysis */}
            <div className="border-b border-gray-200">
              <button
                onClick={() => toggleSection('ports')}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2 text-green-600" />
                  <span className="text-sm font-medium text-gray-900">Ports</span>
                </div>
                {sections.find(s => s.id === 'ports')?.isOpen ? (
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </button>
              {sections.find(s => s.id === 'ports')?.isOpen && (
                <div className="px-4 py-3 space-y-2 bg-gray-50">
                  <div className="text-xs">
                    <p className="font-semibold text-gray-900 mb-1">Origin Ports</p>
                    <div className="space-y-1 ml-2">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">• Shanghai</span>
                        <span className="text-gray-900 font-medium">3</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">• Shenzhen</span>
                        <span className="text-gray-900 font-medium">2</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">• Hong Kong</span>
                        <span className="text-gray-900 font-medium">1</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-xs pt-2 border-t border-gray-200">
                    <p className="font-semibold text-gray-900 mb-1">Destination Ports</p>
                    <div className="space-y-1 ml-2">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">• Los Angeles</span>
                        <span className="text-gray-900 font-medium">2</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">• Seattle</span>
                        <span className="text-gray-900 font-medium">2</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="p-4 space-y-3">
              <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wide">Quick Stats</h4>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                  <div className="flex items-center">
                    <AlertTriangle className="w-4 h-4 text-yellow-600 mr-2" />
                    <span className="text-xs text-gray-700">At Risk</span>
                  </div>
                  <span className="text-sm font-bold text-yellow-600">2</span>
                </div>

                <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-blue-600 mr-2" />
                    <span className="text-xs text-gray-700">Avg Transit</span>
                  </div>
                  <span className="text-sm font-bold text-blue-600">28d</span>
                </div>

                <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-xs text-gray-700">Total Value</span>
                  </div>
                  <span className="text-sm font-bold text-green-600">$485K</span>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="p-4 border-t border-gray-200">
              <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-3">Filters</h4>
              
              <div className="space-y-2">
                <label className="flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="mr-2 rounded text-blue-600" />
                  <span className="text-xs text-gray-700">Show Active Routes</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="mr-2 rounded text-blue-600" />
                  <span className="text-xs text-gray-700">Show Ports</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input type="checkbox" className="mr-2 rounded text-blue-600" />
                  <span className="text-xs text-gray-700">Show Delays Only</span>
                </label>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}

