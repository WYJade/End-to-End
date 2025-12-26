import { 
  SmallParcelOrder, 
  Warehouse, 
  CarrierNode, 
  ZipCodeData, 
  HeatmapData, 
  FulfillmentAnalysis,
  RegionalPerformance,
  SmallParcelDashboardData 
} from '../types/smallParcel'

// 美国主要城市坐标
const US_CITIES = {
  'Los Angeles, CA': [-118.2437, 34.0522],
  'New York, NY': [-74.0060, 40.7128],
  'Chicago, IL': [-87.6298, 41.8781],
  'Houston, TX': [-95.3698, 29.7604],
  'Phoenix, AZ': [-112.0740, 33.4484],
  'Philadelphia, PA': [-75.1652, 39.9526],
  'San Antonio, TX': [-98.4936, 29.4241],
  'San Diego, CA': [-117.1611, 32.7157],
  'Dallas, TX': [-96.7970, 32.7767],
  'San Jose, CA': [-121.8863, 37.3382],
  'Austin, TX': [-97.7431, 30.2672],
  'Jacksonville, FL': [-81.6557, 30.3322],
  'Fort Worth, TX': [-97.3208, 32.7555],
  'Columbus, OH': [-82.9988, 39.9612],
  'Charlotte, NC': [-80.8431, 35.2271],
  'San Francisco, CA': [-122.4194, 37.7749],
  'Indianapolis, IN': [-86.1581, 39.7684],
  'Seattle, WA': [-122.3321, 47.6062],
  'Denver, CO': [-104.9903, 39.7392],
  'Boston, MA': [-71.0589, 42.3601],
  'El Paso, TX': [-106.4850, 31.7619],
  'Detroit, MI': [-83.0458, 42.3314],
  'Nashville, TN': [-86.7816, 36.1627],
  'Portland, OR': [-122.6765, 45.5152],
  'Memphis, TN': [-90.0490, 35.1495],
  'Oklahoma City, OK': [-97.5164, 35.4676],
  'Las Vegas, NV': [-115.1398, 36.1699],
  'Louisville, KY': [-85.7585, 38.2527],
  'Baltimore, MD': [-76.6122, 39.2904],
  'Milwaukee, WI': [-87.9065, 43.0389],
  'Albuquerque, NM': [-106.6504, 35.0844],
  'Tucson, AZ': [-110.9265, 32.2226],
  'Fresno, CA': [-119.7871, 36.7378],
  'Mesa, AZ': [-111.8315, 33.4152],
  'Sacramento, CA': [-121.4686, 38.5816],
  'Atlanta, GA': [-84.3880, 33.7490],
  'Kansas City, MO': [-94.5786, 39.0997],
  'Colorado Springs, CO': [-104.8214, 38.8339],
  'Miami, FL': [-80.1918, 25.7617],
  'Raleigh, NC': [-78.6382, 35.7796],
  'Omaha, NE': [-95.9345, 41.2524],
  'Long Beach, CA': [-118.1937, 33.7701],
  'Virginia Beach, VA': [-75.9780, 36.8529],
  'Oakland, CA': [-122.2711, 37.8044],
  'Minneapolis, MN': [-93.2650, 44.9778],
  'Tulsa, OK': [-95.9928, 36.1540],
  'Tampa, FL': [-82.4572, 27.9506],
  'Arlington, TX': [-97.1081, 32.7357],
  'New Orleans, LA': [-90.0715, 29.9511]
} as const

