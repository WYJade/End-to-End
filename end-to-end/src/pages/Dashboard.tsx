import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Package, Ship, Warehouse, AlertTriangle, TrendingUp, ArrowRight, ShoppingCart, Truck, DollarSign, CheckCircle2, ArrowRightCircle, FileCheck, MapPin, RefreshCw, ArrowLeftCircle, Calendar } from 'lucide-react'
import { mockDashboardStats, mockPOs, mockShipments, mockMarketplaceStock } from '@/data/mockData'
import { mockReplenishmentItems, getCriticalReplenishment, getCriticalExceptions, mockCustomsData, mockDrayageData, mockInventorySyncData, mockSalesOrders } from '@/data/mockDataExtended'
import { StatusBadge } from '@/components/StatusBadge'
import { ReplenishmentSignal } from '@/components/ReplenishmentSignal'
import { ShipmentMap } from '@/components/ShipmentMap'
import { MapAnalysisTools } from '@/components/MapAnalysisTools'
import { LocationView } from '@/components/LocationView'
import { MilestonesView } from '@/components/MilestonesView'
import { POPanelSummary } from '@/components/POPanelSummary'
import { ExceptionPanelSummary } from '@/components/ExceptionPanelSummary'
import { SalesOrderPanelSummary } from '@/components/SalesOrderPanelSummary'
import { InboundPanelSummary } from '@/components/InboundPanelSummary'
import { OutboundPanelSummary } from '@/components/OutboundPanelSummary'
import { Appointments } from '@/pages/Appointments'
import { SalesOrders } from '@/pages/SalesOrders'
import { ExceptionDashboard } from '@/pages/ExceptionDashboard'
import { InventoryCost } from '@/pages/InventoryCost'
import { POList } from '@/pages/POList'
import { ShipmentException } from '@/pages/ShipmentException'
import { OrderException } from '@/pages/OrderException'
import { LTLFTLShipments } from '@/pages/LTLFTLShipments'
import { InboundView } from '@/components/InboundView'
import { OutboundView } from '@/components/OutboundView'
import { AppointmentView } from '@/components/AppointmentView'
import { DemurrageDetentionView } from '@/components/DemurrageDetentionView'
import { DrayageView } from '@/components/DrayageView'
import { HoldOrExamView } from '@/components/HoldOrExamView'
import { CustomsReleaseStatusView } from '@/components/CustomsReleaseStatusView'
import { CargoReadyDateExceptionView } from '@/components/CargoReadyDateExceptionView'
import { SmallParcel } from '@/pages/SmallParcel'
import { SmallParcelSummaryCard } from '@/components/SmallParcelSummaryCard'
import { SmallParcelPanelSummary } from '@/components/SmallParcelPanelSummary'

type ViewType = 'map' | 'location' | 'milestones' | 'exceptions' | 'inventory-cost' | 'purchase-orders' | 'shipment-exceptions' | 'order-exceptions' | 'ltl-ftl' | 'small-parcel' | 'inbound' | 'outbound' | 'appointment' | 'demurrage-detention' | 'drayage' | 'hold-or-exam' | 'customs-release-status' | 'cargo-ready-date-exception'

