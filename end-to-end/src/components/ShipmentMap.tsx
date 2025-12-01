import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ComposableMap, Geographies, Geography, Line, Marker, ZoomableGroup } from 'react-simple-maps'
import { Ship, MapPin, Search, X, Package, Calendar, AlertCircle, FileText, ExternalLink, ShoppingCart, DollarSign, Truck } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Link } from 'react-router-dom'
import { UnifiedSearch } from '@/components/UnifiedSearch'
import { mockShipments, mockPOs, mockInTransitInventory, mockWarehouseInventory } from '@/data/mockData'
import { mockSalesOrders, getCriticalExceptions } from '@/data/mockDataExtended'
import { getAllPOsExtended, getPOExtended } from '@/data/mockPOExtended'
import { mockLTLFTLShipments, mockLastMileDeliveries } from '@/data/mockOutbound'
import { InventoryCostPanel } from '@/components/InventoryCostPanel'
import { ExceptionPanel } from '@/components/ExceptionPanel'
import { POPanel } from '@/components/POPanel'
import { SalesOrderPanel } from '@/components/SalesOrderPanel'
import type { LTLFTLShipment, LastMileDelivery } from '@/types/outbound'
import type { PO } from '@/types'
import type { SalesOrder, ExceptionRecord } from '@/types/scope1'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

interface Port {
  name: string
  coordinates: [number, number]
  type?: 'origin' | 'destination' | 'transit'
}

interface Route {
  id: string
  from: [number, number]
  to: [number, number]
  status: 'active' | 'completed' | 'delayed'
  shipmentNumber: string
}

interface TimelineEvent {
  date: string
  event: string
  location: string
  completed: boolean
}

interface ShipmentDetail {
  id: string
  title: string
  status: string
  from: { name: string, address: string, coordinates: [number, number] }
  to: { name: string, address: string, coordinates: [number, number] }
  departed: string
  eta: string
  carrier: string
  forwarder: string
  mbl: string
  hbl: string
  mode: string
  service: string
  containers: string[]
  pos: string[]
  progress: number
  timeline: TimelineEvent[]
  cargoValue?: number // 货值
}

// Mock shipment details
const shipmentDetails: Record<string, ShipmentDetail> = {
  'SHIP-2024-001': {
    id: 'SHIP-2024-001',
    title: 'Ceramic Plates and Bowls Set',
    status: 'In Transit to Port of Arrival',
    from: { 
      name: 'Yantian', 
      address: 'Home Goods Factory, Yantian District, Shenzhen, China',
      coordinates: [114.47, 22.59] 
    },
    to: { 
      name: 'Los Angeles', 
      address: 'Home Goods Warehouse, 1234 Harbor Blvd, Los Angeles, CA 90731',
      coordinates: [-118.24, 33.74] 
    },
    departed: 'Aug 11, 2025 PST',
    eta: 'Apr 4, 2025 PST',
    carrier: 'Hapag-Lloyd',
    forwarder: 'Flexport Inc.',
    mbl: 'MSCU123456789',
    hbl: 'FWDHBL987654321',
    mode: 'Ocean FCL',
    service: "Buyer's consolidation",
    containers: ['CONT6671893', 'CONT6645665', 'CONT6645665'],
    pos: ['PO-3R34D', 'PO-3458A', 'PO-4568E'],
    progress: 60,
    cargoValue: 125000, // 货值
    timeline: [
      { date: 'Aug 10, 2025', event: 'Cargo delivered to port', location: 'Yantian, China', completed: true },
      { date: 'Aug 11, 2025', event: 'Departed from origin port', location: 'Yantian Port', completed: true },
      { date: 'Aug 15, 2025', event: 'Vessel departed', location: 'Yantian Port', completed: true },
      { date: 'Sept 20, 2025', event: 'In Transit', location: 'Pacific Ocean', completed: true },
      { date: 'Apr 2, 2025', event: 'Arrival at destination port', location: 'Port of Los Angeles', completed: false },
      { date: 'Apr 3, 2025', event: 'Customs clearance', location: 'Los Angeles', completed: false },
      { date: 'Apr 4, 2025', event: 'Delivery to warehouse', location: 'Los Angeles, CA', completed: false },
    ]
  },
  'SHIP-2024-002': {
    id: 'SHIP-2024-002',
    title: 'Electronics Components',
    status: 'Customs Clearance',
    from: { 
      name: 'Shanghai', 
      address: 'Electronics Hub, Pudong District, Shanghai, China',
      coordinates: [121.47, 31.23] 
    },
    to: { 
      name: 'Los Angeles', 
      address: 'Electronics Warehouse, 5678 Tech Center Dr, Los Angeles, CA 90045',
      coordinates: [-118.24, 33.74] 
    },
    departed: 'Nov 16, 2024',
    eta: 'Nov 20, 2024',
    carrier: 'MSC Mediterranean Shipping Company',
    forwarder: 'DHL Global Forwarding',
    mbl: 'MSCU987654321',
    hbl: 'DHLHBL123456789',
    mode: 'Ocean FCL',
    service: 'Standard Service',
    containers: ['CONT7781234'],
    pos: ['PO-1234A', 'PO-1234B'],
    progress: 85,
    timeline: [
      { date: 'Nov 15, 2024', event: 'Cargo ready at factory', location: 'Shanghai, China', completed: true },
      { date: 'Nov 16, 2024', event: 'Departed from origin', location: 'Shanghai Port', completed: true },
      { date: 'Nov 17, 2024', event: 'Vessel departed', location: 'Shanghai Port', completed: true },
      { date: 'Nov 18, 2024', event: 'Arrived at destination port', location: 'Port of Los Angeles', completed: true },
      { date: 'Nov 19, 2024', event: 'Customs clearance in progress', location: 'Los Angeles', completed: true },
      { date: 'Nov 20, 2024', event: 'Ready for delivery', location: 'Los Angeles, CA', completed: false },
    ]
  },
  'SHIP-2024-003': {
    id: 'SHIP-2024-003',
    title: 'Textile Products',
    status: 'In Transit',
    from: { 
      name: 'Shenzhen', 
      address: 'Textile Manufacturing Center, Shenzhen, Guangdong, China',
      coordinates: [114.06, 22.54] 
    },
    to: { 
      name: 'Seattle', 
      address: 'Distribution Center, 9012 Industrial Way, Seattle, WA 98134',
      coordinates: [-122.33, 47.61] 
    },
    departed: 'Nov 10, 2024',
    eta: 'Nov 25, 2024',
    carrier: 'COSCO Shipping Lines',
    forwarder: 'C.H. Robinson',
    mbl: 'COSU456789123',
    hbl: 'CHRHBL789456123',
    mode: 'Ocean FCL',
    service: 'Express Service',
    containers: ['CONT8891234', 'CONT8891235'],
    pos: ['PO-5678X', 'PO-5678Y', 'PO-5678Z'],
    progress: 45,
    timeline: [
      { date: 'Nov 9, 2024', event: 'Container loaded', location: 'Shenzhen, China', completed: true },
      { date: 'Nov 10, 2024', event: 'Departed from origin port', location: 'Shenzhen Port', completed: true },
      { date: 'Nov 12, 2024', event: 'In Transit', location: 'Pacific Ocean', completed: true },
      { date: 'Nov 23, 2024', event: 'Expected arrival at port', location: 'Port of Seattle', completed: false },
      { date: 'Nov 24, 2024', event: 'Customs clearance', location: 'Seattle', completed: false },
      { date: 'Nov 25, 2024', event: 'Final delivery', location: 'Seattle, WA', completed: false },
    ]
  },
  'SHIP-2024-004': {
    id: 'SHIP-2024-004',
    title: 'Furniture Shipment',
    status: 'Completed',
    from: { 
      name: 'Singapore', 
      address: 'Furniture Warehouse, Singapore',
      coordinates: [103.85, 1.29] 
    },
    to: { 
      name: 'Hamburg', 
      address: 'Distribution Hub, Hamburg, Germany',
      coordinates: [9.99, 53.55] 
    },
    departed: 'Oct 15, 2024',
    eta: 'Nov 10, 2024',
    carrier: 'Maersk Line',
    forwarder: 'Kuehne + Nagel',
    mbl: 'MAEU789123456',
    hbl: 'KNHBL456123789',
    mode: 'Ocean FCL',
    service: 'Standard Service',
    containers: ['CONT9991234'],
    pos: ['PO-9999A'],
    progress: 100,
    timeline: [
      { date: 'Oct 14, 2024', event: 'Container loaded', location: 'Singapore', completed: true },
      { date: 'Oct 15, 2024', event: 'Departed from origin', location: 'Singapore Port', completed: true },
      { date: 'Nov 8, 2024', event: 'Arrived at destination', location: 'Hamburg Port', completed: true },
      { date: 'Nov 9, 2024', event: 'Customs cleared', location: 'Hamburg', completed: true },
      { date: 'Nov 10, 2024', event: 'Delivered', location: 'Hamburg, Germany', completed: true },
    ]
  }
}