// 生成仓库数据
export const mockWarehouses: Warehouse[] = [
  {
    id: 'WH-CA-LA',
    name: 'Los Angeles Distribution Center',
    address: '1234 Industrial Blvd',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90021',
    coordinates: [-118.2437, 34.0522],
    capacity: 50000,
    currentVolume: 35000,
    coverageZones: {
      oneDay: ['90001', '90002', '90003', '90210', '90211', '91201', '91202'],
      twoDay: ['94102', '94103', '95101', '95102', '89101', '89102']
    },
    operatingCost: 125000,
    avgShippingCost: {
      ground: 8.50,
      express: 15.25,
      overnight: 28.75
    }
  },
  {
    id: 'WH-TX-DAL',
    name: 'Dallas Fulfillment Center',
    address: '5678 Logistics Way',
    city: 'Dallas',
    state: 'TX',
    zipCode: '75201',
    coordinates: [-96.7970, 32.7767],
    capacity: 75000,
    currentVolume: 52000,
    coverageZones: {
      oneDay: ['75201', '75202', '75203', '77001', '77002', '78701', '78702'],
      twoDay: ['73301', '73302', '87101', '87102', '80201', '80202']
    },
    operatingCost: 98000,
    avgShippingCost: {
      ground: 7.25,
      express: 13.50,
      overnight: 25.00
    }
  },
  {
    id: 'WH-NY-NYC',
    name: 'New York Metro Hub',
    address: '9012 Commerce Ave',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    coordinates: [-74.0060, 40.7128],
    capacity: 40000,
    currentVolume: 38000,
    coverageZones: {
      oneDay: ['10001', '10002', '10003', '07001', '07002', '06001', '06002'],
      twoDay: ['02101', '02102', '19101', '19102', '20001', '20002']
    },
    operatingCost: 145000,
    avgShippingCost: {
      ground: 9.75,
      express: 17.25,
      overnight: 32.50
    }
  },
  {
    id: 'WH-IL-CHI',
    name: 'Chicago Central Hub',
    address: '3456 Distribution Dr',
    city: 'Chicago',
    state: 'IL',
    zipCode: '60601',
    coordinates: [-87.6298, 41.8781],
    capacity: 60000,
    currentVolume: 45000,
    coverageZones: {
      oneDay: ['60601', '60602', '60603', '53201', '53202', '48201', '48202'],
      twoDay: ['55401', '55402', '63101', '63102', '46201', '46202']
    },
    operatingCost: 110000,
    avgShippingCost: {
      ground: 8.00,
      express: 14.75,
      overnight: 27.25
    }
  },
  {
    id: 'WH-GA-ATL',
    name: 'Atlanta Southeast Hub',
    address: '7890 Freight Blvd',
    city: 'Atlanta',
    state: 'GA',
    zipCode: '30301',
    coordinates: [-84.3880, 33.7490],
    capacity: 55000,
    currentVolume: 41000,
    coverageZones: {
      oneDay: ['30301', '30302', '30303', '32801', '32802', '28201', '28202'],
      twoDay: ['37201', '37202', '35201', '35202', '29401', '29402']
    },
    operatingCost: 95000,
    avgShippingCost: {
      ground: 7.50,
      express: 13.25,
      overnight: 24.75
    }
  }
]

