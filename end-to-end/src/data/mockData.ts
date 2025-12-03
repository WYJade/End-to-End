import { PO, Shipment, ASN, MarketplaceStock, DashboardStats, Port, ShipmentCost, WarehouseInventory, InTransitInventory } from '../types'

export const mockDashboardStats: DashboardStats = {
  totalPOs: 24,
  activeShipments: 8,
  pendingReceiving: 5,
  lowStockAlerts: 12,
  completedShipments: 16,
  totalCosts: 145670,
}

export const mockPorts: Port[] = [
  { code: 'CNSGH', name: 'Shanghai Port', city: 'Shanghai', country: 'China', type: 'origin' },
  { code: 'CNSZX', name: 'Shenzhen Port', city: 'Shenzhen', country: 'China', type: 'origin' },
  { code: 'CNNGB', name: 'Ningbo Port', city: 'Ningbo', country: 'China', type: 'origin' },
  { code: 'HKHKG', name: 'Hong Kong Port', city: 'Hong Kong', country: 'Hong Kong', type: 'transit' },
  { code: 'SGSIN', name: 'Singapore Port', city: 'Singapore', country: 'Singapore', type: 'transit' },
  { code: 'JPTYO', name: 'Tokyo Port', city: 'Tokyo', country: 'Japan', type: 'transit' },
  { code: 'USLA X', name: 'Los Angeles Port', city: 'Los Angeles', country: 'USA', type: 'destination' },
  { code: 'USNYC', name: 'New York Port', city: 'New York', country: 'USA', type: 'destination' },
  { code: 'USHOU', name: 'Houston Port', city: 'Houston', country: 'USA', type: 'destination' },
]

export const mockPOs: PO[] = [
  {
    id: '1',
    poNumber: 'PO-2024-001',
    supplier: 'Shenzhen Manufacturing Co.',
    quantity: 5000,
    status: 'Shipped',
    eta: '2024-12-15',
    createdAt: '2024-11-01',
    shipmentId: 'ship-001',
    totalValue: 47500,
    items: [
      { sku: 'SKU-001', productName: 'Wireless Mouse', quantity: 3000, unitPrice: 12.5 },
      { sku: 'SKU-002', productName: 'USB Cable', quantity: 2000, unitPrice: 3.5 },
    ],
    location: {
      origin: {
        coordinates: [114.0579, 22.5431],
        locationName: 'Shenzhen Factory',
        locationType: 'factory'
      },
      destination: {
        coordinates: [-118.2437, 33.7405],
        locationName: 'Los Angeles Port',
        locationType: 'port'
      }
    }
  },
  {
    id: '2',
    poNumber: 'PO-2024-002',
    supplier: 'Guangzhou Electronics Ltd.',
    quantity: 3000,
    status: 'Confirmed',
    eta: '2024-12-20',
    createdAt: '2024-11-05',
    shipmentId: 'ship-002',
    totalValue: 75000,
    items: [
      { sku: 'SKU-003', productName: 'Bluetooth Speaker', quantity: 3000, unitPrice: 25.0 },
    ],
    location: {
      origin: {
        coordinates: [113.2644, 23.1291],
        locationName: 'Guangzhou Factory',
        locationType: 'factory'
      },
      destination: {
        coordinates: [-74.0060, 40.7128],
        locationName: 'New York Port',
        locationType: 'port'
      }
    }
  },
  {
    id: '3',
    poNumber: 'PO-2024-003',
    supplier: 'Dongguan Tech Manufacturing',
    quantity: 8000,
    status: 'Ready',
    eta: '2024-12-10',
    createdAt: '2024-10-28',
    shipmentId: 'ship-002',
    totalValue: 28500,
    items: [
      { sku: 'SKU-004', productName: 'Phone Case', quantity: 5000, unitPrice: 4.5 },
      { sku: 'SKU-005', productName: 'Screen Protector', quantity: 3000, unitPrice: 2.0 },
    ],
    location: {
      origin: {
        coordinates: [113.7518, 23.0207],
        locationName: 'Dongguan Factory',
        locationType: 'factory'
      },
      destination: {
        coordinates: [-87.6298, 41.8781],
        locationName: 'Chicago Distribution Center',
        locationType: 'distribution_center'
      }
    }
  },
  {
    id: '4',
    poNumber: 'PO-2024-004',
    supplier: 'Shenzhen Manufacturing Co.',
    quantity: 2000,
    status: 'Draft',
    eta: '2024-12-25',
    createdAt: '2024-11-10',
    totalValue: 36000,
    items: [
      { sku: 'SKU-006', productName: 'Power Bank', quantity: 2000, unitPrice: 18.0 },
    ],
    location: {
      origin: {
        coordinates: [114.0579, 22.5431],
        locationName: 'Shenzhen Factory',
        locationType: 'factory'
      },
      destination: {
        coordinates: [121.4737, 31.2304],
        locationName: 'Shanghai Warehouse',
        locationType: 'warehouse'
      }
    }
  },
  {
    id: '5',
    poNumber: 'PO-2023-089',
    supplier: 'Shanghai Tech Co.',
    quantity: 4000,
    status: 'Completed',
    eta: '2024-10-15',
    createdAt: '2024-09-01',
    totalValue: 52000,
    items: [
      { sku: 'SKU-007', productName: 'Keyboard', quantity: 4000, unitPrice: 13.0 },
    ],
    location: {
      origin: {
        coordinates: [121.4737, 31.2304],
        locationName: 'Shanghai Factory',
        locationType: 'factory'
      },
      destination: {
        coordinates: [114.1694, 22.3193],
        locationName: 'Hong Kong Warehouse',
        locationType: 'warehouse'
      }
    }
  },
]