// Major ports data
const ports: Port[] = [
  { name: 'Shanghai', coordinates: [121.47, 31.23], type: 'origin' },
  { name: 'Shenzhen', coordinates: [114.06, 22.54], type: 'origin' },
  { name: 'Yantian', coordinates: [114.47, 22.59], type: 'origin' },
  { name: 'Singapore', coordinates: [103.85, 1.29], type: 'transit' },
  { name: 'Los Angeles', coordinates: [-118.24, 33.74], type: 'destination' },
  { name: 'Long Beach', coordinates: [-118.19, 33.77], type: 'destination' },
  { name: 'Seattle', coordinates: [-122.33, 47.61], type: 'destination' },
  { name: 'Rotterdam', coordinates: [4.48, 51.92], type: 'destination' },
  { name: 'Hamburg', coordinates: [9.99, 53.55], type: 'destination' },
  { name: 'Hong Kong', coordinates: [114.17, 22.32], type: 'origin' },
]

// Shipping routes
const routes: Route[] = [
  {
    id: '1',
    from: [121.47, 31.23], // Shanghai
    to: [-118.24, 33.74],  // Los Angeles
    status: 'active',
    shipmentNumber: 'SHIP-2024-001'
  },
  {
    id: '2',
    from: [114.06, 22.54], // Shenzhen
    to: [-122.33, 47.61],  // Seattle
    status: 'active',
    shipmentNumber: 'SHIP-2024-002'
  },
  {
    id: '3',
    from: [114.17, 22.32], // Hong Kong
    to: [4.48, 51.92],     // Rotterdam
    status: 'delayed',
    shipmentNumber: 'SHIP-2024-003'
  },
  {
    id: '4',
    from: [103.85, 1.29],  // Singapore
    to: [9.99, 53.55],     // Hamburg
    status: 'completed',
    shipmentNumber: 'SHIP-2024-004'
  },
]

type DetailType = 'shipment' | 'po' | 'sales' | 'ltlftl' | 'lastmile'

interface ShipmentMapProps {
  showCostView?: boolean
  onCostViewChange?: (show: boolean) => void
  showExceptionView?: boolean
  onExceptionViewChange?: (show: boolean) => void
  showPOView?: boolean
  onPOViewChange?: (show: boolean) => void
  selectedPOId?: string | null
  onPOSelect?: (poId: string | null) => void
  showExceptionSummaryView?: boolean
  onExceptionSummaryViewChange?: (show: boolean) => void
  incomingExceptionId?: string | null
  onExceptionSelect?: (exceptionId: string | null) => void
  showSalesOrderView?: boolean
  onSalesOrderViewChange?: (show: boolean) => void
  incomingSalesOrderId?: string | null
  onSalesOrderSelect?: (orderId: string | null) => void
  showLTLFTLView?: boolean
  onLTLFTLViewChange?: (show: boolean) => void
  incomingLTLFTLId?: string | null
  onLTLFTLSelect?: (shipmentId: string | null) => void
  showLastMileView?: boolean
  onLastMileViewChange?: (show: boolean) => void
  incomingLastMileId?: string | null
  onLastMileSelect?: (deliveryId: string | null) => void
}