// 生成载体节点数据
export const mockCarrierNodes: CarrierNode[] = [
  // UPS 节点
  {
    id: 'UPS-HUB-ATL',
    carrier: 'UPS',
    type: 'hub',
    name: 'UPS Worldport Atlanta',
    address: '1000 UPS Way',
    city: 'Atlanta',
    state: 'GA',
    coordinates: [-84.3880, 33.7490],
    dailyCapacity: 100000,
    currentLoad: 75000,
    serviceZipCodes: ['30301', '30302', '30303', '32801', '32802']
  },
  {
    id: 'UPS-FAC-LA',
    carrier: 'UPS',
    type: 'facility',
    name: 'UPS Los Angeles Facility',
    address: '2000 UPS Blvd',
    city: 'Los Angeles',
    state: 'CA',
    coordinates: [-118.2437, 34.0522],
    dailyCapacity: 50000,
    currentLoad: 42000,
    serviceZipCodes: ['90001', '90002', '90003', '90210', '90211']
  },
  // FedEx 节点
  {
    id: 'FEDEX-HUB-MEM',
    carrier: 'FedEx',
    type: 'hub',
    name: 'FedEx Memphis SuperHub',
    address: '3000 FedEx Pkwy',
    city: 'Memphis',
    state: 'TN',
    coordinates: [-90.0490, 35.1495],
    dailyCapacity: 150000,
    currentLoad: 120000,
    serviceZipCodes: ['38101', '38102', '38103', '37201', '37202']
  },
  {
    id: 'FEDEX-FAC-NYC',
    carrier: 'FedEx',
    type: 'facility',
    name: 'FedEx New York Facility',
    address: '4000 FedEx Ave',
    city: 'New York',
    state: 'NY',
    coordinates: [-74.0060, 40.7128],
    dailyCapacity: 60000,
    currentLoad: 55000,
    serviceZipCodes: ['10001', '10002', '10003', '07001', '07002']
  },
  // USPS 节点
  {
    id: 'USPS-DC-CHI',
    carrier: 'USPS',
    type: 'delivery_center',
    name: 'USPS Chicago Processing Center',
    address: '5000 Postal Way',
    city: 'Chicago',
    state: 'IL',
    coordinates: [-87.6298, 41.8781],
    dailyCapacity: 80000,
    currentLoad: 65000,
    serviceZipCodes: ['60601', '60602', '60603', '53201', '53202']
  }
]

// 生成ZIP码数据
export const mockZipCodeData: ZipCodeData[] = [
  {
    zipCode: '90210',
    city: 'Beverly Hills',
    state: 'CA',
    coordinates: [-118.4065, 34.0901],
    orderVolume: {
      daily: 450,
      weekly: 3150,
      monthly: 13500
    },
    trend: 'increasing',
    trendPercentage: 15.2,
    avgDeliveryTime: 1.2,
    onTimeRate: 94.5,
    exceptionRate: 2.1
  },
  {
    zipCode: '10001',
    city: 'New York',
    state: 'NY',
    coordinates: [-73.9967, 40.7505],
    orderVolume: {
      daily: 680,
      weekly: 4760,
      monthly: 20400
    },
    trend: 'stable',
    trendPercentage: 2.1,
    avgDeliveryTime: 1.5,
    onTimeRate: 91.2,
    exceptionRate: 3.8
  },
  {
    zipCode: '60601',
    city: 'Chicago',
    state: 'IL',
    coordinates: [-87.6244, 41.8755],
    orderVolume: {
      daily: 320,
      weekly: 2240,
      monthly: 9600
    },
    trend: 'increasing',
    trendPercentage: 8.7,
    avgDeliveryTime: 1.8,
    onTimeRate: 89.3,
    exceptionRate: 4.2
  },
  {
    zipCode: '75201',
    city: 'Dallas',
    state: 'TX',
    coordinates: [-96.7969, 32.7767],
    orderVolume: {
      daily: 280,
      weekly: 1960,
      monthly: 8400
    },
    trend: 'decreasing',
    trendPercentage: -5.3,
    avgDeliveryTime: 2.1,
    onTimeRate: 87.6,
    exceptionRate: 5.1
  },
  {
    zipCode: '30301',
    city: 'Atlanta',
    state: 'GA',
    coordinates: [-84.3902, 33.7490],
    orderVolume: {
      daily: 195,
      weekly: 1365,
      monthly: 5850
    },
    trend: 'stable',
    trendPercentage: 1.2,
    avgDeliveryTime: 1.9,
    onTimeRate: 92.1,
    exceptionRate: 2.9
  }
]

// 生成热力图数据
export const mockHeatmapData: HeatmapData[] = mockZipCodeData.map(zip => ({
  zipCode: zip.zipCode,
  coordinates: zip.coordinates,
  intensity: Math.min(zip.orderVolume.daily / 500, 1), // 标准化到0-1
  orderCount: zip.orderVolume.daily,
  color: zip.orderVolume.daily > 400 ? '#dc2626' : 
         zip.orderVolume.daily > 250 ? '#ea580c' :
         zip.orderVolume.daily > 150 ? '#d97706' : '#65a30d'
}))