export const mockShipmentCosts: ShipmentCost[] = [
  {
    id: '1',
    category: 'Freight',
    description: 'Ocean freight - 1x40HC container',
    amount: 3500,
    currency: 'USD',
    isPaid: true,
  },
  {
    id: '2',
    category: 'Documentation',
    description: 'Bill of Lading, Certificate of Origin',
    amount: 250,
    currency: 'USD',
    isPaid: true,
  },
  {
    id: '3',
    category: 'Port Charges',
    description: 'Terminal handling charges - Origin',
    amount: 450,
    currency: 'USD',
    isPaid: true,
  },
  {
    id: '4',
    category: 'Customs',
    description: 'Customs clearance & duties',
    amount: 1200,
    currency: 'USD',
    isPaid: false,
    dueDate: '2024-12-15',
  },
  {
    id: '5',
    category: 'Port Charges',
    description: 'Terminal handling charges - Destination',
    amount: 550,
    currency: 'USD',
    isPaid: false,
    dueDate: '2024-12-16',
  },
  {
    id: '6',
    category: 'Inland Transport',
    description: 'Trucking to warehouse',
    amount: 380,
    currency: 'USD',
    isPaid: false,
    dueDate: '2024-12-17',
  },
  {
    id: '7',
    category: 'Insurance',
    description: 'Cargo insurance',
    amount: 150,
    currency: 'USD',
    isPaid: true,
  },
]