export function ShipmentMap({ 
  showCostView = false, 
  onCostViewChange,
  showExceptionView = false,
  onExceptionViewChange,
  showPOView = false,
  onPOViewChange,
  selectedPOId = null,
  onPOSelect,
  showExceptionSummaryView = false,
  onExceptionSummaryViewChange,
  incomingExceptionId = null,
  onExceptionSelect,
  showSalesOrderView = false,
  onSalesOrderViewChange,
  incomingSalesOrderId = null,
  onSalesOrderSelect,
  showLTLFTLView = false,
  onLTLFTLViewChange,
  incomingLTLFTLId = null,
  onLTLFTLSelect,
  showLastMileView = false,
  onLastMileViewChange,
  incomingLastMileId = null,
  onLastMileSelect
}: ShipmentMapProps = {}) {
  const location = useLocation()
  const [tooltipContent, setTooltipContent] = useState('')
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null)
  const [selectedShipment, setSelectedShipment] = useState<ShipmentDetail | null>(null)
  const [selectedExceptionId, setSelectedExceptionId] = useState<string | null>(null)
  const [selectedPO, setSelectedPO] = useState<PO | null>(null)
  const [selectedSalesOrder, setSelectedSalesOrder] = useState<SalesOrder | null>(null)
  const [detailType, setDetailType] = useState<DetailType | null>(null)

  // 从location state读取viewPO，如果有则自动显示PO
  useEffect(() => {
    const viewPO = (location.state as any)?.viewPO
    if (viewPO) {
      handlePOSelect(viewPO)
      // 清除state，避免刷新后重复显示
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  // 监听selectedPOId的变化，自动显示PO
  useEffect(() => {
    if (selectedPOId) {
      handlePOSelect(selectedPOId)
      // 清除selectedPOId，避免重复触发
      if (onPOSelect) {
        onPOSelect(null)
      }
    }
  }, [selectedPOId])

  // 监听incomingExceptionId的变化，自动显示异常位置
  useEffect(() => {
    if (incomingExceptionId && onExceptionSelect) {
      // 设置选中的异常ID，触发地图上的异常标记显示
      setSelectedExceptionId(incomingExceptionId)
      // 清除incomingExceptionId，避免重复触发
      setTimeout(() => {
        onExceptionSelect(null)
      }, 100)
    }
  }, [incomingExceptionId, onExceptionSelect])

  // 监听incomingSalesOrderId的变化，自动显示Sales Order
  useEffect(() => {
    if (incomingSalesOrderId && onSalesOrderSelect) {
      handleSalesOrderSelect(incomingSalesOrderId)
      // 清除incomingSalesOrderId，避免重复触发
      setTimeout(() => {
        onSalesOrderSelect(null)
      }, 100)
    }
  }, [incomingSalesOrderId, onSalesOrderSelect])

  // 监听incomingLTLFTLId的变化，自动显示LTL/FTL
  useEffect(() => {
    if (incomingLTLFTLId && onLTLFTLSelect) {
      const shipment = mockLTLFTLShipments.find(s => s.id === incomingLTLFTLId)
      if (shipment) {
        handleClear()
        setSelectedLTLFTL(shipment)
        setDetailType('ltlftl')
      }
      setTimeout(() => {
        onLTLFTLSelect(null)
      }, 100)
    }
  }, [incomingLTLFTLId, onLTLFTLSelect])

  // 监听incomingLastMileId的变化，自动显示Last Mile
  useEffect(() => {
    if (incomingLastMileId && onLastMileSelect) {
      const delivery = mockLastMileDeliveries.find(d => d.id === incomingLastMileId)
      if (delivery) {
        handleClear()
        setSelectedLastMile(delivery)
        setDetailType('lastmile')
      }
      setTimeout(() => {
        onLastMileSelect(null)
      }, 100)
    }
  }, [incomingLastMileId, onLastMileSelect])

  const handleClear = () => {
    setSelectedShipment(null)
    setSelectedPO(null)
    setSelectedSalesOrder(null)
    setSelectedRoute(null)
    setDetailType(null)
    setSelectedExceptionId(null)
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
          return ports.find(p => p.type === 'destination')?.coordinates || null
        }
        
        // 其他异常显示在起运港
        return ports.find(p => p.type === 'origin')?.coordinates || null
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

  const getRouteColor = (status: string, isHighlighted: boolean = false) => {
    if (isHighlighted) return '#7c3aed' // purple highlight
    switch (status) {
      case 'active':
        return '#3b82f6' // blue
      case 'delayed':
        return '#ef4444' // red
      case 'completed':
        return '#10b981' // green
      default:
        return '#6b7280' // gray
    }
  }

  const getPortColor = (type?: string) => {
    switch (type) {
      case 'origin':
        return '#10b981' // green
      case 'destination':
        return '#3b82f6' // blue
      case 'transit':
        return '#f59e0b' // amber
      default:
        return '#6b7280' // gray
    }
  }

  // Calculate ship position along route based on progress
  const getShipPosition = (from: [number, number], to: [number, number], progress: number): [number, number] => {
    const ratio = progress / 100
    return [
      from[0] + (to[0] - from[0]) * ratio,
      from[1] + (to[1] - from[1]) * ratio
    ]
  }

  const handleShipmentSelect = (shipmentId: string) => {
    // 首先尝试直接通过 shipmentId 作为 key 查找
    let shipment = shipmentDetails[shipmentId]
    
    // 如果没找到，可能是 mockShipments 的 id (如 'ship-001')
    if (!shipment) {
      const shipmentData = mockShipments.find(s => s.id === shipmentId)
      if (shipmentData) {
        // 使用 shipmentNumber 作为 key 在 shipmentDetails 中查找
        shipment = shipmentDetails[shipmentData.shipmentNumber]
      }
    }
    
    // 最后尝试通过 shipmentNumber 模糊匹配
    if (!shipment) {
      shipment = Object.values(shipmentDetails).find(s => s.id === shipmentId)
    }
    
    if (shipment) {
      handleClear()
      setSelectedShipment(shipment)
      setSelectedRoute(shipment.id)
      setDetailType('shipment')
    } else {
      console.log('Shipment not found:', shipmentId)
    }
  }

  const handlePOSelect = (poId: string) => {
    // 优先使用扩展数据
    let po = getPOExtended(poId)
    if (!po) {
      po = mockPOs.find(p => p.id === poId || p.poNumber === poId) || undefined
    }
    if (po) {
      handleClear()
      setSelectedPO(po)
      setDetailType('po')
    } else {
      console.log('PO not found:', poId)
    }
  }

  const handleSalesOrderSelect = (orderId: string) => {
    const order = mockSalesOrders.find(o => o.id === orderId || o.orderNumber === orderId)
    if (order) {
      handleClear()
      setSelectedSalesOrder(order)
      setDetailType('sales')
    } else {
      console.log('Sales Order not found:', orderId)
    }
  }

  const handleItemSelect = (id: string, type: DetailType) => {
    switch (type) {
      case 'shipment':
        handleShipmentSelect(id)
        break
      case 'po':
        handlePOSelect(id)
        break
      case 'sales':
        handleSalesOrderSelect(id)
        break
    }
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-blue-50 to-slate-100 rounded-lg overflow-hidden shadow-lg border border-gray-200">
      {/* Unified Search Bar - Overlay */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-3xl px-4">
        <UnifiedSearch 
          onShipmentSelect={handleShipmentSelect}
          onPOSelect={handlePOSelect}
          onSalesOrderSelect={handleSalesOrderSelect}
        />
      </div>

      {/* Inventory Cost Panel - Right Top Corner */}
      {showCostView && (
        <div className="absolute top-4 right-4 z-20 w-80">
          <InventoryCostPanel 
            warehouseInventory={mockWarehouseInventory}
            inTransitInventory={mockInTransitInventory}
            onClose={() => onCostViewChange?.(false)}
          />
        </div>
      )}

      {/* Exception Panel - Right Top Corner */}
      {showExceptionView && (
        <div className="absolute top-4 right-4 z-20 w-80">
          <ExceptionPanel 
            exceptions={exceptions}
            onClose={() => onExceptionViewChange?.(false)}
            onExceptionClick={setSelectedExceptionId}
            selectedExceptionId={selectedExceptionId}
          />
        </div>
      )}

      {/* Shipment Details Card - Overlay */}
      {selectedShipment && (
        <Card className="absolute top-20 left-4 z-20 w-96 shadow-2xl max-h-[calc(100%-6rem)] overflow-y-auto">
          <CardContent className="p-4">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Ship className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-bold text-gray-900">{selectedShipment.id}</h3>
                </div>
                <p className="text-xs font-medium text-gray-700">{selectedShipment.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded">
                    {selectedShipment.mode}
                  </span>
                  <span className="text-xs text-gray-500">{selectedShipment.service}</span>
                </div>
              </div>
              <button
                onClick={handleClear}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {/* Status */}
            <div className="mb-3 pb-3 border-b border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-xs font-semibold text-gray-900">{selectedShipment.status}</span>
              </div>
              
              {/* Progress Bar */}
              <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-blue-600 transition-all duration-500"
                  style={{ width: `${selectedShipment.progress}%` }}
                >
                  <div className="absolute top-0 right-0 w-1 h-full bg-blue-400 animate-pulse"></div>
                </div>
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs text-gray-600">{selectedShipment.from.name}</span>
                <span className="text-xs font-medium text-blue-600">{selectedShipment.progress}%</span>
                <span className="text-xs text-gray-600">{selectedShipment.to.name}</span>
              </div>
            </div>

            {/* Cargo Value (if available) */}
            {selectedShipment.cargoValue && (
              <div className="mb-3 pb-3 border-b border-gray-200 bg-purple-50 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-purple-600" />
                    <span className="text-xs font-semibold text-gray-900">Cargo Value</span>
                  </div>
                  <span className="text-lg font-bold text-purple-600">
                    ${(selectedShipment.cargoValue / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  In-transit inventory capital
                </div>
              </div>
            )}

            {/* Shipping Details - Two columns */}
            <div className="grid grid-cols-2 gap-x-3 gap-y-2 mb-3 pb-3 border-b border-gray-200 text-xs">
              <div>
                <span className="text-gray-500 block mb-0.5">MBL#</span>
                <span className="font-mono text-gray-900 font-medium">{selectedShipment.mbl}</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-0.5">HBL#</span>
                <span className="font-mono text-gray-900 font-medium">{selectedShipment.hbl}</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-0.5">Carrier</span>
                <span className="text-gray-900 font-medium">{selectedShipment.carrier}</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-0.5">Forwarder</span>
                <span className="text-gray-900 font-medium">{selectedShipment.forwarder}</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-0.5">Departed</span>
                <span className="text-gray-900 font-medium">{selectedShipment.departed}</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-0.5">ETA</span>
                <span className="text-gray-900 font-medium">{selectedShipment.eta}</span>
              </div>
            </div>

            {/* Ship From */}
            <div className="mb-3 pb-3 border-b border-gray-200">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-green-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-gray-900 mb-0.5">Ship From</p>
                  <p className="text-xs text-gray-700">{selectedShipment.from.address}</p>
                </div>
              </div>
            </div>

            {/* Ship To */}
            <div className="mb-3 pb-3 border-b border-gray-200">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-gray-900 mb-0.5">Ship To</p>
                  <p className="text-xs text-gray-700">{selectedShipment.to.address}</p>
                </div>
              </div>
            </div>

            {/* Purchase Orders */}
            <div className="mb-3 pb-3 border-b border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-3.5 h-3.5 text-gray-600" />
                <span className="text-xs font-semibold text-gray-900">Purchase Orders ({selectedShipment.pos.length})</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedShipment.pos.map((po, idx) => (
                  <span key={idx} className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded font-mono">
                    {po}
                  </span>
                ))}
              </div>
            </div>

            {/* Containers */}
            <div className="mb-3 pb-3 border-b border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <Package className="w-3.5 h-3.5 text-gray-600" />
                <span className="text-xs font-semibold text-gray-900">Containers ({selectedShipment.containers.length})</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedShipment.containers.map((container, idx) => (
                  <span key={idx} className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded font-mono">
                    {container}
                  </span>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-3.5 h-3.5 text-gray-600" />
                <span className="text-xs font-semibold text-gray-900">Timeline</span>
              </div>
              <div className="space-y-3">
                {selectedShipment.timeline.map((event, idx) => (
                  <div key={idx} className="flex gap-3">
                    {/* Timeline indicator */}
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full border-2 ${
                        event.completed 
                          ? 'bg-green-500 border-green-500' 
                          : 'bg-white border-gray-300'
                      }`}>
                        {event.completed && (
                          <svg className="w-2 h-2 text-white m-auto" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                      {idx < selectedShipment.timeline.length - 1 && (
                        <div className={`w-0.5 h-8 ${event.completed ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                      )}
                    </div>
                    {/* Event details */}
                    <div className="flex-1 pb-2">
                      <p className={`text-xs font-medium ${event.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                        {event.event}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">{event.location}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{event.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* PO Panel - Overlay */}
      {selectedPO && detailType === 'po' && (
        <div className="absolute top-20 left-4 z-20">
          <POPanel
            po={selectedPO}
            position="top-left"
            onClose={handleClear}
            onViewShipment={(shipmentId) => {
              handleShipmentSelect(shipmentId)
            }}
          />
        </div>
      )}

      {/* Sales Order Panel - Overlay */}
      {selectedSalesOrder && detailType === 'sales' && (
        <div className="absolute top-20 left-4 z-20">
          <SalesOrderPanel
            order={selectedSalesOrder}
            position="top-left"
            onClose={handleClear}
            onViewShipment={(shipmentId) => {
              // Sales Order 的 shipment 是 US 国内运输，不跳转到国际运输的 Shipment 视图
              // 地图上已经显示了国内运输路线，不需要额外操作
            }}
            onTrackingClick={(trackingNumber, shipmentIndex) => {
              // 点击 Tracking Number 时，确保地图显示该 Sales Order 的路线
              // 如果当前不在 Sales Order 视图，重新选择该订单
              if (detailType !== 'sales' || selectedSalesOrder?.trackingNumber !== trackingNumber) {
                handleSalesOrderSelect(selectedSalesOrder.id)
              }
              // 地图会自动显示路线（因为 selectedSalesOrder 已经设置）
              // 如果有多个 shipment，shipmentIndex 可以用来高亮特定的 shipment
            }}
          />
        </div>
      )}

      {/* Exception Details Card - Overlay */}
      {selectedExceptionId && showExceptionView && (() => {
        const exception = exceptions.find(e => e.exceptionId === selectedExceptionId)
        if (!exception) return null

        return (
          <Card className="absolute top-20 left-4 z-20 w-96 shadow-2xl max-h-[calc(100%-6rem)] overflow-y-auto">
            <CardContent className="p-4">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <h3 className="text-sm font-bold text-gray-900">{exception.title}</h3>
                  </div>
                  <p className="text-xs text-gray-600">{exception.exceptionId}</p>
                </div>
                <button
                  onClick={() => setSelectedExceptionId(null)}
                  className="text-gray-400 hover:text-gray-600 flex-shrink-0"
                >
                  <X className="w-5 h-5" />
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

              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-x-3 gap-y-2 mb-3 pb-3 border-b border-gray-200 text-xs">
                <div>
                  <span className="text-gray-500 block mb-0.5">Type</span>
                  <span className="text-gray-900 font-medium">{exception.exceptionType.replace(/_/g, ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-500 block mb-0.5">Reference</span>
                  <span className="text-gray-900 font-medium">{exception.referenceType}</span>
                </div>
                <div>
                  <span className="text-gray-500 block mb-0.5">Ref ID</span>
                  <span className="text-gray-900 font-mono text-[10px]">{exception.referenceId}</span>
                </div>
                <div>
                  <span className="text-gray-500 block mb-0.5">Detected</span>
                  <span className="text-gray-900 font-medium">{new Date(exception.detectedAt).toLocaleDateString()}</span>
                </div>
                {exception.assignedTo && (
                  <>
                    <div className="col-span-2">
                      <span className="text-gray-500 block mb-0.5">Assigned To</span>
                      <span className="text-gray-900 font-medium">{exception.assignedTo}</span>
                    </div>
                  </>
                )}
              </div>

              {/* Impact Section */}
              {exception.impact && (
                <div className="bg-red-50 rounded-lg p-3 mb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    <h4 className="text-xs font-bold text-gray-900">Impact Analysis</h4>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Impact Type:</span>
                      <span className="font-medium text-gray-900">{exception.impact.impactType}</span>
                    </div>
                    {exception.impact.estimatedDelay !== undefined && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Estimated Delay:</span>
                        <span className="font-bold text-orange-600">{exception.impact.estimatedDelay} days</span>
                      </div>
                    )}
                    {exception.impact.estimatedCost !== undefined && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Estimated Cost:</span>
                        <span className="font-bold text-red-600">${exception.impact.estimatedCost.toLocaleString()}</span>
                      </div>
                    )}
                    {exception.impact.stockOutRisk !== undefined && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Stock Out Risk:</span>
                        <span className={`font-bold ${
                          exception.impact.stockOutRisk >= 80 ? 'text-red-600' :
                          exception.impact.stockOutRisk >= 50 ? 'text-orange-600' :
                          'text-yellow-600'
                        }`}>
                          {exception.impact.stockOutRisk}%
                        </span>
                      </div>
                    )}
                    {exception.impact.affectedSKUs && exception.impact.affectedSKUs.length > 0 && (
                      <div>
                        <span className="text-gray-600 block mb-1">Affected SKUs:</span>
                        <div className="flex flex-wrap gap-1">
                          {exception.impact.affectedSKUs.map(sku => (
                            <span key={sku} className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-700 rounded">
                              {sku}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Notes */}
              {exception.notes && exception.notes.length > 0 && (
                <div className="bg-gray-50 rounded-lg p-3 mb-3">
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

              {/* Action Button */}
              <div className="pt-3 border-t border-gray-200">
                <Link
                  to="/exceptions"
                  className="block w-full px-4 py-2 bg-red-600 text-white text-center text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
                >
                  View All Exceptions
                </Link>
              </div>
            </CardContent>
          </Card>
        )
      })()}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-10 bg-white rounded-lg shadow-md p-3 space-y-2">
        <h3 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
          <Ship className="w-3.5 h-3.5 mr-1.5" />
          Legend
        </h3>
        <div className="space-y-1 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-blue-500"></div>
            <span className="text-gray-700">Active</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-red-500"></div>
            <span className="text-gray-700">Delayed</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-purple-600"></div>
            <span className="text-gray-700">Selected</span>
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {tooltipContent && (
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-10 bg-gray-900 text-white px-3 py-2 rounded-md text-xs shadow-lg">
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

          {/* Shipping Routes */}
          {routes.map((route) => {
            const isHighlighted = selectedRoute === route.shipmentNumber
            return (
              <g key={route.id}>
                <Line
                  from={route.from}
                  to={route.to}
                  stroke={getRouteColor(route.status, isHighlighted)}
                  strokeWidth={isHighlighted ? 4 : 2}
                  strokeLinecap="round"
                  strokeDasharray={route.status === 'active' ? '5,5' : '0'}
                  opacity={isHighlighted ? 1 : 0.6}
                  onMouseEnter={() => {
                    setTooltipContent(`${route.shipmentNumber} - ${route.status}`)
                  }}
                  onMouseLeave={() => {
                    setTooltipContent('')
                  }}
                  onClick={() => {
                    const shipment = shipmentDetails[route.shipmentNumber]
                    if (shipment) {
                      setSelectedShipment(shipment)
                      setSelectedRoute(route.shipmentNumber)
                      setSearchQuery(route.shipmentNumber)
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                />
                
                {/* Animated ship along the route */}
                {route.status === 'active' && (
                  <Marker coordinates={route.from}>
                    <g transform="translate(-6, -6)">
                      {/* Pulsing circle */}
                      <circle r="3" fill={isHighlighted ? '#7c3aed' : getRouteColor(route.status)} opacity={0.3}>
                        <animate
                          attributeName="r"
                          from="3"
                          to="10"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.8"
                          to="0"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle r="4" fill={isHighlighted ? '#7c3aed' : getRouteColor(route.status)} />
                    </g>
                  </Marker>
                )}

                {/* Show ship position for selected shipment */}
                {isHighlighted && selectedShipment && (
                  <Marker coordinates={getShipPosition(
                    selectedShipment.from.coordinates,
                    selectedShipment.to.coordinates,
                    selectedShipment.progress
                  )}>
                    <g transform="translate(-8, -8)">
                      {/* Animated ring */}
                      <circle r="6" fill="none" stroke="#7c3aed" strokeWidth="2" opacity={0.6}>
                        <animate
                          attributeName="r"
                          from="6"
                          to="12"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.8"
                          to="0"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      {/* Ship icon */}
                      <circle r="6" fill="#7c3aed" />
                      <text
                        textAnchor="middle"
                        y="3"
                        fontSize="8"
                        fill="white"
                      >
                        🚢
                      </text>
                    </g>
                  </Marker>
                )}
              </g>
            )
          })}

          {/* Port Markers */}
          {ports.map((port) => {
            const isOrigin = selectedShipment && port.name === selectedShipment.from.name.split(',')[0]
            const isDestination = selectedShipment && port.name === selectedShipment.to.name.split(',')[0]
            const isHighlighted = isOrigin || isDestination
            
            return (
              <Marker
                key={port.name}
                coordinates={port.coordinates}
                onMouseEnter={() => setTooltipContent(`${port.name} Port`)}
                onMouseLeave={() => setTooltipContent('')}
              >
                <g transform="translate(-5, -5)">
                  <circle
                    r={isHighlighted ? 7 : 5}
                    fill={isHighlighted ? '#7c3aed' : getPortColor(port.type)}
                    stroke="white"
                    strokeWidth={isHighlighted ? 3 : 2}
                    style={{ cursor: 'pointer' }}
                    opacity={0.9}
                  />
                  {/* Pulse animation for highlighted ports */}
                  {isHighlighted && (
                    <circle r="7" fill="#7c3aed" opacity={0.4}>
                      <animate
                        attributeName="r"
                        from="7"
                        to="14"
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

          {/* Sales Order Markers and Routes - US Domestic Last Mile Delivery Only */}
          {selectedSalesOrder && detailType === 'sales' && (() => {
            const order = selectedSalesOrder
            const originCoords = order.originLocation?.coordinates || order.warehouseCoordinates
            const destCoords = order.destinationLocation?.coordinates || order.customer?.coordinates
            
            // 支持多个 shipment：优先使用 lastMileShipments 数组，如果没有则使用单个 lastMileShipment
            // 注意：这些是 US 国内运输的 shipment，不是国际运输的 Shipment
            const shipments = order.lastMileShipments || (order.lastMileShipment ? [order.lastMileShipment] : [])
            
            // 如果有多个 shipment，显示所有 shipment 的路线；否则显示单个 shipment 的路线
            const hasMultipleShipments = shipments.length > 1
            
            // 如果有 lastMileShipment，使用其 currentLocation；否则使用 order.currentLocation
            const currentCoords = shipments.length > 0 
              ? shipments[0].currentLocation?.coordinates 
              : order.currentLocation?.coordinates
            
            // 如果有 tracking number 或 shipment，显示运输路径
            const hasTracking = !!order.trackingNumber || shipments.length > 0
            
            // Sales Order 的 shipment 都是 US 国内尾程派送
            const isDomesticLastMile = shipments.length > 0
            
            return (
              <>
                {/* Route Lines - US Domestic Last Mile Delivery Routes Only */}
                {hasTracking && originCoords && destCoords && (
                  <>
                    {hasMultipleShipments ? (
                      // 多个 shipment：显示多条路线，使用不同颜色区分（US 国内运输）
                      shipments.map((shipment, index) => {
                        const shipmentCurrentCoords = shipment.currentLocation?.coordinates
                        // 使用 US 国内运输的专用颜色（紫色系）
                        const colors = ["#8b5cf6", "#a855f7", "#9333ea", "#7c3aed", "#6d28d9"]
                        const color = colors[index % colors.length]
                        
                        return (
                          <React.Fragment key={shipment.id}>
                            {/* 从起点到当前位置的路线 */}
                            {shipmentCurrentCoords && (
                              <Line
                                from={originCoords}
                                to={shipmentCurrentCoords}
                                stroke={color}
                                strokeWidth={2.5}
                                strokeDasharray="6,4"
                                opacity={0.7}
                              />
                            )}
                            {/* 从当前位置到终点的路线 */}
                            {shipmentCurrentCoords ? (
                              <Line
                                from={shipmentCurrentCoords}
                                to={destCoords}
                                stroke={color}
                                strokeWidth={2.5}
                                strokeDasharray="6,4"
                                opacity={0.7}
                              />
                            ) : (
                              <Line
                                from={originCoords}
                                to={destCoords}
                                stroke={color}
                                strokeWidth={2.5}
                                strokeDasharray="6,4"
                                opacity={0.7}
                              />
                            )}
                          </React.Fragment>
                        )
                      })
                    ) : (
                      // 单个 shipment：显示一条路线（US 国内运输）
                      <Line
                        from={originCoords}
                        to={destCoords}
                        stroke="#8b5cf6"
                        strokeWidth={3}
                        strokeDasharray="8,4"
                        opacity={0.7}
                      />
                    )}
                  </>
                )}
                
                {/* Origin Marker (Warehouse) - US Domestic Shipping */}
                {originCoords && (
                  <Marker
                    coordinates={originCoords}
                    onMouseEnter={() => setTooltipContent(`US Warehouse: ${order.originLocation?.city || order.warehouseLocation || 'Warehouse'}`)}
                    onMouseLeave={() => setTooltipContent('')}
                  >
                    <g transform="translate(-6, -6)">
                      {/* Pulsing ring - Purple for domestic shipping */}
                      <circle r="6" fill="#8b5cf6" opacity={0.3}>
                        <animate
                          attributeName="r"
                          from="6"
                          to="12"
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
                      {/* Main marker */}
                      <circle r="6" fill="#8b5cf6" stroke="white" strokeWidth="2" />
                      <text textAnchor="middle" y="3" fontSize="10" fill="white">📦</text>
                    </g>
                  </Marker>
                )}
                
                {/* Current Location Markers - US Domestic Shipping Only */}
                {hasTracking && (
                  <>
                    {hasMultipleShipments ? (
                      // 多个 shipment：显示所有当前位置标记（US 国内运输）
                      shipments.map((shipment, index) => {
                        const shipmentCurrentCoords = shipment.currentLocation?.coordinates
                        if (!shipmentCurrentCoords) return null
                        
                        // 使用紫色系颜色表示 US 国内运输
                        const colors = ["#8b5cf6", "#a855f7", "#9333ea", "#7c3aed", "#6d28d9"]
                        const color = colors[index % colors.length]
                        const icons = ["🚛", "🚚", "🚗", "🚐", "🚕"]
                        const icon = icons[index % icons.length]
                        
                        return (
                          <Marker
                            key={shipment.id}
                            coordinates={shipmentCurrentCoords}
                            onMouseEnter={() => setTooltipContent(`US Domestic Shipment ${index + 1}: ${shipment.currentLocation?.city || 'In Transit'}`)}
                            onMouseLeave={() => setTooltipContent('')}
                          >
                            <g transform="translate(-8, -8)">
                              {/* Pulsing ring */}
                              <circle r="8" fill={color} opacity={0.4}>
                                <animate
                                  attributeName="r"
                                  from="8"
                                  to="16"
                                  dur="1.5s"
                                  repeatCount="indefinite"
                                />
                                <animate
                                  attributeName="opacity"
                                  from="0.8"
                                  to="0"
                                  dur="1.5s"
                                  repeatCount="indefinite"
                                />
                              </circle>
                              {/* Main marker */}
                              <circle r="8" fill={color} stroke="white" strokeWidth="2" />
                              <text textAnchor="middle" y="4" fontSize="12" fill="white">{icon}</text>
                              {/* Shipment number badge */}
                              <text
                                textAnchor="middle"
                                y="12"
                                fontSize="8"
                                fill="white"
                                fontWeight="bold"
                              >
                                {index + 1}
                              </text>
                            </g>
                          </Marker>
                        )
                      })
                    ) : (
                      // 单个 shipment：显示一个当前位置标记（US 国内运输）
                      currentCoords && (
                        <Marker
                          coordinates={currentCoords}
                          onMouseEnter={() => setTooltipContent(`US Domestic: ${shipments[0]?.currentLocation?.city || order.currentLocation?.city || 'In Transit'}`)}
                          onMouseLeave={() => setTooltipContent('')}
                        >
                          <g transform="translate(-8, -8)">
                            {/* Pulsing ring */}
                            <circle r="8" fill="#f59e0b" opacity={0.4}>
                              <animate
                                attributeName="r"
                                from="8"
                                to="16"
                                dur="1.5s"
                                repeatCount="indefinite"
                              />
                              <animate
                                attributeName="opacity"
                                from="0.8"
                                to="0"
                                dur="1.5s"
                                repeatCount="indefinite"
                              />
                            </circle>
                            {/* Main marker */}
                            <circle r="8" fill="#f59e0b" stroke="white" strokeWidth="2" />
                            <text textAnchor="middle" y="4" fontSize="12" fill="white">🚛</text>
                          </g>
                        </Marker>
                      )
                    )}
                  </>
                )}
                
                {/* Destination Marker (US Customer) */}
                {destCoords && (
                  <Marker
                    coordinates={destCoords}
                    onMouseEnter={() => setTooltipContent(`US Customer: ${order.destinationLocation?.city || order.customer?.name || 'Customer'}`)}
                    onMouseLeave={() => setTooltipContent('')}
                  >
                    <g transform="translate(-6, -6)">
                      {/* Pulsing ring */}
                      <circle r="6" fill="#3b82f6" opacity={0.3}>
                        <animate
                          attributeName="r"
                          from="6"
                          to="12"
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
                      {/* Main marker */}
                      <circle r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
                      <text textAnchor="middle" y="3" fontSize="10" fill="white">🏠</text>
                    </g>
                  </Marker>
                )}
              </>
            )
          })()}

          {/* LTL/FTL Markers and Routes - US Domestic Shipping */}
          {showLTLFTLView && mockLTLFTLShipments.map((shipment) => {
            const originCoords = shipment.originWarehouse.coordinates
            const destCoords = shipment.destinationHub?.coordinates
            const currentCoords = shipment.currentLocation?.coordinates
            const isSelected = selectedLTLFTL?.id === shipment.id
            
            if (!originCoords || !destCoords) return null

            return (
              <React.Fragment key={shipment.id}>
                {/* Route Line - 蓝色实线表示批量运输 */}
                <Line
                  from={originCoords}
                  to={destCoords}
                  stroke={isSelected ? "#1e40af" : "#2563eb"}
                  strokeWidth={isSelected ? 4 : 3}
                  strokeDasharray="0"
                  opacity={isSelected ? 0.9 : 0.7}
                />
                
                {/* Origin Marker (Warehouse) */}
                <Marker
                  coordinates={originCoords}
                  onMouseEnter={() => setTooltipContent(`Warehouse: ${shipment.originWarehouse.name}`)}
                  onMouseLeave={() => setTooltipContent('')}
                >
                  <g transform="translate(-8, -8)">
                    <circle r="8" fill="#1e40af" opacity={0.3}>
                      <animate
                        attributeName="r"
                        from="8"
                        to="14"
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
                    <circle r="8" fill="#1e40af" stroke="white" strokeWidth="2" />
                    <text textAnchor="middle" y="4" fontSize="12" fill="white">🏭</text>
                  </g>
                </Marker>

                {/* Current Location Marker */}
                {currentCoords && (
                  <Marker
                    coordinates={currentCoords}
                    onMouseEnter={() => setTooltipContent(`${shipment.type}: ${shipment.currentLocation?.city || 'In Transit'}`)}
                    onMouseLeave={() => setTooltipContent('')}
                  >
                    <g transform="translate(-10, -10)">
                      <circle r="10" fill="#f59e0b" opacity={0.4}>
                        <animate
                          attributeName="r"
                          from="10"
                          to="18"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.8"
                          to="0"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle r="10" fill="#f59e0b" stroke="white" strokeWidth="2" />
                      <text textAnchor="middle" y="5" fontSize="14" fill="white">🚛</text>
                    </g>
                  </Marker>
                )}

                {/* Destination Marker (Distribution Hub) */}
                <Marker
                  coordinates={destCoords}
                  onMouseEnter={() => setTooltipContent(`Distribution Hub: ${shipment.destinationHub?.name || 'Hub'}`)}
                  onMouseLeave={() => setTooltipContent('')}
                >
                  <g transform="translate(-8, -8)">
                    <circle r="8" fill="#2563eb" opacity={0.3}>
                      <animate
                        attributeName="r"
                        from="8"
                        to="14"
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
                    <circle r="8" fill="#2563eb" stroke="white" strokeWidth="2" />
                    <text textAnchor="middle" y="4" fontSize="12" fill="white">🏢</text>
                  </g>
                </Marker>
              </React.Fragment>
            )
          })}

          {/* Last Mile Markers and Routes - US Domestic Delivery */}
          {showLastMileView && mockLastMileDeliveries.map((delivery) => {
            const originCoords = delivery.originHub.coordinates
            const destCoords = delivery.destination.coordinates
            const currentCoords = delivery.currentLocation?.coordinates
            const isSelected = selectedLastMile?.id === delivery.id
            
            if (!originCoords || !destCoords) return null

            return (
              <React.Fragment key={delivery.id}>
                {/* Route Line - 绿色虚线表示小包裹配送 */}
                <Line
                  from={originCoords}
                  to={destCoords}
                  stroke={isSelected ? "#15803d" : "#16a34a"}
                  strokeWidth={isSelected ? 3 : 2}
                  strokeDasharray="4,4"
                  opacity={isSelected ? 0.8 : 0.6}
                />
                
                {/* Origin Marker (Hub) */}
                <Marker
                  coordinates={originCoords}
                  onMouseEnter={() => setTooltipContent(`Hub: ${delivery.originHub.name}`)}
                  onMouseLeave={() => setTooltipContent('')}
                >
                  <g transform="translate(-6, -6)">
                    <circle r="6" fill="#16a34a" opacity={0.3}>
                      <animate
                        attributeName="r"
                        from="6"
                        to="12"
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
                    <circle r="6" fill="#16a34a" stroke="white" strokeWidth="2" />
                    <text textAnchor="middle" y="3" fontSize="10" fill="white">🏢</text>
                  </g>
                </Marker>

                {/* Current Location Marker */}
                {currentCoords && (
                  <Marker
                    coordinates={currentCoords}
                    onMouseEnter={() => setTooltipContent(`Last Mile: ${delivery.currentLocation?.city || 'In Transit'}`)}
                    onMouseLeave={() => setTooltipContent('')}
                  >
                    <g transform="translate(-8, -8)">
                      <circle r="8" fill="#eab308" opacity={0.4}>
                        <animate
                          attributeName="r"
                          from="8"
                          to="16"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.8"
                          to="0"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle r="8" fill="#eab308" stroke="white" strokeWidth="2" />
                      <text textAnchor="middle" y="4" fontSize="12" fill="white">🚚</text>
                    </g>
                  </Marker>
                )}

                {/* Destination Marker (Customer) */}
                <Marker
                  coordinates={destCoords}
                  onMouseEnter={() => setTooltipContent(`Customer: ${delivery.destination.name}`)}
                  onMouseLeave={() => setTooltipContent('')}
                >
                  <g transform="translate(-6, -6)">
                    <circle r="6" fill="#15803d" opacity={0.3}>
                      <animate
                        attributeName="r"
                        from="6"
                        to="12"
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
                    <circle r="6" fill="#15803d" stroke="white" strokeWidth="2" />
                    <text textAnchor="middle" y="3" fontSize="10" fill="white">🏠</text>
                  </g>
                </Marker>
              </React.Fragment>
            )
          })}
        </ZoomableGroup>
      </ComposableMap>
    </div>
  )
}