// 生成小包裹订单数据
export const mockSmallParcelOrders: SmallParcelOrder[] = Array.from({ length: 100 }, (_, i) => {
  const warehouses = mockWarehouses
  const warehouse = warehouses[i % warehouses.length]
  const zipCodes = mockZipCodeData
  const destination = zipCodes[i % zipCodes.length]
  
  const carriers: Array<'UPS' | 'FedEx' | 'USPS' | 'DHL'> = ['UPS', 'FedEx', 'USPS', 'DHL']
  const statuses: Array<'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'exception' | 'pending'> = 
    ['picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'exception', 'pending']
  const serviceTypes: Array<'ground' | 'express' | 'overnight' | 'priority'> = 
    ['ground', 'express', 'overnight', 'priority']
  
  const carrier = carriers[i % carriers.length]
  const status = statuses[i % statuses.length]
  const serviceType = serviceTypes[i % serviceTypes.length]
  
  const orderDate = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
  const pickupDate = status !== 'pending' ? new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000).toISOString() : undefined
  
  return {
    id: `SP-${String(i + 1).padStart(6, '0')}`,
    trackingNumber: `1Z${Math.random().toString(36).substr(2, 16).toUpperCase()}`,
    orderId: `ORD-${String(i + 1).padStart(8, '0')}`,
    customerId: `CUST-${String((i % 50) + 1).padStart(6, '0')}`,
    customerName: `Customer ${i + 1}`,
    status,
    carrier,
    serviceType,
    
    origin: {
      warehouseId: warehouse.id,
      warehouseName: warehouse.name,
      address: warehouse.address,
      city: warehouse.city,
      state: warehouse.state,
      zipCode: warehouse.zipCode,
      coordinates: warehouse.coordinates
    },
    
    destination: {
      address: `${Math.floor(Math.random() * 9999) + 1} Main St`,
      city: destination.city,
      state: destination.state,
      zipCode: destination.zipCode,
      coordinates: destination.coordinates
    },
    
    orderDate,
    pickupDate,
    estimatedDelivery: new Date(Date.now() + Math.random() * 5 * 24 * 60 * 60 * 1000).toISOString(),
    actualDelivery: status === 'delivered' ? new Date(Date.now() - Math.random() * 2 * 24 * 60 * 60 * 1000).toISOString() : undefined,
    
    weight: Math.round((Math.random() * 50 + 1) * 100) / 100,
    dimensions: {
      length: Math.round((Math.random() * 20 + 5) * 100) / 100,
      width: Math.round((Math.random() * 15 + 5) * 100) / 100,
      height: Math.round((Math.random() * 10 + 3) * 100) / 100
    },
    
    shippingCost: Math.round((Math.random() * 25 + 5) * 100) / 100,
    zone: `Zone ${Math.floor(Math.random() * 8) + 1}`,
    
    route: status !== 'pending' ? [
      {
        timestamp: orderDate,
        location: `${warehouse.city}, ${warehouse.state}`,
        status: 'Order Created',
        description: 'Order has been created and is being prepared for shipment',
        coordinates: warehouse.coordinates
      },
      ...(pickupDate ? [{
        timestamp: pickupDate,
        location: `${warehouse.city}, ${warehouse.state}`,
        status: 'Picked Up',
        description: `Package picked up by ${carrier}`,
        coordinates: warehouse.coordinates
      }] : []),
      ...(status === 'delivered' ? [{
        timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
        location: `${destination.city}, ${destination.state}`,
        status: 'Delivered',
        description: 'Package delivered successfully',
        coordinates: destination.coordinates
      }] : [])
    ] : undefined,
    
    exception: status === 'exception' ? {
      type: ['delay', 'damage', 'lost', 'address_issue', 'weather', 'carrier_issue'][Math.floor(Math.random() * 6)] as any,
      description: 'Package delayed due to weather conditions',
      timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString()
    } : undefined
  }
})