export const mockShipments: Shipment[] = [
  {
    id: 'ship-001',
    shipmentNumber: 'SHIP-2024-001',
    containerNo: 'CMAU1234567',
    blNo: 'BL-001-2024',
    vessel: 'CMA CGM THALASSA',
    voyage: 'TH2411',
    currentStatus: 'In Transit',
    isDelayed: false,
    isCompleted: false,
    poNumbers: ['PO-2024-001'],
    totalCost: 6480,
    ports: [
      { code: 'CNSZX', name: 'Shenzhen Port', city: 'Shenzhen', country: 'China', type: 'origin' },
      { code: 'HKHKG', name: 'Hong Kong Port', city: 'Hong Kong', country: 'Hong Kong', type: 'transit' },
      { code: 'JPTYO', name: 'Tokyo Port', city: 'Tokyo', country: 'Japan', type: 'transit' },
      { code: 'USALAX', name: 'Los Angeles Port', city: 'Los Angeles', country: 'USA', type: 'destination' },
    ],
    costs: mockShipmentCosts,
    route: {
      origin: 'Shenzhen, China',
      destination: 'Los Angeles, USA',
      transitPorts: ['Hong Kong', 'Tokyo'],
      etd: '2024-11-20',
      eta: '2024-12-15',
    },
    timeline: [
      {
        id: '1',
        status: 'Booking',
        description: 'Booking confirmed',
        location: 'Shenzhen',
        timestamp: '2024-11-15T10:00:00Z',
        completed: true,
      },
      {
        id: '2',
        status: 'Gate In',
        description: 'Container gate in at port',
        location: 'Shenzhen Port',
        timestamp: '2024-11-18T14:30:00Z',
        completed: true,
      },
      {
        id: '3',
        status: 'Vessel Loaded',
        description: 'Container loaded on vessel',
        location: 'Shenzhen Port',
        timestamp: '2024-11-20T08:00:00Z',
        completed: true,
      },
      {
        id: '4',
        status: 'Departed',
        description: 'Vessel departed from origin port',
        location: 'Shenzhen',
        timestamp: '2024-11-20T16:00:00Z',
        completed: true,
      },
      {
        id: '5',
        status: 'Transit Port',
        description: 'Vessel arrived at Hong Kong',
        location: 'Hong Kong',
        timestamp: '2024-11-22T12:00:00Z',
        completed: true,
      },
      {
        id: '6',
        status: 'In Transit',
        description: 'Container in transit to destination',
        location: 'Pacific Ocean',
        timestamp: '2024-11-25T00:00:00Z',
        completed: false,
      },
      {
        id: '7',
        status: 'Arrival',
        description: 'Vessel arriving at destination port',
        location: 'Los Angeles',
        timestamp: '2024-12-15T08:00:00Z',
        completed: false,
      },
      {
        id: '8',
        status: 'Customs Clearance',
        description: 'Customs processing',
        location: 'Los Angeles',
        timestamp: '2024-12-15T14:00:00Z',
        completed: false,
      },
      {
        id: '9',
        status: 'Released',
        description: 'Released from customs',
        location: 'Los Angeles',
        timestamp: '2024-12-16T10:00:00Z',
        completed: false,
      },
      {
        id: '10',
        status: 'Container Pickup',
        description: 'Container picked up from port',
        location: 'Los Angeles Port',
        timestamp: '2024-12-16T16:00:00Z',
        completed: false,
      },
      {
        id: '11',
        status: 'Delivered',
        description: 'Delivered to warehouse',
        location: '3PL Warehouse - LA',
        timestamp: '2024-12-17T10:00:00Z',
        completed: false,
      },
    ],
  },
  {
    id: 'ship-002',
    shipmentNumber: 'SHIP-2024-002',
    containerNo: 'MSCU7654321',
    blNo: 'BL-002-2024',
    vessel: 'MSC ATHENS',
    voyage: 'AT2412',
    currentStatus: 'Customs Clearance',
    isDelayed: true,
    isCompleted: false,
    poNumbers: ['PO-2024-003'],
    totalCost: 5850,
    ports: [
      { code: 'CNSGH', name: 'Shanghai Port', city: 'Shanghai', country: 'China', type: 'origin' },
      { code: 'SGSIN', name: 'Singapore Port', city: 'Singapore', country: 'Singapore', type: 'transit' },
      { code: 'USNYC', name: 'New York Port', city: 'New York', country: 'USA', type: 'destination' },
    ],
    costs: [
      { id: '1', category: 'Freight', description: 'Ocean freight - 1x40HC', amount: 3800, currency: 'USD', isPaid: true },
      { id: '2', category: 'Documentation', description: 'Documents', amount: 200, currency: 'USD', isPaid: true },
      { id: '3', category: 'Port Charges', description: 'Origin THC', amount: 400, currency: 'USD', isPaid: true },
      { id: '4', category: 'Customs', description: 'Customs clearance - Delayed', amount: 1200, currency: 'USD', isPaid: false, dueDate: '2024-12-12' },
      { id: '5', category: 'Inland Transport', description: 'Trucking', amount: 250, currency: 'USD', isPaid: false, dueDate: '2024-12-13' },
    ],
    route: {
      origin: 'Shanghai, China',
      destination: 'New York, USA',
      transitPorts: ['Singapore'],
      etd: '2024-11-05',
      eta: '2024-12-10',
    },
    timeline: [
      {
        id: '1',
        status: 'Booking',
        description: 'Booking confirmed',
        location: 'Shanghai',
        timestamp: '2024-11-01T10:00:00Z',
        completed: true,
      },
      {
        id: '2',
        status: 'Gate In',
        description: 'Container gate in at port',
        location: 'Shanghai Port',
        timestamp: '2024-11-03T14:30:00Z',
        completed: true,
      },
      {
        id: '3',
        status: 'Vessel Loaded',
        description: 'Container loaded on vessel',
        location: 'Shanghai Port',
        timestamp: '2024-11-05T08:00:00Z',
        completed: true,
      },
      {
        id: '4',
        status: 'Departed',
        description: 'Vessel departed',
        location: 'Shanghai',
        timestamp: '2024-11-05T18:00:00Z',
        completed: true,
      },
      {
        id: '5',
        status: 'Transit Port',
        description: 'Transited Singapore',
        location: 'Singapore',
        timestamp: '2024-11-12T10:00:00Z',
        completed: true,
      },
      {
        id: '6',
        status: 'Arrival',
        description: 'Vessel arrived at destination',
        location: 'New York',
        timestamp: '2024-12-08T10:00:00Z',
        completed: true,
      },
      {
        id: '7',
        status: 'Customs Clearance',
        description: 'Customs processing - Delayed',
        location: 'New York',
        timestamp: '2024-12-08T16:00:00Z',
        completed: false,
      },
      {
        id: '8',
        status: 'Released',
        description: 'Released from customs',
        location: 'New York',
        timestamp: '2024-12-12T10:00:00Z',
        completed: false,
      },
      {
        id: '9',
        status: 'Container Pickup',
        description: 'Container pickup scheduled',
        location: 'New York Port',
        timestamp: '2024-12-12T16:00:00Z',
        completed: false,
      },
      {
        id: '10',
        status: 'Delivered',
        description: 'Delivered to warehouse',
        location: '3PL Warehouse - NJ',
        timestamp: '2024-12-13T10:00:00Z',
        completed: false,
      },
    ],
  },
]

