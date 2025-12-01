/**
 * Mock Warehouse Data for Fulfillment
 * 用于显示可用的 Fulfillment 仓库
 */

export interface FulfillmentWarehouse {
  id: string
  name: string
  location: string
  coordinates: [number, number]
  fulfillmentMethods: ('FBA' | 'FBM' | 'Dropship')[]
  capacity: {
    total: number
    available: number
  }
  status: 'Active' | 'Inactive' | 'Full'
  region: string
}

export const mockFulfillmentWarehouses: FulfillmentWarehouse[] = [
  {
    id: 'W-001',
    name: 'Los Angeles Distribution Center',
    location: 'Los Angeles, CA',
    coordinates: [-118.24, 33.74],
    fulfillmentMethods: ['FBM', 'Dropship'],
    capacity: {
      total: 50000,
      available: 25000
    },
    status: 'Active',
    region: 'West Coast'
  },
  {
    id: 'W-002',
    name: 'New York Warehouse',
    location: 'New York, NY',
    coordinates: [-74.0, 40.7],
    fulfillmentMethods: ['FBM', 'Dropship'],
    capacity: {
      total: 30000,
      available: 15000
    },
    status: 'Active',
    region: 'East Coast'
  },
  {
    id: 'W-003',
    name: 'Shanghai Logistics Hub',
    location: 'Shanghai, China',
    coordinates: [121.47, 31.23],
    fulfillmentMethods: ['FBM', 'Dropship'],
    capacity: {
      total: 40000,
      available: 20000
    },
    status: 'Active',
    region: 'Asia'
  },
  {
    id: 'W-004',
    name: 'Amazon FBA Warehouse - LAX5',
    location: 'Los Angeles, CA',
    coordinates: [-118.24, 33.74],
    fulfillmentMethods: ['FBA'],
    capacity: {
      total: 100000,
      available: 50000
    },
    status: 'Active',
    region: 'West Coast'
  },
  {
    id: 'W-005',
    name: 'Amazon FBA Warehouse - LHR1',
    location: 'London, UK',
    coordinates: [-0.13, 51.51],
    fulfillmentMethods: ['FBA'],
    capacity: {
      total: 80000,
      available: 40000
    },
    status: 'Active',
    region: 'Europe'
  },
  {
    id: 'W-006',
    name: 'Seattle Warehouse',
    location: 'Seattle, WA',
    coordinates: [-122.33, 47.61],
    fulfillmentMethods: ['FBM', 'Dropship'],
    capacity: {
      total: 25000,
      available: 12000
    },
    status: 'Active',
    region: 'West Coast'
  },
  {
    id: 'W-007',
    name: 'Chicago Distribution Center',
    location: 'Chicago, IL',
    coordinates: [-87.63, 41.88],
    fulfillmentMethods: ['FBM', 'Dropship'],
    capacity: {
      total: 35000,
      available: 18000
    },
    status: 'Active',
    region: 'Midwest'
  },
  {
    id: 'W-008',
    name: 'Third-party Fulfillment - CA',
    location: 'San Francisco, CA',
    coordinates: [-122.42, 37.77],
    fulfillmentMethods: ['Dropship'],
    capacity: {
      total: 20000,
      available: 10000
    },
    status: 'Active',
    region: 'West Coast'
  }
]

export function getAvailableFulfillmentWarehouses(fulfillmentMethod?: 'FBA' | 'FBM' | 'Dropship'): FulfillmentWarehouse[] {
  if (!fulfillmentMethod) {
    return mockFulfillmentWarehouses.filter(w => w.status === 'Active')
  }
  return mockFulfillmentWarehouses.filter(
    w => w.status === 'Active' && w.fulfillmentMethods.includes(fulfillmentMethod)
  )
}

export function getWarehouseById(id: string): FulfillmentWarehouse | undefined {
  return mockFulfillmentWarehouses.find(w => w.id === id)
}