// 生成履约分析数据
export const mockFulfillmentAnalysis: FulfillmentAnalysis[] = mockZipCodeData.map((zip, i) => ({
  orderId: `ORD-${String(i + 1).padStart(8, '0')}`,
  destination: {
    zipCode: zip.zipCode,
    coordinates: zip.coordinates
  },
  warehouseOptions: mockWarehouses.map(warehouse => {
    const distance = Math.sqrt(
      Math.pow(warehouse.coordinates[0] - zip.coordinates[0], 2) +
      Math.pow(warehouse.coordinates[1] - zip.coordinates[1], 2)
    )
    
    const baseCost = warehouse.avgShippingCost
    const distanceMultiplier = 1 + (distance * 0.1)
    
    return {
      warehouseId: warehouse.id,
      warehouseName: warehouse.name,
      shippingCost: {
        ground: Math.round(baseCost.ground * distanceMultiplier * 100) / 100,
        express: Math.round(baseCost.express * distanceMultiplier * 100) / 100,
        overnight: Math.round(baseCost.overnight * distanceMultiplier * 100) / 100
      },
      transitTime: {
        ground: Math.ceil(distance * 0.5 + 1),
        express: Math.ceil(distance * 0.3 + 1),
        overnight: 1
      },
      recommendation: distance < 5 ? 'best_speed' : 
                     distance < 10 ? 'balanced' : 
                     distance < 20 ? 'best_cost' : 'not_recommended',
      score: Math.max(0, Math.min(100, 100 - (distance * 5)))
    }
  }),
  recommendedWarehouse: mockWarehouses[0].id,
  reason: 'Best balance of cost and delivery time'
}))

// 生成区域性能数据
export const mockRegionalPerformance: RegionalPerformance[] = [
  {
    region: 'California',
    coordinates: [-119.4179, 36.7783],
    metrics: {
      totalOrders: 15420,
      onTimeDeliveryRate: 92.3,
      avgDeliveryTime: 1.8,
      exceptionRate: 3.2,
      customerSatisfaction: 4.6
    },
    trends: {
      orderGrowth: 12.5,
      performanceChange: -2.1
    },
    issues: [
      {
        type: 'carrier_delay',
        severity: 'medium',
        description: 'UPS experiencing delays in LA metro area',
        affectedOrders: 245
      }
    ]
  },
  {
    region: 'Texas',
    coordinates: [-99.9018, 31.9686],
    metrics: {
      totalOrders: 12850,
      onTimeDeliveryRate: 89.7,
      avgDeliveryTime: 2.1,
      exceptionRate: 4.8,
      customerSatisfaction: 4.3
    },
    trends: {
      orderGrowth: -3.2,
      performanceChange: 1.8
    },
    issues: [
      {
        type: 'weather',
        severity: 'high',
        description: 'Severe weather affecting deliveries statewide',
        affectedOrders: 892
      }
    ]
  },
  {
    region: 'New York',
    coordinates: [-74.2179, 43.2994],
    metrics: {
      totalOrders: 18650,
      onTimeDeliveryRate: 88.9,
      avgDeliveryTime: 2.3,
      exceptionRate: 5.1,
      customerSatisfaction: 4.2
    },
    trends: {
      orderGrowth: 8.7,
      performanceChange: -1.5
    },
    issues: [
      {
        type: 'address_quality',
        severity: 'medium',
        description: 'High rate of incorrect addresses in NYC',
        affectedOrders: 156
      }
    ]
  }
]

// 组合所有数据
export const mockSmallParcelDashboardData: SmallParcelDashboardData = {
  heatmapData: mockHeatmapData,
  fulfillmentData: {
    orders: mockSmallParcelOrders,
    warehouses: mockWarehouses,
    carrierNodes: mockCarrierNodes
  },
  coverageData: {
    warehouses: mockWarehouses,
    zipCodeData: mockZipCodeData,
    fulfillmentAnalysis: mockFulfillmentAnalysis
  },
  regionalPerformance: mockRegionalPerformance
}