export const mockASNs: ASN[] = [
  {
    id: '1',
    asnNumber: 'ASN-2024-001',
    poNumber: 'PO-2024-001',
    expectedDate: '2024-12-17',
    status: 'In Transit',
    quantity: 5000,
    receivedQuantity: 0,
    appointmentDate: '2024-12-17T09:00:00Z',
  },
  {
    id: '2',
    asnNumber: 'ASN-2024-002',
    poNumber: 'PO-2024-003',
    expectedDate: '2024-12-13',
    status: 'Scheduled',
    quantity: 8000,
    receivedQuantity: 0,
    appointmentDate: '2024-12-13T14:00:00Z',
  },
  {
    id: '3',
    asnNumber: 'ASN-2023-089',
    poNumber: 'PO-2023-089',
    expectedDate: '2024-11-15',
    status: 'Completed',
    quantity: 4000,
    receivedQuantity: 4000,
    completedDate: '2024-11-15T16:30:00Z',
  },
]

export const mockMarketplaceStock: MarketplaceStock[] = [
  {
    marketplace: 'Amazon US',
    sku: 'SKU-001',
    productName: 'Wireless Mouse',
    fbaStock: 150,
    fbmStock: 50,
    salesVelocity: 25,
    daysOfStock: 8,
    needsReplenishment: true,
    unitCost: 12.50,
    totalValue: 2500,
  },
  {
    marketplace: 'Amazon US',
    sku: 'SKU-002',
    productName: 'USB Cable',
    fbaStock: 800,
    fbmStock: 200,
    salesVelocity: 40,
    daysOfStock: 25,
    needsReplenishment: false,
    unitCost: 3.20,
    totalValue: 3200,
  },
  {
    marketplace: 'Amazon US',
    sku: 'SKU-003',
    productName: 'Bluetooth Speaker',
    fbaStock: 50,
    fbmStock: 0,
    salesVelocity: 15,
    daysOfStock: 3,
    needsReplenishment: true,
    unitCost: 28.00,
    totalValue: 1400,
  },
  {
    marketplace: 'Amazon US',
    sku: 'SKU-004',
    productName: 'Phone Case',
    fbaStock: 1200,
    fbmStock: 300,
    salesVelocity: 60,
    daysOfStock: 25,
    needsReplenishment: false,
    unitCost: 4.50,
    totalValue: 6750,
  },
  {
    marketplace: 'Shopify',
    sku: 'SKU-005',
    productName: 'Screen Protector',
    fbaStock: 0,
    fbmStock: 2000,
    salesVelocity: 80,
    daysOfStock: 25,
    needsReplenishment: false,
    unitCost: 2.80,
    totalValue: 5600,
  },
  {
    marketplace: 'Amazon US',
    sku: 'SKU-006',
    productName: 'Power Bank',
    fbaStock: 80,
    fbmStock: 20,
    salesVelocity: 20,
    daysOfStock: 5,
    needsReplenishment: true,
    unitCost: 18.00,
    totalValue: 1800,
  },
]