export function Dashboard() {
  const [currentView, setCurrentView] = useState<ViewType>('map')
  const [showCostView, setShowCostView] = useState(false) // 成本视图状态
  const [showExceptionView, setShowExceptionView] = useState(false) // 异常视图状态（旧版，用于Exceptions按钮）
  const [showPOView, setShowPOView] = useState(false) // PO汇总视图状态
  const [showExceptionSummaryView, setShowExceptionSummaryView] = useState(false) // Exception汇总视图状态
  const [showSalesOrderView, setShowSalesOrderView] = useState(false) // Sales Order汇总视图状态
  const [selectedPOId, setSelectedPOId] = useState<string | null>(null) // 选中的PO ID
  const [selectedExceptionId, setSelectedExceptionId] = useState<string | null>(null) // 选中的Exception ID
  const [selectedSalesOrderId, setSelectedSalesOrderId] = useState<string | null>(null) // 选中的Sales Order ID
  const [selectedLastMileId, setSelectedLastMileId] = useState<string | null>(null) // 选中的Last Mile ID
  const [showInboundView, setShowInboundView] = useState(false) // Inbound汇总视图状态
  const [showOutboundView, setShowOutboundView] = useState(false) // Outbound汇总视图状态
  const [showAppointmentView, setShowAppointmentView] = useState(false) // Appointment视图状态
  const [showSalesOrdersView, setShowSalesOrdersView] = useState(false) // Sales Orders视图状态
  const [showSmallParcelView, setShowSmallParcelView] = useState(false) // Small Parcel汇总视图状态
  const [selectedInboundId, setSelectedInboundId] = useState<string | null>(null) // 选中的Inbound ID
  const [selectedOutboundId, setSelectedOutboundId] = useState<string | null>(null) // 选中的Outbound ID
  const stats = mockDashboardStats
  const recentPOs = mockPOs.slice(0, 3)
  const activeShipments = mockShipments.filter(s => !s.timeline.every(t => t.completed)).slice(0, 3)
  const lowStockItems = mockMarketplaceStock.filter(item => item.needsReplenishment)
  const criticalReplenishment = getCriticalReplenishment()
  const criticalExceptions = getCriticalExceptions()
  
  // Calculate tasks
  const overdueTasks = 3
  const dueTodayTasks = 3

  // 处理Inventory Cost点击 - 切换到InventoryCost完整视图
  const handleInventoryCostClick = () => {
    setCurrentView('inventory-cost')
    // 关闭所有面板
    setShowCostView(false)
    setShowExceptionView(false)
    setShowPOView(false)
    setShowExceptionSummaryView(false)
    setShowSalesOrderView(false)
    setShowInboundView(false)
    setShowOutboundView(false)
    setShowAppointmentView(false)
    setShowSalesOrdersView(false)
  }

  // 处理Exception点击 - 切换到Exceptions完整视图
  const handleExceptionClick = () => {
    setCurrentView('exceptions')
    // 关闭所有面板
    setShowExceptionView(false)
    setShowCostView(false)
    setShowPOView(false)
    setShowExceptionSummaryView(false)
    setShowSalesOrderView(false)
    setShowInboundView(false)
    setShowOutboundView(false)
    setShowAppointmentView(false)
    setShowSalesOrdersView(false)
  }

  // 处理Shipment Exception点击 - 切换到ShipmentException完整视图
  const handleShipmentExceptionClick = () => {
    setCurrentView('shipment-exceptions')
    // 关闭所有面板
    setShowExceptionView(false)
    setShowCostView(false)
    setShowPOView(false)
    setShowExceptionSummaryView(false)
    setShowSalesOrderView(false)
    setShowInboundView(false)
    setShowOutboundView(false)
    setShowAppointmentView(false)
    setShowSalesOrdersView(false)
  }

  // 处理Order Exception点击 - 切换到OrderException完整视图
  const handleOrderExceptionClick = () => {
    setCurrentView('order-exceptions')
    // 关闭所有面板
    setShowExceptionView(false)
    setShowCostView(false)
    setShowPOView(false)
    setShowExceptionSummaryView(false)
    setShowSalesOrderView(false)
    setShowInboundView(false)
    setShowOutboundView(false)
    setShowAppointmentView(false)
    setShowSalesOrdersView(false)
  }

  // 处理Purchase Order点击 - 切换到POList完整视图
  const handlePOClick = () => {
    setCurrentView('purchase-orders')
    // 关闭所有面板
    setShowPOView(false)
    setShowCostView(false)
    setShowExceptionView(false)
    setShowExceptionSummaryView(false)
    setShowSalesOrderView(false)
    setShowInboundView(false)
    setShowOutboundView(false)
    setShowAppointmentView(false)
    setShowSalesOrdersView(false)
  }

  // 处理Sales Order点击 - 显示Sales Orders页面（Map/List模式）
  const handleSalesOrderClick = () => {
    // 如果当前不在Map视图，先切换到Map视图
    if (currentView !== 'map') {
      setCurrentView('map')
    }
    // 显示Sales Orders视图，关闭其他弹窗
    setShowSalesOrdersView(true)
    setShowSalesOrderView(false)
    setShowCostView(false)
    setShowPOView(false)
    setShowExceptionView(false)
    setShowExceptionSummaryView(false)
    setShowInboundView(false)
    setShowOutboundView(false)
    setShowAppointmentView(false)
  }

  // 处理LTL/FTL点击 - 切换到LTLFTLShipments完整视图
  const handleLTLFTLClick = () => {
    setCurrentView('ltl-ftl')
    // 关闭所有面板
    setShowExceptionView(false)
    setShowCostView(false)
    setShowPOView(false)
    setShowExceptionSummaryView(false)
    setShowSalesOrderView(false)
    setShowInboundView(false)
    setShowOutboundView(false)
    setShowAppointmentView(false)
    setShowSalesOrdersView(false)
  }

  // 处理Last Mile点击 - 切换到Small Parcel视图（新设计的Last Mile就是Small Parcel）
  const handleLastMileClick = () => {
    setCurrentView('small-parcel')
    // 关闭所有面板
    setShowExceptionView(false)
    setShowCostView(false)
    setShowPOView(false)
    setShowExceptionSummaryView(false)
    setShowSalesOrderView(false)
    setShowInboundView(false)
    setShowOutboundView(false)
    setShowAppointmentView(false)
    setShowSalesOrdersView(false)
    setShowSmallParcelView(false)
  }

  // 处理Small Parcel点击 - 切换到Small Parcel视图
  const handleSmallParcelClick = () => {
    setCurrentView('small-parcel')
    // 关闭所有面板
    setShowExceptionView(false)
    setShowCostView(false)
    setShowPOView(false)
    setShowExceptionSummaryView(false)
    setShowSalesOrderView(false)
    setShowInboundView(false)
    setShowOutboundView(false)
    setShowAppointmentView(false)
    setShowSalesOrdersView(false)
    setShowSmallParcelView(false)
  }

  // 处理Small Parcel面板显示 - 在地图上显示Small Parcel汇总面板
  const handleSmallParcelPanelClick = () => {
    // 如果当前不在Map视图，先切换到Map视图
    if (currentView !== 'map') {
      setCurrentView('map')
    }
    // 显示Small Parcel面板，关闭其他弹窗
    setShowSmallParcelView(true)
    setShowSalesOrderView(false)
    setShowCostView(false)
    setShowPOView(false)
    setShowExceptionView(false)
    setShowExceptionSummaryView(false)
    setShowInboundView(false)
    setShowOutboundView(false)
    setShowAppointmentView(false)
    setShowSalesOrdersView(false)
  }

  // 处理Inbound点击 - 在当前地图上显示Inbound汇总面板
  // 处理Inbound点击 - 切换到Inbound视图
  const handleInboundClick = () => {
    setCurrentView('inbound')
  }

  // 处理Outbound点击 - 切换到Outbound视图
  const handleOutboundClick = () => {
    setCurrentView('outbound')
  }

  // 处理Appointment点击 - 切换到Appointment视图
  const handleAppointmentClick = () => {
    setCurrentView('appointment')
  }

  // 处理Demurrage & Detention点击 - 切换到Demurrage & Detention视图
  const handleDemurrageDetentionClick = () => {
    setCurrentView('demurrage-detention')
  }

  // 处理Drayage点击 - 切换到Drayage视图
  const handleDrayageClick = () => {
    setCurrentView('drayage')
  }

  // 处理Hold or Exam点击 - 切换到Hold or Exam视图
  const handleHoldOrExamClick = () => {
    setCurrentView('hold-or-exam')
  }

  // 处理Customs Release Status点击 - 切换到Customs Release Status视图
  const handleCustomsReleaseStatusClick = () => {
    setCurrentView('customs-release-status')
  }

  // 处理Cargo Ready Date Exception点击 - 切换到Cargo Ready Date Exception视图
  const handleCargoReadyDateExceptionClick = () => {
    setCurrentView('cargo-ready-date-exception')
  }

  return (
    <div className="h-full flex flex-col gap-4">

      {/* Global Shipment Map with Left Sidebar - Unified Card */}
      <Card className="flex-1 min-h-0 flex flex-col">
        <CardContent className="p-0 flex-1 flex flex-col gap-0 min-h-0">
          {/* Map and Sidebar Container */}
          <div className="flex-1 flex gap-0 min-h-0">
            {/* Left Sidebar - Different Perspectives - Unified Border */}
            {/* 左侧导航栏始终显示，不因Cost或Exception视图而隐藏 */}
            <div className="w-72 bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0">
            {/* Shipment Perspective */}
            <div className="px-4 py-3 border-b border-gray-200">
              <div className="flex items-center mb-2">
                <Ship className="w-4 h-4 mr-2 text-purple-600" />
                <h3 className="text-sm font-semibold text-gray-900">Shipments</h3>
              </div>
              <div className="space-y-1">
                <button 
                  onClick={() => setCurrentView('location')}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${currentView === 'location' ? 'bg-blue-50 text-blue-600' : ''}`}
                >
                  <MapPin className="w-3.5 h-3.5 mr-2 text-blue-600 flex-shrink-0" />
                  <span>Location</span>
                  <span className="ml-auto text-xs text-gray-500">{stats.activeShipments}</span>
                </button>
                <button 
                  onClick={() => setCurrentView('milestones')}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${currentView === 'milestones' ? 'bg-blue-50 text-blue-600' : ''}`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-2 text-green-600 flex-shrink-0" />
                  <span>Milestones</span>
                </button>
                <button 
                  onClick={handleShipmentExceptionClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'shipment-exceptions' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5 mr-2 text-red-600 flex-shrink-0" />
                  <span>Shipment Exceptions</span>
                  <span className="ml-auto text-xs text-red-600">3</span>
                </button>
              </div>
            </div>

            {/* Products Perspective */}
            <div className="px-4 py-3 border-b border-gray-200">
              <div className="flex items-center mb-2">
                <Package className="w-4 h-4 mr-2 text-blue-600" />
                <h3 className="text-sm font-semibold text-gray-900">Products</h3>
              </div>
              <div className="space-y-1">
                <button 
                  onClick={handleInventoryCostClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'inventory-cost' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <DollarSign className="w-3.5 h-3.5 mr-2 text-green-600 flex-shrink-0" />
                  <span>Inventory Cost</span>
                  <span className="ml-auto text-xs text-gray-500">${(stats.totalCosts / 1000).toFixed(0)}K</span>
                </button>
                <Link to="/" className="flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors">
                  <AlertTriangle className="w-3.5 h-3.5 mr-2 text-orange-600 flex-shrink-0" />
                  <span className="text-xs">Cargo Ready Date Exception</span>
                  <span className="ml-auto text-xs text-orange-600">2</span>
                </Link>
                <button 
                  onClick={handlePOClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'purchase-orders' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <FileCheck className="w-3.5 h-3.5 mr-2 text-blue-600 flex-shrink-0" />
                  <span>Purchase Order</span>
                  <span className="ml-auto text-xs text-gray-500">{stats.totalPOs}</span>
                </button>
                <button 
                  onClick={handleOrderExceptionClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'order-exceptions' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5 mr-2 text-red-600 flex-shrink-0" />
                  <span>Order Exception</span>
                  <span className="ml-auto text-xs text-red-600">2</span>
                </button>
              </div>
            </div>

            {/* Containers Perspective */}
            <div className="px-4 py-3 border-b border-gray-200">
              <div className="flex items-center mb-2">
                <Truck className="w-4 h-4 mr-2 text-cyan-600" />
                <h3 className="text-sm font-semibold text-gray-900">Containers</h3>
              </div>
              <div className="space-y-1">
                <button 
                  onClick={handleDemurrageDetentionClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'demurrage-detention' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5 mr-2 text-yellow-600 flex-shrink-0" />
                  <span>Demurrage & Detention</span>
                  <span className="ml-auto text-xs text-yellow-600">$3.5K</span>
                </button>
                <button 
                  onClick={handleDrayageClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'drayage' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <Truck className="w-3.5 h-3.5 mr-2 text-cyan-600 flex-shrink-0" />
                  <span>Drayage</span>
                  <span className="ml-auto text-xs text-gray-500">{mockDrayageData.drayageInProgress}</span>
                </button>
              </div>
            </div>

            {/* Customs Perspective */}
            <div className="px-4 py-3 border-b border-gray-200">
              <div className="flex items-center mb-2">
                <FileCheck className="w-4 h-4 mr-2 text-orange-600" />
                <h3 className="text-sm font-semibold text-gray-900">Customs</h3>
              </div>
              <div className="space-y-1">
                <button 
                  onClick={handleHoldOrExamClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'hold-or-exam' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5 mr-2 text-red-600 flex-shrink-0" />
                  <span>Hold or Exam</span>
                  <span className="ml-auto text-xs text-red-600">2</span>
                </button>
                <button 
                  onClick={handleCustomsReleaseStatusClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'customs-release-status' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-2 text-green-600 flex-shrink-0" />
                  <span>Customs Release Status</span>
                  <span className="ml-auto text-xs text-gray-500">{mockCustomsData.customsInProgress}</span>
                </button>
                <button 
                  onClick={handleCargoReadyDateExceptionClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'cargo-ready-date-exception' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5 mr-2 text-orange-600 flex-shrink-0" />
                  <span>Cargo Ready Date Exception</span>
                  <span className="ml-auto text-xs text-red-600">8</span>
                </button>
                <button 
                  onClick={handleExceptionClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'exceptions' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5 mr-2 text-orange-600 flex-shrink-0" />
                  <span>Customs Exceptions</span>
                  <span className="ml-auto text-xs text-orange-600">1</span>
                </button>
              </div>
            </div>

            {/* Warehouse Perspective */}
            <div className="px-4 py-3 border-b border-gray-200">
              <div className="flex items-center mb-2">
                <Warehouse className="w-4 h-4 mr-2 text-indigo-600" />
                <h3 className="text-sm font-semibold text-gray-900">Warehouse</h3>
              </div>
              <div className="space-y-1">
                <button 
                  onClick={handleInboundClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'inbound' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <ArrowRightCircle className="w-3.5 h-3.5 mr-2 text-blue-600 flex-shrink-0" />
                  <span>Inbound</span>
                  <span className="ml-auto text-xs text-gray-500">{stats.pendingReceiving}</span>
                </button>
                <button 
                  onClick={handleOutboundClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'outbound' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <ArrowRightCircle className="w-3.5 h-3.5 mr-2 text-orange-600 flex-shrink-0 transform rotate-180" />
                  <span>Outbound</span>
                  <span className="ml-auto text-xs text-gray-500">2</span>
                </button>
                <button 
                  onClick={handleAppointmentClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'appointment' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-2 text-green-600 flex-shrink-0" />
                  <span>Appointment</span>
                  <span className="ml-auto text-xs text-gray-500">3</span>
                </button>
                <Link to="/warehouse" className="flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors">
                  <ArrowLeftCircle className="w-3.5 h-3.5 mr-2 text-purple-600 flex-shrink-0" />
                  <span>Return</span>
                  <span className="ml-auto text-xs text-gray-500">1</span>
                </Link>
              </div>
            </div>

            {/* Outbound Tracking Perspective */}
            <div className="px-4 py-3 border-b border-gray-200">
              <div className="flex items-center mb-2">
                <Truck className="w-4 h-4 mr-2 text-orange-600" />
                <h3 className="text-sm font-semibold text-gray-900">Outbound Tracking</h3>
              </div>
              <div className="space-y-1">
                <button 
                  onClick={handleLTLFTLClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'ltl-ftl' ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <Truck className="w-3.5 h-3.5 mr-2 text-blue-600 flex-shrink-0" />
                  <span>LTL/FTL</span>
                  <span className="ml-auto text-xs text-gray-500">3</span>
                </button>
                <button 
                  onClick={handleLastMileClick}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-green-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'small-parcel' ? 'bg-green-50 text-green-600' : ''
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 mr-2 text-green-600 flex-shrink-0" />
                  <span>Last Mile</span>
                  <span className="ml-auto text-xs text-gray-500">5</span>
                </button>
              </div>
            </div>

            {/* Marketplace Perspective */}
            <div className="px-4 py-3">
              <div className="flex items-center mb-2">
                <ShoppingCart className="w-4 h-4 mr-2 text-pink-600" />
                <h3 className="text-sm font-semibold text-gray-900">Marketplace</h3>
              </div>
              <div className="space-y-1">
                <button 
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleSalesOrderClick()
                  }}
                  className={`w-full flex items-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-2 py-1.5 rounded transition-colors ${
                    currentView === 'map' && showSalesOrderView ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                  type="button"
                >
                  <ShoppingCart className="w-3.5 h-3.5 mr-2 text-pink-600 flex-shrink-0" />
                  <span>Sales Order</span>
                  <span className="ml-auto text-xs text-gray-500">{mockSalesOrders.filter(so => so.status === 'Pending' || so.status === 'Processing').length}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Content Area - Dynamic View */}
          <div className="flex-1 min-h-0 bg-white relative">
            {currentView === 'map' && (
              <>
                {/* Toolbar - Analysis button only */}
                <div className="absolute top-4 right-4 z-10">
                  <MapAnalysisTools />
                </div>
                {/* Map with integrated search */}
                <ShipmentMap 
                  showCostView={showCostView}
                  onCostViewChange={setShowCostView}
                  showExceptionView={showExceptionView}
                  onExceptionViewChange={setShowExceptionView}
                  showPOView={showPOView}
                  onPOViewChange={setShowPOView}
                  selectedPOId={selectedPOId}
                  onPOSelect={setSelectedPOId}
                  showExceptionSummaryView={showExceptionSummaryView}
                  onExceptionSummaryViewChange={setShowExceptionSummaryView}
                  incomingExceptionId={selectedExceptionId}
                  onExceptionSelect={setSelectedExceptionId}
                  showSalesOrderView={showSalesOrderView}
                  onSalesOrderViewChange={setShowSalesOrderView}
                  incomingSalesOrderId={selectedSalesOrderId}
                  onSalesOrderSelect={setSelectedSalesOrderId}
                  showInboundView={showInboundView}
                  onInboundViewChange={setShowInboundView}
                  incomingInboundId={selectedInboundId}
                  onInboundSelect={setSelectedInboundId}
                  showOutboundView={showOutboundView}
                  onOutboundViewChange={setShowOutboundView}
                  incomingOutboundId={selectedOutboundId}
                  onOutboundSelect={setSelectedOutboundId}
                />
                
                {/* PO Summary Panel - Right Top Corner */}
                {showPOView && (
                  <div className="absolute top-4 right-4 z-20">
                    <POPanelSummary 
                      onClose={() => setShowPOView(false)}
                      onPOSelect={(poId) => {
                        setSelectedPOId(poId)
                      }}
                    />
                  </div>
                )}

                {/* Exception Summary Panel - Right Top Corner */}
                {showExceptionSummaryView && (
                  <div className="absolute top-4 right-4 z-20">
                    <ExceptionPanelSummary 
                      onClose={() => setShowExceptionSummaryView(false)}
                      onExceptionSelect={(exceptionId) => {
                        setSelectedExceptionId(exceptionId)
                      }}
                    />
                  </div>
                )}

                {/* Sales Order Summary Panel - Right Top Corner */}
                {showSalesOrderView && (
                  <div className="absolute top-4 right-4 z-30">
                    <SalesOrderPanelSummary 
                      onClose={() => setShowSalesOrderView(false)}
                      onSalesOrderSelect={(orderId) => {
                        setSelectedSalesOrderId(orderId)
                      }}
                    />
                  </div>
                )}

                {/* Inbound Summary Panel - Right Top Corner */}
                {showInboundView && (
                  <div className="absolute top-4 right-4 z-20">
                    <InboundPanelSummary 
                      onClose={() => setShowInboundView(false)}
                      onInboundSelect={(inboundId) => {
                        setSelectedInboundId(inboundId)
                      }}
                    />
                  </div>
                )}

                {/* Outbound Summary Panel - Right Top Corner */}
                {showOutboundView && (
                  <div className="absolute top-4 right-4 z-20">
                    <OutboundPanelSummary 
                      onClose={() => setShowOutboundView(false)}
                      onOutboundSelect={(outboundId) => {
                        setSelectedOutboundId(outboundId)
                      }}
                    />
                  </div>
                )}

                {/* Small Parcel Summary Panel - Right Top Corner */}
                {showSmallParcelView && (
                  <div className="absolute top-4 right-4 z-30">
                    <SmallParcelPanelSummary 
                      onClose={() => setShowSmallParcelView(false)}
                      onOrderSelect={(orderId) => {
                        // 可以在这里处理订单选择逻辑
                        console.log('Selected Small Parcel Order:', orderId)
                      }}
                    />
                  </div>
                )}

                {/* Appointment View - Overlay on Map */}
                {showAppointmentView && (
                  <div className="absolute inset-0 z-30 bg-white">
                    <Appointments embedded={true} onClose={() => setShowAppointmentView(false)} />
                  </div>
                )}

                {/* Sales Orders View - Overlay on Map */}
                {showSalesOrdersView && (
                  <div className="absolute inset-0 z-30 bg-white">
                    <SalesOrders embedded={true} onClose={() => setShowSalesOrdersView(false)} />
                  </div>
                )}
              </>
            )}
            
            {currentView === 'location' && (
              <LocationView 
                showCostView={showCostView} 
                onCostViewChange={setShowCostView}
                showExceptionView={showExceptionView}
                onExceptionViewChange={setShowExceptionView}
              />
            )}
            
            {currentView === 'milestones' && <MilestonesView />}
            
            {currentView === 'exceptions' && (
              <div className="absolute inset-0 z-30 bg-white">
                <ExceptionDashboard />
              </div>
            )}
            
            {currentView === 'inventory-cost' && (
              <div className="absolute inset-0 z-30 bg-white">
                <InventoryCost />
              </div>
            )}
            
            {currentView === 'purchase-orders' && (
              <div className="absolute inset-0 z-30 bg-white">
                <POList />
              </div>
            )}
            
            {currentView === 'shipment-exceptions' && (
              <div className="absolute inset-0 z-30 bg-white">
                <ShipmentException />
              </div>
            )}
            
            {currentView === 'order-exceptions' && (
              <div className="absolute inset-0 z-30 bg-white">
                <OrderException />
              </div>
            )}
            
            {currentView === 'ltl-ftl' && (
              <div className="absolute inset-0 z-30 bg-white">
                <LTLFTLShipments />
              </div>
            )}
            
            {currentView === 'small-parcel' && (
              <div className="absolute inset-0 z-30 bg-white">
                <SmallParcel />
              </div>
            )}
            
            {currentView === 'inbound' && <InboundView />}
            
            {currentView === 'outbound' && <OutboundView />}
            
            {currentView === 'appointment' && <AppointmentView />}
            
            {currentView === 'demurrage-detention' && <DemurrageDetentionView />}
            
            {currentView === 'drayage' && <DrayageView />}
            
            {currentView === 'hold-or-exam' && <HoldOrExamView />}
            
            {currentView === 'customs-release-status' && <CustomsReleaseStatusView />}
            
            {currentView === 'cargo-ready-date-exception' && <CargoReadyDateExceptionView />}
          </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats Grid - Independent Summary Section Below GIS Map */}
      <div className="flex-shrink-0 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-3">
          {/* Total Entry Value */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-500">
            <CardContent className="p-3">
              <div className="flex items-center mb-2">
                <div className="p-1.5 bg-green-100 rounded-lg mr-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                </div>
                <p className="text-xs font-semibold text-gray-700">Total Entry Value</p>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1.5">$485K</h3>
              <div className="pt-1.5 border-t border-gray-200">
                <p className="text-xs text-green-600 flex items-center font-medium">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +12% vs last month
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Total Duties and Fees */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-orange-500">
            <CardContent className="p-3">
              <div className="flex items-center mb-2">
                <div className="p-1.5 bg-orange-100 rounded-lg mr-2">
                  <FileCheck className="w-4 h-4 text-orange-600" />
                </div>
                <p className="text-xs font-semibold text-gray-700">Total Duties & Fees</p>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1.5">$42.8K</h3>
              <div className="pt-1.5 border-t border-gray-200">
                <p className="text-xs text-gray-600 font-medium">
                  8.8% of entry value
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Total Entry Count */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500">
            <CardContent className="p-3">
              <div className="flex items-center mb-2">
                <div className="p-1.5 bg-blue-100 rounded-lg mr-2">
                  <Package className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-xs font-semibold text-gray-700">Total Entry Count</p>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1.5">{stats.totalPOs}</h3>
              <div className="pt-1.5 border-t border-gray-200">
                <p className="text-xs text-blue-600 font-medium">
                  {mockCustomsData.customsInProgress} pending clearance
                </p>
              </div>
            </CardContent>
          </Card>

          {/* HTS Codes */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-purple-500">
            <CardContent className="p-3">
              <div className="flex items-center mb-2">
                <div className="p-1.5 bg-purple-100 rounded-lg mr-2">
                  <FileCheck className="w-4 h-4 text-purple-600" />
                </div>
                <p className="text-xs font-semibold text-gray-700">HTS Codes</p>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1.5">156</h3>
              <div className="pt-1.5 border-t border-gray-200">
                <p className="text-xs text-gray-600 font-medium">
                  Across {mockMarketplaceStock.length} SKUs
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Countries of Origin */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-cyan-500">
            <CardContent className="p-3">
              <div className="flex items-center mb-2">
                <div className="p-1.5 bg-cyan-100 rounded-lg mr-2">
                  <MapPin className="w-4 h-4 text-cyan-600" />
                </div>
                <p className="text-xs font-semibold text-gray-700">Countries of Origin</p>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1.5">8</h3>
              <div className="pt-1.5 border-t border-gray-200">
                <p className="text-xs text-gray-600 font-medium">
                  CN, VN, IN, TH, ID, MY, BD, KH
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Warehouse */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-indigo-500">
            <CardContent className="p-3">
              <div className="flex items-center mb-2">
                <div className="p-1.5 bg-indigo-100 rounded-lg mr-2">
                  <Warehouse className="w-4 h-4 text-indigo-600" />
                </div>
                <p className="text-xs font-semibold text-gray-700">Warehouse</p>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1.5">{stats.pendingReceiving}</h3>
              <div className="pt-1.5 border-t border-gray-200">
                <p className="text-xs text-green-600 font-medium">
                  {stats.completedShipments} completed
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Last Mile Summary Card */}
          <SmallParcelSummaryCard onClick={handleSmallParcelClick} />
        </div>
      </div>
    </div>
  )
}


