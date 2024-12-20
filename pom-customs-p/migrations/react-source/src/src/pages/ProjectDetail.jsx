import React, { useState } from 'react';

// 添加ShipmentModal组件
const ShipmentModal = ({ isVisible, onClose, shipment }) => {
  if (!isVisible) return null;

  // 模拟轨迹点数据
  const trackingPoints = [
    { status: 'Picked Up', location: 'Shanghai, China', time: '2024-02-20 10:30:00', completed: true },
    { status: 'Departed Facility', location: 'Shanghai, China', time: '2024-02-20 15:45:00', completed: true },
    { status: 'Arrived at Transit', location: 'Hong Kong, China', time: '2024-02-21 08:20:00', completed: true },
    { status: 'In Transit', location: 'Pacific Ocean', time: '2024-02-22 14:30:00', completed: true },
    { status: 'Customs Clearance', location: 'Los Angeles, USA', time: '2024-02-24 09:15:00', completed: false },
    { status: 'Out for Delivery', location: 'Los Angeles, USA', time: '', completed: false },
    { status: 'Delivered', location: 'Los Angeles, USA', time: '', completed: false }
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      zIndex: 1000,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{
        backgroundColor: '#1f1f1f',
        borderRadius: '8px',
        width: '90%',
        maxWidth: '1200px',
        maxHeight: '90vh',
        overflow: 'auto',
        padding: '24px'
      }}>
        {/* 标题和关闭按钮 */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#fff', margin: 0 }}>
            Shipment Tracking: {shipment.id}
          </h3>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              fontSize: '24px',
              cursor: 'pointer'
            }}
          >
            ×
          </button>
        </div>

        {/* 内容区域 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '24px'
        }}>
          {/* 左侧时间轴 */}
          <div style={{
            backgroundColor: '#141414',
            padding: '24px',
            borderRadius: '8px',
            border: '1px solid #303030'
          }}>
            <h4 style={{ color: '#fff', marginTop: 0, marginBottom: '16px' }}>
              Tracking Timeline
            </h4>
            <div style={{ position: 'relative' }}>
              {/* 垂直线 */}
              <div style={{
                position: 'absolute',
                left: '7px',
                top: '8px',
                bottom: '8px',
                width: '2px',
                backgroundColor: '#303030'
              }} />

              {/* 时间点 */}
              {trackingPoints.map((point, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    gap: '16px',
                    marginBottom: '24px',
                    position: 'relative'
                  }}
                >
                  {/* 圆点 */}
                  <div style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: point.completed ? '#7367f0' : '#303030',
                    zIndex: 1
                  }} />
                  
                  {/* 内容 */}
                  <div style={{ flex: 1 }}>
                    <div style={{ color: point.completed ? '#fff' : '#a2a3b7' }}>
                      {point.status}
                    </div>
                    <div style={{ 
                      color: point.completed ? '#a2a3b7' : '#666',
                      fontSize: '14px'
                    }}>
                      {point.location}
                    </div>
                    {point.time && (
                      <div style={{ 
                        color: point.completed ? '#a2a3b7' : '#666',
                        fontSize: '14px'
                      }}>
                        {point.time}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 右侧地图 */}
          <div style={{
            backgroundColor: '#141414',
            padding: '24px',
            borderRadius: '8px',
            border: '1px solid #303030'
          }}>
            <h4 style={{ color: '#fff', marginTop: 0, marginBottom: '16px' }}>
              Tracking Map
            </h4>
            <div style={{
              width: '100%',
              height: '400px',
              backgroundColor: '#1a1a1a',
              borderRadius: '8px',
              padding: '16px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* 简化的世界地图SVG */}
              <svg
                viewBox="0 0 1000 500"
                style={{
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  top: 0,
                  left: 0
                }}
              >
                {/* 世界地图轮廓 - 使用简化的路径 */}
                <path
                  d="M200,200 C250,180 300,190 350,200 L400,210 C450,220 500,220 550,210 L650,190 C700,180 750,185 800,200"
                  stroke="#303030"
                  strokeWidth="1"
                  fill="none"
                />

                {/* 主要大陆块 */}
                <g fill="#303030" opacity="0.1">
                  {/* 亚洲 */}
                  <path d="M650,150 Q700,180 750,150 Q800,120 850,150 L850,250 L650,250 Z" />
                  {/* 北美洲 */}
                  <path d="M150,150 Q200,180 250,150 Q300,120 350,150 L350,250 L150,250 Z" />
                  {/* 欧洲 */}
                  <path d="M450,170 Q500,190 550,170 Q580,150 600,170 L600,250 L450,250 Z" />
                </g>

                {/* 运输路线 - 虚线背景 */}
                <path
                  d="M680,200 Q500,150 320,200"
                  stroke="#303030"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  fill="none"
                />

                {/* 已完成的运输路线 */}
                <path
                  d="M680,200 Q580,180 480,190"
                  stroke="#7367f0"
                  strokeWidth="2"
                  fill="none"
                />

                {/* 起点 - 上海 */}
                <circle cx="680" cy="200" r="6" fill="#28c76f" />
                <text x="680" y="185" fill="#fff" fontSize="12" textAnchor="middle">Shanghai</text>

                {/* 中转点 - 香港 */}
                <circle cx="650" cy="220" r="6" fill="#7367f0" />
                <text x="650" y="235" fill="#fff" fontSize="12" textAnchor="middle">Hong Kong</text>

                {/* 当前位置 - 太平洋 */}
                <circle cx="480" cy="190" r="6" fill="#ff9f43">
                  <animate
                    attributeName="r"
                    values="6;8;6"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
                <text x="480" y="175" fill="#fff" fontSize="12" textAnchor="middle">Pacific Ocean</text>

                {/* 目的地 - 洛杉矶 */}
                <circle cx="320" cy="200" r="6" fill="#ea5455" />
                <text x="320" y="185" fill="#fff" fontSize="12" textAnchor="middle">Los Angeles</text>
              </svg>

              {/* 地图信息 */}
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                color: '#a2a3b7',
                fontSize: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                backgroundColor: 'rgba(20, 20, 20, 0.8)',
                padding: '12px',
                borderRadius: '6px'
              }}>
                <div>Est. Arrival: 2024-02-28</div>
                <div>Distance: 6,500 miles</div>
                <div>Current Status: In Transit</div>
              </div>

              {/* 图例 */}
              <div style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                color: '#a2a3b7',
                fontSize: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                backgroundColor: 'rgba(20, 20, 20, 0.8)',
                padding: '12px',
                borderRadius: '6px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#28c76f' }}></div>
                  <span>Origin</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#7367f0' }}></div>
                  <span>Transit Point</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ff9f43' }}></div>
                  <span>Current Location</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ea5455' }}></div>
                  <span>Destination</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectDetail = ({ onNavigate }) => {
  // 添加标签页状态
  const [activeTab, setActiveTab] = useState('products');
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [showShipmentModal, setShowShipmentModal] = useState(false);

  // 模拟项目数据
  const projectData = {
    id: 'PRJ001',
    name: 'Project Alpha',
    description: 'E-commerce platform development',
    status: 'In Progress',
    poNo: 'PO-2024-001',
    soNo: 'SO-2024-001',
    shipmentNo: 'SHP-2024-001',
    createdDate: '2024-02-20',
    updatedDate: '2024-02-25',
    products: [
      {
        id: 'SKR752550388',
        name: 'Windows $34.95',
        quantity: 2,
        price: '$49.99'
      },
      {
        id: 'SKR752550389',
        name: 'Office 365',
        quantity: 1,
        price: '$69.99'
      }
    ]
  };

  // 处理点击shipment编号
  const handleShipmentClick = (shipment) => {
    setSelectedShipment(shipment);
    setShowShipmentModal(true);
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      {/* 标题和返回按钮 */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {/* 返回按钮 */}
        <button
          onClick={() => onNavigate('ProjectList')}
          style={{
            background: 'none',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
        </button>

        <h2 style={{ 
          color: '#fff', 
          margin: 0,
          fontSize: '20px',
          fontWeight: 500
        }}>
          Project Detail
        </h2>
      </div>

      {/* 项目基本信息 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginBottom: '24px'
      }}>
        <h3 style={{ 
          color: '#fff',
          margin: '0 0 16px 0',
          fontSize: '16px'
        }}>
          PROJECT INFORMATION
        </h3>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px'
        }}>
          <div>
            <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>Project ID</div>
            <div style={{ color: '#fff' }}>{projectData.id}</div>
          </div>
          <div>
            <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>Project Name</div>
            <div style={{ color: '#fff' }}>{projectData.name}</div>
          </div>
          <div>
            <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>Status</div>
            <div style={{ color: '#fff' }}>{projectData.status}</div>
          </div>
          <div>
            <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>PO No.</div>
            <div style={{ color: '#fff' }}>{projectData.poNo}</div>
          </div>
          <div>
            <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>SO No.</div>
            <div style={{ color: '#fff' }}>{projectData.soNo}</div>
          </div>
          <div>
            <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>Shipment No.</div>
            <div style={{ color: '#fff' }}>{projectData.shipmentNo}</div>
          </div>
          <div>
            <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>Created Date</div>
            <div style={{ color: '#fff' }}>{projectData.createdDate}</div>
          </div>
          <div>
            <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>Updated Date</div>
            <div style={{ color: '#fff' }}>{projectData.updatedDate}</div>
          </div>
        </div>
      </div>

      {/* 项目描述 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginBottom: '24px'
      }}>
        <h3 style={{ 
          color: '#fff',
          margin: '0 0 16px 0',
          fontSize: '16px'
        }}>
          DESCRIPTION
        </h3>
        <div style={{ color: '#fff' }}>
          {projectData.description}
        </div>
      </div>

      {/* 将Products和Shipments合并为标签页 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030'
      }}>
        {/* 标签页切换按钮 */}
        <div style={{ 
          display: 'flex',
          gap: '2px',
          marginBottom: '24px',
          backgroundColor: '#141414',
          padding: '4px',
          borderRadius: '8px',
          width: 'fit-content'
        }}>
          <div
            onClick={() => setActiveTab('products')}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              backgroundColor: activeTab === 'products' ? '#7367f0' : 'transparent',
              color: activeTab === 'products' ? '#fff' : '#a2a3b7',
              transition: 'all 0.3s'
            }}
          >
            Products
          </div>
          <div
            onClick={() => setActiveTab('shipments')}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              backgroundColor: activeTab === 'shipments' ? '#7367f0' : 'transparent',
              color: activeTab === 'shipments' ? '#fff' : '#a2a3b7',
              transition: 'all 0.3s'
            }}
          >
            Shipments
          </div>
        </div>

        {/* Products内容 */}
        {activeTab === 'products' && (
          <>
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '16px',
              padding: '12px 0',
              borderBottom: '1px solid #303030',
              color: '#a2a3b7',
              fontWeight: 500
            }}>
              <div>PRODUCT ID</div>
              <div>PRODUCT NAME</div>
              <div>QUANTITY</div>
              <div>PRICE</div>
            </div>

            {projectData.products.map((product, index) => (
              <div 
                key={product.id}
                style={{ 
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '16px',
                  padding: '12px 0',
                  borderBottom: '1px solid #303030',
                  color: '#fff',
                  backgroundColor: index % 2 === 0 ? '#141414' : '#1a1a1a'
                }}
              >
                <div>{product.id}</div>
                <div>{product.name}</div>
                <div>{product.quantity}</div>
                <div>{product.price}</div>
              </div>
            ))}
          </>
        )}

        {/* Shipments内容 */}
        {activeTab === 'shipments' && (
          <>
            {/* 每个shipment的容器 */}
            {[
              {
                id: 'SHP-001',
                carrier: 'DHL',
                origin: 'Shanghai',
                destination: 'Los Angeles',
                status: 'In Transit',
                poNo: 'PO-2024-001',
                createdDate: '2024-02-20',
                updatedDate: '2024-02-25',
                products: [
                  {
                    id: 'SKR752550388',
                    name: 'Windows $34.95',
                    quantity: 2,
                    image: 'path/to/image1'
                  },
                  {
                    id: 'SKR752550389',
                    name: 'Office 365',
                    quantity: 1,
                    image: 'path/to/image2'
                  }
                ]
              },
              {
                id: 'SHP-002',
                carrier: 'FedEx',
                origin: 'Hong Kong',
                destination: 'New York',
                status: 'Delivered',
                poNo: 'PO-2024-002',
                createdDate: '2024-02-18',
                updatedDate: '2024-02-23',
                products: [
                  {
                    id: 'SKR752550388',
                    name: 'Windows $34.95',
                    quantity: 1,
                    image: 'path/to/image1'
                  }
                ]
              }
            ].map((shipment, shipmentIndex) => (
              <div 
                key={shipment.id}
                style={{
                  marginBottom: shipmentIndex === 0 ? '32px' : '0'
                }}
              >
                {/* Shipment表头 */}
                <div style={{ 
                  display: 'grid',
                  gridTemplateColumns: 'repeat(10, 1fr)',
                  gap: '16px',
                  padding: '12px 0',
                  borderBottom: '1px solid #303030',
                  color: '#a2a3b7',
                  fontWeight: 500
                }}>
                  <div>SHIPMENT NO.</div>
                  <div>CARRIER</div>
                  <div>ORIGIN</div>
                  <div>DESTINATION</div>
                  <div>STATUS</div>
                  <div>PO NO.</div>
                  <div>BOL</div>
                  <div>CREATED DATE</div>
                  <div>UPDATED DATE</div>
                  <div>ACTION</div>
                </div>

                {/* Shipment信息 */}
                <div 
                  style={{ 
                    display: 'grid',
                    gridTemplateColumns: 'repeat(10, 1fr)',
                    gap: '16px',
                    padding: '12px 0',
                    borderBottom: '1px solid #303030',
                    color: '#fff',
                    backgroundColor: '#141414'
                  }}
                >
                  <div 
                    onClick={() => handleShipmentClick(shipment)}
                    style={{
                      color: '#7367f0',
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                  >
                    {shipment.id}
                  </div>
                  <div>{shipment.carrier}</div>
                  <div>{shipment.origin}</div>
                  <div>{shipment.destination}</div>
                  <div>{shipment.status}</div>
                  <div>{shipment.poNo}</div>
                  <div>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        // 这里添加下载BOL的逻辑
                        console.log('Downloading BOL for shipment:', shipment.id);
                      }}
                      style={{
                        color: '#7367f0',
                        textDecoration: 'underline',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <svg 
                        viewBox="0 0 24 24" 
                        width="16" 
                        height="16" 
                        fill="currentColor"
                        style={{ marginTop: '2px' }}
                      >
                        <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
                      </svg>
                      Download
                    </a>
                  </div>
                  <div>{shipment.createdDate}</div>
                  <div>{shipment.updatedDate}</div>
                  <div>
                    <button
                      style={{
                        backgroundColor: '#7367f0',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '4px 8px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      Go to shipment page
                    </button>
                  </div>
                </div>

                {/* 该Shipment包含的商品列表 */}
                <div style={{ 
                  marginTop: '16px',
                  marginLeft: '24px',
                  borderLeft: '2px solid #303030',
                  paddingLeft: '24px'
                }}>
                  <div style={{ 
                    color: '#a2a3b7',
                    marginBottom: '16px',
                    fontSize: '14px'
                  }}>
                    Products in this shipment:
                  </div>
                  {shipment.products.map((product, productIndex) => (
                    <div
                      key={`${shipment.id}-${product.id}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        padding: '12px',
                        backgroundColor: productIndex % 2 === 0 ? '#1a1a1a' : '#141414',
                        borderRadius: '6px',
                        marginBottom: '8px'
                      }}
                    >
                      <div style={{
                        width: '48px',
                        height: '48px',
                        backgroundColor: '#141414',
                        borderRadius: '4px'
                      }}>
                        <img
                          src={product.image}
                          alt={product.name}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: '4px'
                          }}
                        />
                      </div>
                      <div>
                        <div style={{ color: '#fff', marginBottom: '4px' }}>{product.name}</div>
                        <div style={{ color: '#a2a3b7', fontSize: '14px' }}>
                          ID: {product.id} | Quantity: {product.quantity}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* 添加ShipmentModal */}
      <ShipmentModal
        isVisible={showShipmentModal}
        onClose={() => setShowShipmentModal(false)}
        shipment={selectedShipment}
      />
    </div>
  );
};

export default ProjectDetail; 