// Warehouse Inventory Cost Data
export const mockWarehouseInventory: WarehouseInventory[] = [
  {
    warehouseId: 'W-001',
    warehouseName: 'Los Angeles Distribution Center',
    location: {
      coordinates: [-118.2437, 33.7405],
      locationName: 'Los Angeles, CA',
      locationType: 'distribution_center'
    },
    totalInventoryValue: 485000,
    costBreakdown: {
      holdingCost: 45000, // 资金占用成本 (年化9.3%)
      storageCost: 12000, // 仓储费用
      handlingCost: 8000, // 操作费用
      insuranceCost: 5000, // 保险费用
    },
    stockDetails: {
      fbaStock: 15000,
      fbmStock: 8000,
      totalUnits: 23000,
    },
    riskMetrics: {
      daysOfSupply: 45,
      slowMovingSKUs: 12,
      slowMovingValue: 89000,
      overstockRisk: 'Medium',
    },
  },
  {
    warehouseId: 'W-002',
    warehouseName: 'New York FBA Warehouse',
    location: {
      coordinates: [-74.0060, 40.7128],
      locationName: 'New York, NY',
      locationType: 'fba'
    },
    totalInventoryValue: 325000,
    costBreakdown: {
      holdingCost: 30000,
      storageCost: 15000,
      handlingCost: 6500,
      insuranceCost: 3500,
    },
    stockDetails: {
      fbaStock: 10000,
      fbmStock: 5000,
      totalUnits: 15000,
    },
    riskMetrics: {
      daysOfSupply: 38,
      slowMovingSKUs: 8,
      slowMovingValue: 45000,
      overstockRisk: 'Low',
    },
  },
  {
    warehouseId: 'W-003',
    warehouseName: 'Shanghai Logistics Hub',
    location: {
      coordinates: [121.4737, 31.2304],
      locationName: 'Shanghai, China',
      locationType: 'warehouse'
    },
    totalInventoryValue: 180000,
    costBreakdown: {
      holdingCost: 16000,
      storageCost: 5000,
      handlingCost: 4000,
      insuranceCost: 2000,
    },
    stockDetails: {
      fbaStock: 0,
      fbmStock: 12000,
      totalUnits: 12000,
    },
    riskMetrics: {
      daysOfSupply: 30,
      slowMovingSKUs: 5,
      slowMovingValue: 22000,
      overstockRisk: 'Low',
    },
  },
  {
    warehouseId: 'W-007',
    warehouseName: 'Hong Kong Distribution',
    location: {
      coordinates: [114.1694, 22.3193],
      locationName: 'Hong Kong',
      locationType: 'warehouse'
    },
    totalInventoryValue: 95000,
    costBreakdown: {
      holdingCost: 8500,
      storageCost: 6000,
      handlingCost: 3000,
      insuranceCost: 1500,
    },
    stockDetails: {
      fbaStock: 0,
      fbmStock: 5000,
      totalUnits: 5000,
    },
    riskMetrics: {
      daysOfSupply: 25,
      slowMovingSKUs: 3,
      slowMovingValue: 12000,
      overstockRisk: 'Low',
    },
  },
]

// In-Transit Inventory Data
export const mockInTransitInventory: InTransitInventory[] = [
  {
    shipmentId: 'ship-001',
    shipmentNumber: 'SHIP-2024-001',
    cargoValue: 125000,
    estimatedArrival: '2025-04-04',
    destinationWarehouse: 'Los Angeles Distribution Center',
    currentLocation: 'Pacific Ocean',
    coordinates: [150, 25],
    associatedPOs: ['PO-3R34D', 'PO-3458A', 'PO-4568E', 'PO-4575B'],
  },
  {
    shipmentId: 'ship-002',
    shipmentNumber: 'SHIP-2024-002',
    cargoValue: 85000,
    estimatedArrival: '2024-11-20',
    destinationWarehouse: 'Los Angeles Distribution Center',
    currentLocation: 'Port of Los Angeles',
    coordinates: [-118.24, 33.74],
    associatedPOs: ['PO-1234A', 'PO-1234B'],
  },
  {
    shipmentId: 'ship-003',
    shipmentNumber: 'SHIP-2024-003',
    cargoValue: 95000,
    estimatedArrival: '2024-12-05',
    destinationWarehouse: 'Rotterdam Port Warehouse',
    currentLocation: 'Indian Ocean',
    coordinates: [80, 10],
    associatedPOs: ['PO-9876X'],
  },
]
