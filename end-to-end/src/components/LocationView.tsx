import React, { useState } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { Ship, Plane, Warehouse, MapPin, Package, ExternalLink, Anchor, DollarSign, TrendingUp, AlertTriangle, XCircle, Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { mockShipments, mockASNs, mockPorts, mockWarehouseInventory, mockInTransitInventory, mockPOs } from '@/data/mockData'
import { getCriticalExceptions, mockSalesOrders } from '@/data/mockDataExtended'
import { InventoryCostPanel } from '@/components/InventoryCostPanel'
import { UnifiedSearch } from '@/components/UnifiedSearch'
import { Link } from 'react-router-dom'
import type { ExceptionRecord } from '@/types/scope1'
import { ViewSwitcher, type ViewMode } from '@/components/ViewSwitcher'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

interface Asset {
  id: string
  type: 'ship' | 'plane' | 'warehouse' | 'port'
  name: string
  location: string
  coordinates: [number, number]
  status: string
  cargo?: string
  shipmentIds?: string[]  // For ships/planes
  asnIds?: string[]        // For warehouses
  voyage?: string          // For ships
  portCode?: string        // For ports
  portType?: 'origin' | 'transit' | 'destination'  // For ports
}

const assets: Asset[] = [
  // Ships
  { 
    id: 'V-001', 
    type: 'ship', 
    name: 'CMA CGM THALASSA', 
    location: 'Pacific Ocean', 
    coordinates: [150, 25], 
    status: 'In Transit', 
    cargo: '2 containers',
    voyage: 'TH2411',
    shipmentIds: ['ship-001', 'ship-003']
  },
  { 
    id: 'V-002', 
    type: 'ship', 
    name: 'MSC ATHENS', 
    location: 'Atlantic Ocean', 
    coordinates: [-40, 35], 
    status: 'In Transit', 
    cargo: '1 container',
    voyage: 'AT2412',
    shipmentIds: ['ship-002']
  },
  { 
    id: 'V-003', 
    type: 'ship', 
    name: 'MAERSK ESSEX', 
    location: 'Indian Ocean', 
    coordinates: [80, 10], 
    status: 'In Transit', 
    cargo: '2 containers',
    voyage: 'ME1145',
    shipmentIds: ['ship-004']
  },
  { id: 'V-004', type: 'ship', name: 'COSCO GLORY', location: 'East China Sea', coordinates: [125, 30], status: 'In Transit', cargo: '3 containers', voyage: 'CG2415' },
  { id: 'V-005', type: 'ship', name: 'EVERGREEN HARMONY', location: 'Pacific Ocean', coordinates: [-140, 35], status: 'In Transit', cargo: '4 containers', voyage: 'EH3021' },
  
  // Planes
  { id: 'A-001', type: 'plane', name: 'DHL Flight 123', location: 'Over Pacific', coordinates: [-160, 40], status: 'In Flight', cargo: '850 kg', shipmentIds: [] },
  { id: 'A-002', type: 'plane', name: 'FedEx Express 456', location: 'Over Europe', coordinates: [10, 50], status: 'In Flight', cargo: '1200 kg', shipmentIds: [] },
  { id: 'A-003', type: 'plane', name: 'Emirates Cargo 789', location: 'Over Middle East', coordinates: [50, 28], status: 'In Flight', cargo: '2000 kg', shipmentIds: [] },
  { id: 'A-004', type: 'plane', name: 'Cathay Cargo 234', location: 'Over Asia', coordinates: [110, 25], status: 'In Flight', cargo: '1500 kg', shipmentIds: [] },
  
  // Warehouses
  { 
    id: 'W-001', 
    type: 'warehouse', 
    name: 'Los Angeles Distribution Center', 
    location: 'Los Angeles, CA', 
    coordinates: [-118.24, 33.74], 
    status: 'Active', 
    cargo: '3 ASNs',
    asnIds: ['1', '2', '3']
  },
  { 
    id: 'W-002', 
    type: 'warehouse', 
    name: 'New York Warehouse', 
    location: 'New York, NY', 
    coordinates: [-74.0, 40.7], 
    status: 'Active', 
    cargo: '2 ASNs',
    asnIds: ['4', '5']
  },
  { id: 'W-003', type: 'warehouse', name: 'Shanghai Logistics Hub', location: 'Shanghai, China', coordinates: [121.47, 31.23], status: 'Active', cargo: '0 ASNs' },
  { id: 'W-004', type: 'warehouse', name: 'Rotterdam Port Warehouse', location: 'Rotterdam, Netherlands', coordinates: [4.48, 51.92], status: 'Active', cargo: '0 ASNs' },
  { id: 'W-005', type: 'warehouse', name: 'Singapore Hub', location: 'Singapore', coordinates: [103.85, 1.29], status: 'Active', cargo: '0 ASNs' },
  { id: 'W-006', type: 'warehouse', name: 'Dubai Logistics Center', location: 'Dubai, UAE', coordinates: [55.27, 25.20], status: 'Active', cargo: '0 ASNs' },
  { id: 'W-007', type: 'warehouse', name: 'Hong Kong Distribution', location: 'Hong Kong', coordinates: [114.17, 22.32], status: 'Active', cargo: '0 ASNs' },
  { id: 'W-008', type: 'warehouse', name: 'Seattle Warehouse', location: 'Seattle, WA', coordinates: [-122.33, 47.61], status: 'Active', cargo: '0 ASNs' },

  // Ports
  { 
    id: 'P-001', 
    type: 'port', 
    name: 'Shenzhen Port', 
    location: 'Shenzhen, China', 
    coordinates: [113.88, 22.54], 
    status: 'Active',
    portCode: 'CNSZX',
    portType: 'origin',
    cargo: 'Origin Port'
  },
  { 
    id: 'P-002', 
    type: 'port', 
    name: 'Shanghai Port', 
    location: 'Shanghai, China', 
    coordinates: [121.47, 31.23], 
    status: 'Active',
    portCode: 'CNSGH',
    portType: 'origin',
    cargo: 'Origin Port'
  },
  { 
    id: 'P-003', 
    type: 'port', 
    name: 'Hong Kong Port', 
    location: 'Hong Kong', 
    coordinates: [114.17, 22.32], 
    status: 'Active',
    portCode: 'HKHKG',
    portType: 'transit',
    cargo: 'Transit Port'
  },
  { 
    id: 'P-004', 
    type: 'port', 
    name: 'Singapore Port', 
    location: 'Singapore', 
    coordinates: [103.85, 1.29], 
    status: 'Active',
    portCode: 'SGSIN',
    portType: 'transit',
    cargo: 'Transit Port'
  },
  { 
    id: 'P-005', 
    type: 'port', 
    name: 'Tokyo Port', 
    location: 'Tokyo, Japan', 
    coordinates: [139.77, 35.65], 
    status: 'Active',
    portCode: 'JPTYO',
    portType: 'transit',
    cargo: 'Transit Port'
  },
  { 
    id: 'P-006', 
    type: 'port', 
    name: 'Los Angeles Port', 
    location: 'Los Angeles, USA', 
    coordinates: [-118.24, 33.74], 
    status: 'Active',
    portCode: 'USALAX',
    portType: 'destination',
    cargo: 'Destination Port'
  },
  { 
    id: 'P-007', 
    type: 'port', 
    name: 'New York Port', 
    location: 'New York, USA', 
    coordinates: [-74.0, 40.7], 
    status: 'Active',
    portCode: 'USNYC',
    portType: 'destination',
    cargo: 'Destination Port'
  },
]

interface LocationViewProps {
  showCostView?: boolean
  onCostViewChange?: (show: boolean) => void
  showExceptionView?: boolean
  onExceptionViewChange?: (show: boolean) => void
}

export function LocationView({ 
  showCostView = false, 
  onCostViewChange,
  showExceptionView = false,
  onExceptionViewChange 
}: LocationViewProps = {}) {
  const [viewMode, setViewMode] = useState<ViewMode>('map')
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null)
  const [filterType, setFilterType] = useState<'all' | 'ship' | 'plane' | 'warehouse' | 'port'>('all')
  const [tooltipContent, setTooltipContent] = useState('')
  const [selectedExceptionId, setSelectedExceptionId] = useState<string | null>(null)
  const availableViews: ViewMode[] = ['map', 'list'] // Location 支持 map 和 list

  // 处理搜索框中的Shipment选择
  const handleShipmentSelect = (shipmentId: string) => {
    // 找到对应的shipment并高亮显示
    const shipment = mockShipments.find(s => s.id === shipmentId)
    if (shipment) {
      // 可以根据shipment信息定位到对应的asset
      const asset = assets.find(a => a.shipmentIds?.includes(shipmentId))
      if (asset) {
        setSelectedAsset(asset)
      }
    }
  }

  // 处理搜索框中的PO选择
  const handlePOSelect = (poId: string) => {
    // PO选择可以跳转到PO详情页或高亮相关shipment
    const po = mockPOs.find(p => p.id === poId)
    if (po) {
      // 找到关联的shipment
      const shipment = mockShipments.find(s => s.poNumbers?.includes(po.poNumber))
      if (shipment) {
        handleShipmentSelect(shipment.id)
      }
    }
  }

  // 处理搜索框中的Sales Order选择
  const handleSalesOrderSelect = (orderId: string) => {
    // Sales Order选择可以跳转到Marketplace页面
    // 这里可以根据需要实现相关逻辑
  }

  const filteredAssets = filterType === 'all' 
    ? assets 
    : assets.filter(a => a.type === filterType)

  const getIcon = (type: string) => {
    switch(type) {
      case 'ship': return Ship
      case 'plane': return Plane
      case 'warehouse': return Warehouse
      case 'port': return Anchor
      default: return MapPin
    }
  }

  // 根据仓库ID获取库存价值
  const getWarehouseCost = (warehouseId: string): number => {
    const warehouse = mockWarehouseInventory.find(wh => wh.warehouseId === warehouseId)
    return warehouse?.totalInventoryValue || 0
  }

  // 根据成本等级返回颜色
  const getCostColor = (cost: number): string => {
    if (cost < 150000) return '#10b981' // green - 低成本
    if (cost < 300000) return '#eab308' // yellow - 中等成本
    if (cost < 500000) return '#f97316' // orange - 较高成本
    return '#ef4444' // red - 高成本
  }

  const getColor = (type: string, assetId?: string) => {
    // 如果是成本视图且是仓库，根据成本返回颜色
    if (showCostView && type === 'warehouse' && assetId) {
      const cost = getWarehouseCost(assetId)
      return getCostColor(cost)
    }
    
    // 默认颜色
    switch(type) {
      case 'ship': return '#3b82f6' // blue
      case 'plane': return '#8b5cf6' // purple
      case 'warehouse': return '#10b981' // green
      case 'port': return '#f59e0b' // amber/orange
      default: return '#6b7280'
    }
  }

  const stats = {
    ships: assets.filter(a => a.type === 'ship').length,
    planes: assets.filter(a => a.type === 'plane').length,
    warehouses: assets.filter(a => a.type === 'warehouse').length,
    ports: assets.filter(a => a.type === 'port').length
  }

  // 获取异常数据
  const exceptions = getCriticalExceptions()

  // 获取异常在地图上的坐标
  const getExceptionCoordinates = (exception: ExceptionRecord): [number, number] | null => {
    if (exception.referenceType === 'SHIPMENT' || exception.referenceType === 'CONTAINER') {
      const shipment = mockShipments.find(s => 
        s.shipmentNumber === exception.referenceId || 
        s.containerNo === exception.referenceId ||
        s.id === exception.referenceId
      )
      
      if (shipment) {
        // 根据异常类型返回不同的位置
        if (exception.exceptionType === 'CUSTOMS_DELAY' || exception.exceptionType === 'CUSTOMS_HOLD') {
          // 海关异常显示在目的港
          const destCity = shipment.route.destination.split(',')[0]
          if (destCity.includes('Los Angeles')) return [-118.24, 33.74]
          if (destCity.includes('New York')) return [-74.0, 40.7]
          if (destCity.includes('Seattle')) return [-122.33, 47.61]
        }
        
        // 其他异常显示在起运港
        const originCity = shipment.route.origin.split(',')[0]
        if (originCity.includes('Shanghai')) return [121.47, 31.23]
        if (originCity.includes('Shenzhen') || originCity.includes('Yantian')) return [114.06, 22.54]
        if (originCity.includes('Hong Kong')) return [114.17, 22.32]
        if (originCity.includes('Singapore')) return [103.85, 1.29]
      }
    }
    return null
  }

  // 获取异常严重程度的颜色
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return '#ef4444' // red
      case 'High': return '#f97316'     // orange
      case 'Medium': return '#eab308'   // yellow
      case 'Low': return '#3b82f6'      // blue
      default: return '#6b7280'
    }
  }

  return (
    <div className="h-full flex">
      {/* Left Sidebar - View Switcher */}
      <ViewSwitcher
        currentView={viewMode}
        availableViews={availableViews}
        onViewChange={setViewMode}
      />

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {viewMode === 'map' && (
          <div className="flex-1 relative bg-gradient-to-br from-blue-50 to-slate-100">
        {/* Unified Search Bar - Overlay */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-3xl px-4">
          <UnifiedSearch 
            onShipmentSelect={handleShipmentSelect}
            onPOSelect={handlePOSelect}
            onSalesOrderSelect={handleSalesOrderSelect}
          />
        </div>

        {/* Inventory Cost Panel */}
        {showCostView && (
          <div className="absolute top-4 right-4 z-10 w-80">
            <InventoryCostPanel 
              warehouseInventory={mockWarehouseInventory}
              inTransitInventory={mockInTransitInventory}
              onClose={() => onCostViewChange?.(false)}
            />
          </div>
        )}

        {/* Exception Detail Card */}
        {showExceptionView && selectedExceptionId && (() => {
          const exception = exceptions.find(e => e.exceptionId === selectedExceptionId)
          if (!exception) return null

          return (
            <Card className="absolute top-20 left-4 z-20 w-96 shadow-2xl max-h-[calc(100vh-200px)] overflow-y-auto">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">{exception.title}</h3>
                      <p className="text-xs text-gray-600">{exception.exceptionId}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedExceptionId(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>

                {/* Severity and Status */}
                <div className="flex gap-2 mb-3">
                  <Badge className={`text-xs ${
                    exception.severity === 'Critical' ? 'bg-red-600 text-white' :
                    exception.severity === 'High' ? 'bg-orange-600 text-white' :
                    exception.severity === 'Medium' ? 'bg-yellow-600 text-white' :
                    'bg-blue-600 text-white'
                  }`}>
                    {exception.severity}
                  </Badge>
                  <Badge className={`text-xs ${
                    exception.status === 'Open' ? 'bg-orange-100 text-orange-700' :
                    exception.status === 'In_Progress' ? 'bg-blue-100 text-blue-700' :
                    exception.status === 'Resolved' ? 'bg-green-100 text-green-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {exception.status.replace('_', ' ')}
                  </Badge>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-700 mb-3">{exception.description}</p>

                {/* Details */}
                <div className="space-y-2 text-xs mb-3 pb-3 border-b border-gray-200">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium text-gray-900">{exception.exceptionType.replace(/_/g, ' ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Reference:</span>
                    <span className="font-medium text-gray-900">{exception.referenceType}: {exception.referenceId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Detected:</span>
                    <span className="font-medium text-gray-900">{new Date(exception.detectedAt).toLocaleDateString()}</span>
                  </div>
                  {exception.assignedTo && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Assigned to:</span>
                      <span className="font-medium text-gray-900">{exception.assignedTo}</span>
                    </div>
                  )}
                </div>

                {/* Impact */}
                {exception.impact && (
                  <div className="bg-red-50 rounded-lg p-3 mb-3">
                    <h4 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                      <AlertTriangle className="w-3 h-3 mr-1 text-red-600" />
                      Impact
                    </h4>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Type:</span>
                        <span className="font-medium text-gray-900">{exception.impact.impactType}</span>
                      </div>
                      {exception.impact.estimatedDelay !== undefined && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Delay:</span>
                          <span className="font-semibold text-orange-600">{exception.impact.estimatedDelay} days</span>
                        </div>
                      )}
                      {exception.impact.estimatedCost !== undefined && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Cost:</span>
                          <span className="font-semibold text-red-600">${exception.impact.estimatedCost.toLocaleString()}</span>
                        </div>
                      )}
                      {exception.impact.stockOutRisk !== undefined && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Stock Out Risk:</span>
                          <span className={`font-semibold ${
                            exception.impact.stockOutRisk >= 80 ? 'text-red-600' :
                            exception.impact.stockOutRisk >= 50 ? 'text-orange-600' :
                            'text-yellow-600'
                          }`}>
                            {exception.impact.stockOutRisk}%
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Notes */}
                {exception.notes && exception.notes.length > 0 && (
                  <div className="bg-gray-50 rounded-lg p-3">
                    <h4 className="text-xs font-semibold text-gray-900 mb-2">Recent Updates</h4>
                    <div className="space-y-1">
                      {exception.notes.map((note, idx) => (
                        <div key={idx} className="text-xs text-gray-600 flex items-start">
                          <span className="mr-2">•</span>
                          <span>{note}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* View Full Details Button */}
                <Link 
                  to="/exceptions"
                  className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                >
                  View All Exceptions
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </CardContent>
            </Card>
          )
        })()}

        {/* Exception Stats Panel */}
        {showExceptionView && (
          <div className="absolute top-4 right-4 z-10 w-80">
            <Card className="shadow-xl border-2 border-red-100">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <h3 className="text-sm font-bold text-gray-900">Exception Summary</h3>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Total Exceptions:</span>
                    <span className="font-bold text-red-600">{exceptions.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Critical:</span>
                    <span className="font-semibold text-red-600">
                      {exceptions.filter(e => e.severity === 'Critical').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">High:</span>
                    <span className="font-semibold text-orange-600">
                      {exceptions.filter(e => e.severity === 'High').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Medium:</span>
                    <span className="font-semibold text-yellow-600">
                      {exceptions.filter(e => e.severity === 'Medium').length}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="text-xs font-medium text-gray-600 mb-2">Legend</div>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <span className="text-gray-600">Critical</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                      <span className="text-gray-600">High</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <span className="text-gray-600">Medium</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span className="text-gray-600">Low</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Filter Controls */}
        {!showCostView && !showExceptionView && (
          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <button
              onClick={() => setFilterType(filterType === 'ship' ? 'all' : 'ship')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md transition-all ${
                filterType === 'ship' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Ship className="w-4 h-4" />
              <span className="text-sm font-medium">{stats.ships}</span>
            </button>
            <button
              onClick={() => setFilterType(filterType === 'plane' ? 'all' : 'plane')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md transition-all ${
                filterType === 'plane' 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Plane className="w-4 h-4" />
              <span className="text-sm font-medium">{stats.planes}</span>
            </button>
            <button
              onClick={() => setFilterType(filterType === 'warehouse' ? 'all' : 'warehouse')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md transition-all ${
                filterType === 'warehouse' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Warehouse className="w-4 h-4" />
              <span className="text-sm font-medium">{stats.warehouses}</span>
            </button>
            <button
              onClick={() => setFilterType(filterType === 'port' ? 'all' : 'port')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md transition-all ${
                filterType === 'port' 
                  ? 'bg-amber-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Anchor className="w-4 h-4" />
              <span className="text-sm font-medium">{stats.ports}</span>
            </button>
          </div>
        )}

        {/* Asset Details Card */}
        {selectedAsset && (() => {
          // Get related shipments or ASNs
          const relatedShipments = selectedAsset.shipmentIds 
            ? mockShipments.filter(s => selectedAsset.shipmentIds?.includes(s.id))
            : []
          const relatedASNs = selectedAsset.asnIds
            ? mockASNs.filter(a => selectedAsset.asnIds?.includes(a.id))
            : []
          
          // For ports: find shipments that pass through this port
          const portShipments = selectedAsset.type === 'port' && selectedAsset.portCode
            ? mockShipments.filter(s => s.ports?.some(p => p.code === selectedAsset.portCode))
            : []
          
          return (
            <Card className="absolute top-4 left-4 z-20 w-80 shadow-2xl max-h-[80vh] overflow-hidden flex flex-col">
              <CardContent className="p-4 flex flex-col overflow-hidden">
                {/* Header */}
                <div className="flex items-start justify-between mb-3 flex-shrink-0">
                  <div className="flex items-center gap-3">
                    {React.createElement(getIcon(selectedAsset.type), {
                      className: `w-6 h-6`,
                      style: { color: getColor(selectedAsset.type) }
                    })}
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">{selectedAsset.name}</h3>
                      <p className="text-xs text-gray-600">{selectedAsset.id}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedAsset(null)}
                    className="text-gray-400 hover:text-gray-600 flex-shrink-0"
                  >
                    ✕
                  </button>
                </div>

                {/* Basic Info */}
                <div className="space-y-2 text-xs mb-3 flex-shrink-0">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium text-gray-900 capitalize">{selectedAsset.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-medium text-gray-900">{selectedAsset.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-medium text-green-600">{selectedAsset.status}</span>
                  </div>
                  {selectedAsset.voyage && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Voyage:</span>
                      <span className="font-medium text-gray-900">{selectedAsset.voyage}</span>
                    </div>
                  )}
                  {selectedAsset.portType && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Port Type:</span>
                      <span className={`font-medium capitalize ${
                        selectedAsset.portType === 'origin' ? 'text-blue-600' :
                        selectedAsset.portType === 'transit' ? 'text-amber-600' :
                        'text-green-600'
                      }`}>
                        {selectedAsset.portType}
                      </span>
                    </div>
                  )}
                  {selectedAsset.portCode && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Port Code:</span>
                      <span className="font-mono text-xs font-medium text-gray-900">{selectedAsset.portCode}</span>
                    </div>
                  )}
                  {selectedAsset.cargo && !selectedAsset.portCode && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cargo:</span>
                      <span className="font-medium text-gray-900">{selectedAsset.cargo}</span>
                    </div>
                  )}
                </div>

                {/* Shipments List (for ships/planes) */}
                {relatedShipments.length > 0 && (
                  <div className="border-t pt-3 flex-1 overflow-y-auto">
                    <div className="flex items-center gap-2 mb-2 flex-shrink-0">
                      <Package className="w-4 h-4 text-blue-600" />
                      <h4 className="text-xs font-bold text-gray-900">
                        Shipments ({relatedShipments.length})
                      </h4>
                    </div>
                    <div className="space-y-2">
                      {relatedShipments.map((shipment) => (
                        <Link
                          key={shipment.id}
                          to={`/shipments/${shipment.id}`}
                          className="block bg-gray-50 rounded-lg p-2 hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-1">
                            <span className="text-xs font-semibold text-gray-900">
                              {shipment.shipmentNumber}
                            </span>
                            <ExternalLink className="w-3 h-3 text-gray-400" />
                          </div>
                          <div className="text-xs space-y-0.5">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Container:</span>
                              <span className="font-mono text-gray-800">{shipment.containerNo}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Status:</span>
                              <span className={`font-medium ${
                                shipment.isDelayed ? 'text-red-600' : 'text-blue-600'
                              }`}>
                                {shipment.currentStatus}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Route:</span>
                              <span className="text-gray-800 text-[10px]">
                                {shipment.route.origin.split(',')[0]} → {shipment.route.destination.split(',')[0]}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">PO:</span>
                              <span className="text-gray-800">{shipment.poNumbers.join(', ')}</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Warehouse Cost Information */}
                {selectedAsset.type === 'warehouse' && showCostView && (() => {
                  const whInventory = mockWarehouseInventory.find(wh => wh.warehouseId === selectedAsset.id)
                  if (!whInventory) return null
                  
                  return (
                    <div className="border-t pt-3 space-y-2">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-purple-600" />
                        <h4 className="text-xs font-bold text-gray-900">Inventory Cost</h4>
                      </div>
                      
                      {/* Total Value */}
                      <div className="bg-purple-50 rounded-lg p-2">
                        <div className="text-lg font-bold text-purple-600">
                          ${(whInventory.totalInventoryValue / 1000).toFixed(0)}K
                        </div>
                        <div className="text-xs text-gray-600">Total Inventory Value</div>
                      </div>

                      {/* Cost Breakdown */}
                      <div className="space-y-1 text-xs">
                        <div className="font-semibold text-gray-700">Cost Breakdown:</div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Holding Cost:</span>
                          <span className="font-medium text-gray-900">${(whInventory.costBreakdown.holdingCost / 1000).toFixed(1)}K</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Storage Cost:</span>
                          <span className="font-medium text-gray-900">${(whInventory.costBreakdown.storageCost / 1000).toFixed(1)}K</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Handling Cost:</span>
                          <span className="font-medium text-gray-900">${(whInventory.costBreakdown.handlingCost / 1000).toFixed(1)}K</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Insurance:</span>
                          <span className="font-medium text-gray-900">${(whInventory.costBreakdown.insuranceCost / 1000).toFixed(1)}K</span>
                        </div>
                      </div>

                      {/* Stock Details */}
                      <div className="space-y-1 text-xs">
                        <div className="font-semibold text-gray-700">Stock Composition:</div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">FBA Stock:</span>
                          <span className="font-medium text-gray-900">{whInventory.stockDetails.fbaStock.toLocaleString()} units</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">FBM Stock:</span>
                          <span className="font-medium text-gray-900">{whInventory.stockDetails.fbmStock.toLocaleString()} units</span>
                        </div>
                      </div>

                      {/* Risk Metrics */}
                      <div className="bg-amber-50 rounded-lg p-2 space-y-1 text-xs">
                        <div className="flex items-center gap-1 font-semibold text-gray-700">
                          <AlertTriangle className="w-3 h-3" />
                          Risk Indicators:
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Days of Supply:</span>
                          <span className="font-medium text-gray-900">{whInventory.riskMetrics.daysOfSupply} days</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Slow-moving SKUs:</span>
                          <span className="font-medium text-orange-600">{whInventory.riskMetrics.slowMovingSKUs} (${(whInventory.riskMetrics.slowMovingValue / 1000).toFixed(0)}K)</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Overstock Risk:</span>
                          <span className={`font-semibold ${
                            whInventory.riskMetrics.overstockRisk === 'High' ? 'text-red-600' :
                            whInventory.riskMetrics.overstockRisk === 'Medium' ? 'text-orange-600' :
                            'text-green-600'
                          }`}>
                            {whInventory.riskMetrics.overstockRisk}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                })()}

                {/* ASNs List (for warehouses) */}
                {relatedASNs.length > 0 && (
                  <div className="border-t pt-3 flex-1 overflow-y-auto">
                    <div className="flex items-center gap-2 mb-2 flex-shrink-0">
                      <Package className="w-4 h-4 text-green-600" />
                      <h4 className="text-xs font-bold text-gray-900">
                        ASNs ({relatedASNs.length})
                      </h4>
                    </div>
                    <div className="space-y-2">
                      {relatedASNs.map((asn) => (
                        <div
                          key={asn.id}
                          className="bg-gray-50 rounded-lg p-2"
                        >
                          <div className="flex items-start justify-between mb-1">
                            <span className="text-xs font-semibold text-gray-900">
                              {asn.asnNumber}
                            </span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                              asn.status === 'Completed' ? 'bg-green-100 text-green-700' :
                              asn.status === 'Receiving' ? 'bg-blue-100 text-blue-700' :
                              asn.status === 'In Transit' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {asn.status}
                            </span>
                          </div>
                          <div className="text-xs space-y-0.5">
                            <div className="flex justify-between">
                              <span className="text-gray-600">PO:</span>
                              <span className="text-gray-800">{asn.poNumber}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Expected:</span>
                              <span className="text-gray-800">
                                {new Date(asn.expectedDate).toLocaleDateString()}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Qty:</span>
                              <span className="text-gray-800">
                                {asn.receivedQuantity} / {asn.quantity} units
                              </span>
                            </div>
                            {asn.receivedQuantity > 0 && (
                              <div className="mt-1">
                                <div className="w-full bg-gray-200 rounded-full h-1.5">
                                  <div 
                                    className="bg-green-500 h-1.5 rounded-full"
                                    style={{ width: `${(asn.receivedQuantity / asn.quantity) * 100}%` }}
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Port Shipments List (for ports) */}
                {portShipments.length > 0 && (
                  <div className="border-t pt-3 flex-1 overflow-y-auto">
                    <div className="flex items-center gap-2 mb-2 flex-shrink-0">
                      <Package className="w-4 h-4 text-amber-600" />
                      <h4 className="text-xs font-bold text-gray-900">
                        Shipments via Port ({portShipments.length})
                      </h4>
                    </div>
                    <div className="space-y-2">
                      {portShipments.map((shipment) => (
                        <Link
                          key={shipment.id}
                          to={`/shipments/${shipment.id}`}
                          className="block bg-gray-50 rounded-lg p-2 hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-1">
                            <span className="text-xs font-semibold text-gray-900">
                              {shipment.shipmentNumber}
                            </span>
                            <ExternalLink className="w-3 h-3 text-gray-400" />
                          </div>
                          <div className="text-xs space-y-0.5">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Container:</span>
                              <span className="font-mono text-gray-800">{shipment.containerNo}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">BL No:</span>
                              <span className="font-mono text-[10px] text-gray-800">{shipment.blNo}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Vessel:</span>
                              <span className="text-gray-800 text-[10px]">{shipment.vessel}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Status:</span>
                              <span className={`font-medium ${
                                shipment.isDelayed ? 'text-red-600' : 'text-blue-600'
                              }`}>
                                {shipment.currentStatus}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Route:</span>
                              <span className="text-gray-800 text-[10px]">
                                {shipment.route.origin.split(',')[0]} → {shipment.route.destination.split(',')[0]}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">PO:</span>
                              <span className="text-gray-800">{shipment.poNumbers.join(', ')}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">ETA:</span>
                              <span className="text-gray-800">
                                {new Date(shipment.route.eta).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* No Data Message */}
                {relatedShipments.length === 0 && relatedASNs.length === 0 && portShipments.length === 0 && selectedAsset.type !== 'plane' && (
                  <div className="border-t pt-3 text-center text-xs text-gray-500">
                    No {selectedAsset.type === 'warehouse' ? 'ASNs' : selectedAsset.type === 'port' ? 'shipments' : 'shipments'} currently associated
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })()}

        {/* Tooltip */}
        {tooltipContent && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 bg-gray-900 text-white px-3 py-2 rounded-md text-xs shadow-lg">
            {tooltipContent}
          </div>
        )}

        {/* Map */}
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            scale: 150,
            center: [20, 20]
          }}
          className="w-full h-full"
        >
          <ZoomableGroup>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#E5E7EB"
                    stroke="#D1D5DB"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: 'none' },
                      hover: { fill: '#D1D5DB', outline: 'none' },
                      pressed: { outline: 'none' },
                    }}
                  />
                ))
              }
            </Geographies>

            {/* Asset Markers */}
            {filteredAssets.map((asset) => {
              const color = getColor(asset.type, asset.id)
              return (
                <Marker
                  key={asset.id}
                  coordinates={asset.coordinates}
                  onClick={() => setSelectedAsset(asset)}
                  onMouseEnter={() => setTooltipContent(`${asset.name} - ${asset.location}`)}
                  onMouseLeave={() => setTooltipContent('')}
                >
                  <g transform="translate(-12, -12)">
                    {/* Pulsing ring for moving assets */}
                    {(asset.type === 'ship' || asset.type === 'plane') && (
                      <circle r="8" fill={color} opacity={0.3}>
                        <animate
                          attributeName="r"
                          from="8"
                          to="16"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.6"
                          to="0"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                  
                  {/* Main marker */}
                  <circle
                    r={asset.type === 'warehouse' || asset.type === 'port' ? '9' : '6'}
                    fill={color}
                    stroke="white"
                    strokeWidth="2"
                    style={{ cursor: 'pointer' }}
                  />
                  
                  {/* Icon */}
                  <text
                    textAnchor="middle"
                    y="4"
                    fontSize="10"
                    fill="white"
                    fontWeight="bold"
                  >
                    {asset.type === 'ship' ? '🚢' : 
                     asset.type === 'plane' ? '✈️' : 
                     asset.type === 'port' ? '⚓' :
                     '🏭'}
                  </text>
                </g>
              </Marker>
              )
            })}

            {/* Exception Markers */}
            {showExceptionView && exceptions.map((exception) => {
              const coords = getExceptionCoordinates(exception)
              if (!coords) return null

              const color = getSeverityColor(exception.severity)
              const isSelected = selectedExceptionId === exception.exceptionId

              return (
                <Marker
                  key={exception.exceptionId}
                  coordinates={coords}
                  onClick={() => setSelectedExceptionId(exception.exceptionId)}
                  onMouseEnter={() => setTooltipContent(`${exception.title} (${exception.severity})`)}
                  onMouseLeave={() => setTooltipContent('')}
                >
                  <g transform="translate(-10, -10)">
                    {/* Pulsing ring for critical exceptions */}
                    {exception.severity === 'Critical' && (
                      <circle r="8" fill={color} opacity={0.3}>
                        <animate
                          attributeName="r"
                          from="8"
                          to="16"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.6"
                          to="0"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                    
                    {/* Main marker */}
                    <circle
                      r="8"
                      fill={color}
                      stroke={isSelected ? '#8b5cf6' : 'white'}
                      strokeWidth={isSelected ? '3' : '2'}
                      style={{ cursor: 'pointer' }}
                    />
                    
                    {/* Alert icon */}
                    <text
                      textAnchor="middle"
                      y="4"
                      fontSize="12"
                      fill="white"
                      fontWeight="bold"
                    >
                      ⚠️
                    </text>
                  </g>
                </Marker>
              )
            })}
          </ZoomableGroup>
        </ComposableMap>
          </div>
        )}
        
        {viewMode === 'list' && (
          <div className="flex-1 overflow-auto p-6">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Location List</h2>
              <p className="text-sm text-gray-600">View all assets in a list format</p>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex gap-2 mb-4">
              {(['all', 'ship', 'plane', 'warehouse', 'port'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterType === type
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}
                  <span className="ml-2 text-xs opacity-75">
                    ({type === 'all' ? assets.length : assets.filter(a => a.type === type).length})
                  </span>
                </button>
              ))}
            </div>

            {/* Assets List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredAssets.map((asset) => {
                const Icon = getIcon(asset.type)
                const color = getColor(asset.type, asset.id)
                return (
                  <Card
                    key={asset.id}
                    className="hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => {
                      setSelectedAsset(asset)
                      setViewMode('map')
                    }}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0">
                          <Icon className="w-6 h-6" style={{ color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-bold text-gray-900 mb-1 truncate">{asset.name}</h3>
                          <p className="text-xs text-gray-600 mb-2">{asset.id}</p>
                          <div className="space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Type:</span>
                              <span className="font-medium text-gray-900 capitalize">{asset.type}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Location:</span>
                              <span className="font-medium text-gray-900 truncate ml-2">{asset.location}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Status:</span>
                              <span className="font-medium text-green-600">{asset.status}</span>
                            </div>
                            {asset.cargo && (
                              <div className="flex justify-between">
                                <span className="text-gray-600">Cargo:</span>
                                <span className="font-medium text-gray-900">{asset.cargo}</span>
                              </div>
                            )}
                            {asset.voyage && (
                              <div className="flex justify-between">
                                <span className="text-gray-600">Voyage:</span>
                                <span className="font-medium text-gray-900">{asset.voyage}</span>
                              </div>
                            )}
                            {asset.portCode && (
                              <div className="flex justify-between">
                                <span className="text-gray-600">Port Code:</span>
                                <span className="font-mono text-xs font-medium text-gray-900">{asset.portCode}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

