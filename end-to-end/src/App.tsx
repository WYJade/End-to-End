import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Dashboard } from './pages/Dashboard'
import { Marketplace } from './pages/Marketplace'
import { POList } from './pages/POList'
import { PODetail } from './pages/PODetail'
import { ShipmentList } from './pages/ShipmentList'
import { ShipmentDetail } from './pages/ShipmentDetail'
import { Warehouse } from './pages/Warehouse'
import { ExceptionDashboard } from './pages/ExceptionDashboard'
import { SKUMappingCenter } from './pages/SKUMappingCenter'
import { OMSReplenishment } from './pages/OMSReplenishment'
import InboundPlans from './pages/InboundPlans'
import InboundPlanDetailPage from './pages/InboundPlanDetailPage'
import OutboundPlans from './pages/OutboundPlans'
import OutboundPlanDetailPage from './pages/OutboundPlanDetailPage'
import { Appointments } from './pages/Appointments'
import SalesOrders from './pages/SalesOrders'
import { InventoryCost } from './pages/InventoryCost'
import { LTLFTLShipments } from './pages/LTLFTLShipments'
import { LastMileView } from './components/LastMileView'
import { ShipmentException } from './pages/ShipmentException'
import { OrderException } from './pages/OrderException'
import { SmallParcel } from './pages/SmallParcel'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/pos" element={<POList />} />
        <Route path="/pos/:id" element={<PODetail />} />
        <Route path="/shipments" element={<ShipmentList />} />
        <Route path="/shipments/:id" element={<ShipmentDetail />} />
        <Route path="/warehouse" element={<Warehouse />} />
        <Route path="/warehouse/inbound" element={<InboundPlans />} />
        <Route path="/warehouse/inbound/:id" element={<InboundPlanDetailPage />} />
        <Route path="/warehouse/outbound" element={<OutboundPlans />} />
        <Route path="/warehouse/outbound/:id" element={<OutboundPlanDetailPage />} />
        <Route path="/outbound/ltl-ftl" element={<LTLFTLShipments />} />
        <Route path="/outbound/last-mile" element={<LastMileView />} />
        <Route path="/outbound/small-parcel" element={<SmallParcel />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/sales-orders" element={<SalesOrders />} />
        <Route path="/exceptions" element={<ExceptionDashboard />} />
        <Route path="/inventory-cost" element={<InventoryCost />} />
        <Route path="/shipment-exceptions" element={<ShipmentException />} />
        <Route path="/order-exceptions" element={<OrderException />} />
        <Route path="/sku-mapping" element={<SKUMappingCenter />} />
        <Route path="/oms-replenishment" element={<OMSReplenishment />} />
      </Routes>
    </Layout>
  )
}

export default App


