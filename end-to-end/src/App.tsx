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
        <Route path="/exceptions" element={<ExceptionDashboard />} />
        <Route path="/sku-mapping" element={<SKUMappingCenter />} />
        <Route path="/oms-replenishment" element={<OMSReplenishment />} />
      </Routes>
    </Layout>
  )
}

export default App


