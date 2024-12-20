import React, { useState } from 'react';

const ShipmentDetail = ({ onNavigate }) => {
  // 模拟数据
  const mockData = {
    shipper: {
      name: "Shanghai Trading Co., Ltd",
      email: "contact@shanghaitrading.com",
      phoneNumber: "+86 21 1234 5678",
      country: "China",
      stateProvince: "Shanghai",
      city: "Shanghai",
      address: "No. 888 Pudong Avenue, Pudong New Area",
      zipCode: "200120",
      serviceMode: "cy" // Container yard (CY)
    },
    consignee: {
      name: "US Import Services Inc.",
      email: "operations@usimport.com",
      phoneNumber: "+1 213 555 0123",
      country: "United States",
      stateProvince: "California",
      city: "Los Angeles",
      address: "1234 Harbor Boulevard, Suite 500",
      zipCode: "90731",
      serviceMode: "sd" // Store door (SD)
    },
    products: [
      {
        id: 1,
        product: 'Product A',
        unitPrice: '100.00',
        qty: '10',
        deliveryOrderPrice: '1000.00',
        deliveryOrderDiscount: '50.00',
        total: '950.00'
      }
    ],
    containers: [
      {
        id: 1,
        containerNo: 'CONT123456',
        containerType: '40 Dry Standard',
        weight: '1000',
        volume: '67.7',
        packageQty: '100',
        sealNo: 'SEAL123456'
      }
    ],
    carrier: {
      carrier: 'COSCO Shipping',
      shipMethod: 'Sea',
      vesselName: 'COSCO SHIPPING AQUARIUS',
      voyageFlightNo: 'VOY123456',
      etd: '2024-02-01',
      eta: '2024-02-15',
      additionalServices: {
        customsClearance: true,
        insurance: false,
        warehousing: true,
        packing: false
      }
    },
    reference: {
      referenceNo: 'REF20240101001',
      poNo: 'PO20240101ABC',
      bolNo: 'BOL20240101XYZ'
    }
  };

  // 添加状态管理
  const [timelineStatus, setTimelineStatus] = useState('Created');

  // 获取节点索引的辅助函数
  const getNodeIndex = (status) => {
    const statusMap = {
      'Created': 0,
      'Booked': 1,
      'At Origin': 2,
      'Customs Clearance': 3,
      'At Destination': 4,
      'Delivered': 5
    };
    return statusMap[status] || 0;
  };

  // 修改timelineNodes的定义，使用当前状态的索引来决定节点是否激活
  const timelineNodes = [
    { id: 1, label: 'Created', active: getNodeIndex(timelineStatus) >= 0 },
    { id: 2, label: 'Booked', active: getNodeIndex(timelineStatus) >= 1 },
    { id: 3, label: 'At Origin', active: getNodeIndex(timelineStatus) >= 2 },
    { id: 4, label: 'Customs Clearance', active: getNodeIndex(timelineStatus) >= 3 },
    { id: 5, label: 'At Destination', active: getNodeIndex(timelineStatus) >= 4 },
    { id: 6, label: 'Delivered', active: getNodeIndex(timelineStatus) >= 5 }
  ];

  // 在组件顶部添加状态
  const [showActionMenu, setShowActionMenu] = useState(false);

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      {/* 标题和返回按钮 */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <button
          onClick={() => onNavigate && onNavigate('InternationalShipment')}
          style={{
            background: 'none',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            fontSize: '24px'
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
          fontWeight: 500,
          flex: 1
        }}>
          Shipment Detail
        </h2>

        <div style={{ position: 'relative' }}>  {/* 添加相对定位容器 */}
          <button
            onClick={() => setShowActionMenu(!showActionMenu)}
            style={{
              backgroundColor: '#7367f0',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Action
          </button>

          {/* Action下拉菜单 */}
          {showActionMenu && (
            <div style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '4px',
              backgroundColor: '#1f1f1f',
              border: '1px solid #303030',
              borderRadius: '6px',
              padding: '8px 0',
              minWidth: '200px',
              zIndex: 1000,
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
              {[
                'Mark as Booked',
                'Mark as At Origin',
                'Mark as Customs Clearance',
                'Mark as At Destination',
                'Mark as Delivered'
              ].map((action, index) => (
                <button
                  key={index}
                  onClick={() => {
                    const newStatus = action.replace('Mark as ', '');
                    setTimelineStatus(newStatus);
                    setShowActionMenu(false);
                  }}
                  style={{
                    width: '100%',
                    padding: '8px 16px',
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: '#fff',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '14px',
                    ':hover': {
                      backgroundColor: '#141414'
                    }
                  }}
                >
                  {action}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 时间节点 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginBottom: '24px'
      }}>
        <div style={{ 
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative'
        }}>
          {/* 连接线 */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '0',
            right: '0',
            height: '2px',
            backgroundColor: '#303030',
            zIndex: 1
          }} />

          {/* 节点 */}
          {timelineNodes.map((node, index) => (
            <div 
              key={node.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
                zIndex: 2
              }}
            >
              {/* 节点圆圈 */}
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: node.active ? '#7367f0' : '#141414',
                border: `2px solid ${node.active ? '#7367f0' : '#303030'}`,
                marginBottom: '8px'
              }} />
              
              {/* 节点文字 */}
              <span style={{
                color: node.active ? '#7367f0' : '#a2a3b7',
                fontSize: '14px',
                whiteSpace: 'nowrap'
              }}>
                {node.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Shipper和Consignee区域 */}
      <div style={{ display: 'flex', gap: '24px' }}>
        {/* Shipper区域 */}
        <div style={{ 
          flex: 1,
          backgroundColor: '#1f1f1f',
          padding: '24px',
          borderRadius: '8px',
          border: '1px solid #303030'
        }}>
          <h3 style={{ 
            color: '#fff',
            margin: '0 0 24px 0',
            fontSize: '16px',
            fontWeight: 500
          }}>
            Shipper Information
          </h3>

          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '16px'
          }}>
            {/* Name */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Name
              </label>
              <input 
                type="text"
                value={mockData.shipper.name}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* Email */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Email
              </label>
              <input 
                type="email"
                value={mockData.shipper.email}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* Phone Number */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Phone Number
              </label>
              <input 
                type="tel"
                value={mockData.shipper.phoneNumber}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* Country */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Country
              </label>
              <input 
                type="text"
                value={mockData.shipper.country}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* State/Province */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                State/Province
              </label>
              <input 
                type="text"
                value={mockData.shipper.stateProvince}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* City */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                City
              </label>
              <input 
                type="text"
                value={mockData.shipper.city}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* Address */}
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Address
              </label>
              <input 
                type="text"
                value={mockData.shipper.address}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* Zip Code */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Zip Code
              </label>
              <input 
                type="text"
                value={mockData.shipper.zipCode}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* Service mode */}
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Service mode
              </label>
              <div style={{ 
                display: 'flex',
                gap: '24px'
              }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <input 
                    type="radio"
                    checked={mockData.shipper.serviceMode === 'cy'}
                    readOnly
                    style={{ 
                      width: '16px',
                      height: '16px',
                      cursor: 'default',
                      accentColor: '#7367f0'
                    }}
                  />
                  <label style={{ color: '#fff' }}>
                    Container yard (CY)
                  </label>
                </div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <input 
                    type="radio"
                    checked={mockData.shipper.serviceMode === 'sd'}
                    readOnly
                    style={{ 
                      width: '16px',
                      height: '16px',
                      cursor: 'default',
                      accentColor: '#7367f0'
                    }}
                  />
                  <label style={{ color: '#fff' }}>
                    Store door (SD)
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Consignee区域 */}
        <div style={{ 
          flex: 1,
          backgroundColor: '#1f1f1f',
          padding: '24px',
          borderRadius: '8px',
          border: '1px solid #303030'
        }}>
          <h3 style={{ 
            color: '#fff',
            margin: '0 0 24px 0',
            fontSize: '16px',
            fontWeight: 500
          }}>
            Consignee Information
          </h3>

          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '16px'
          }}>
            {/* Name */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Name
              </label>
              <input 
                type="text"
                value={mockData.consignee.name}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* Email */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Email
              </label>
              <input 
                type="email"
                value={mockData.consignee.email}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* Phone Number */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Phone Number
              </label>
              <input 
                type="tel"
                value={mockData.consignee.phoneNumber}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* Country */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Country
              </label>
              <input 
                type="text"
                value={mockData.consignee.country}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* State/Province */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                State/Province
              </label>
              <input 
                type="text"
                value={mockData.consignee.stateProvince}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* City */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                City
              </label>
              <input 
                type="text"
                value={mockData.consignee.city}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* Address */}
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Address
              </label>
              <input 
                type="text"
                value={mockData.consignee.address}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* Zip Code */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Zip Code
              </label>
              <input 
                type="text"
                value={mockData.consignee.zipCode}
                readOnly
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030'
                }}
              />
            </div>

            {/* Service mode */}
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Service mode
              </label>
              <div style={{ 
                display: 'flex',
                gap: '24px'
              }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <input 
                    type="radio"
                    checked={mockData.consignee.serviceMode === 'cy'}
                    readOnly
                    style={{ 
                      width: '16px',
                      height: '16px',
                      cursor: 'default',
                      accentColor: '#7367f0'
                    }}
                  />
                  <label style={{ color: '#fff' }}>
                    Container yard (CY)
                  </label>
                </div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <input 
                    type="radio"
                    checked={mockData.consignee.serviceMode === 'sd'}
                    readOnly
                    style={{ 
                      width: '16px',
                      height: '16px',
                      cursor: 'default',
                      accentColor: '#7367f0'
                    }}
                  />
                  <label style={{ color: '#fff' }}>
                    Store door (SD)
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Information区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginTop: '24px'
      }}>
        <h3 style={{ 
          color: '#fff',
          margin: '0 0 24px 0',
          fontSize: '16px',
          fontWeight: 500
        }}>
          Product Information
        </h3>

        {/* 表格头部 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500
        }}>
          <div>PRODUCT</div>
          <div>UNIT PRICE</div>
          <div>QTY</div>
          <div>DELIVERYORDER.PRICE</div>
          <div>DELIVERYORDER.DISCOUNT</div>
          <div>TOTAL</div>
        </div>

        {/* 产品列表 */}
        {mockData.products.map((product) => (
          <div 
            key={product.id}
            style={{ 
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr',
              gap: '16px',
              padding: '12px 0',
              borderBottom: '1px solid #303030',
              color: '#fff'
            }}
          >
            <div>{product.product}</div>
            <div>${product.unitPrice}</div>
            <div>{product.qty}</div>
            <div>${product.deliveryOrderPrice}</div>
            <div>${product.deliveryOrderDiscount}</div>
            <div>${product.total}</div>
          </div>
        ))}
      </div>

      {/* Containers Information区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginTop: '24px'
      }}>
        <h3 style={{ 
          color: '#fff',
          margin: '0 0 24px 0',
          fontSize: '16px',
          fontWeight: 500
        }}>
          Containers Information
        </h3>

        {/* 表格头部 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500
        }}>
          <div>CONTAINER NO.</div>
          <div>CONTAINER TYPE</div>
          <div>WEIGHT(KG)</div>
          <div>VOLUME(M³)</div>
          <div>PACKAGE QTY</div>
          <div>SEAL NO.</div>
        </div>

        {/* 容器列表 */}
        {mockData.containers.map((container) => (
          <div 
            key={container.id}
            style={{ 
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr',
              gap: '16px',
              padding: '12px 0',
              borderBottom: '1px solid #303030',
              color: '#fff'
            }}
          >
            <div>{container.containerNo}</div>
            <div>{container.containerType}</div>
            <div>{container.weight}</div>
            <div>{container.volume}</div>
            <div>{container.packageQty}</div>
            <div>{container.sealNo}</div>
          </div>
        ))}
      </div>

      {/* Carrier Information区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginTop: '24px'
      }}>
        <h3 style={{ 
          color: '#fff',
          margin: '0 0 24px 0',
          fontSize: '16px',
          fontWeight: 500
        }}>
          Carrier Information
        </h3>

        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          marginBottom: '24px'
        }}>
          {/* Carrier */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              Carrier
            </label>
            <input 
              type="text"
              value={mockData.carrier.carrier}
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>

          {/* Ship Method */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              Ship Method
            </label>
            <input 
              type="text"
              value={mockData.carrier.shipMethod}
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>

          {/* Vessel Name */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              Vessel Name
            </label>
            <input 
              type="text"
              value={mockData.carrier.vesselName}
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>

          {/* Voyage Flight No. */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              Voyage Flight No.
            </label>
            <input 
              type="text"
              value={mockData.carrier.voyageFlightNo}
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>

          {/* ETD */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              ETD
            </label>
            <input 
              type="text"
              value={mockData.carrier.etd}
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>

          {/* ETA */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              ETA
            </label>
            <input 
              type="text"
              value={mockData.carrier.eta}
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>
        </div>

        {/* Additional services */}
        <div>
          <label style={{ 
            display: 'block', 
            color: '#fff',
            marginBottom: '16px',
            fontSize: '14px',
            fontWeight: 500
          }}>
            Additional services
          </label>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px'
          }}>
            {/* Customs Clearance */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center',
              gap: '8px'
            }}>
              <input 
                type="checkbox"
                checked={mockData.carrier.additionalServices.customsClearance}
                readOnly
                style={{ 
                  width: '16px',
                  height: '16px',
                  cursor: 'default',
                  accentColor: '#7367f0'
                }}
              />
              <label style={{ color: '#fff' }}>
                Customs Clearance
              </label>
            </div>

            {/* Insurance */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center',
              gap: '8px'
            }}>
              <input 
                type="checkbox"
                checked={mockData.carrier.additionalServices.insurance}
                readOnly
                style={{ 
                  width: '16px',
                  height: '16px',
                  cursor: 'default',
                  accentColor: '#7367f0'
                }}
              />
              <label style={{ color: '#fff' }}>
                Insurance
              </label>
            </div>

            {/* Warehousing */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center',
              gap: '8px'
            }}>
              <input 
                type="checkbox"
                checked={mockData.carrier.additionalServices.warehousing}
                readOnly
                style={{ 
                  width: '16px',
                  height: '16px',
                  cursor: 'default',
                  accentColor: '#7367f0'
                }}
              />
              <label style={{ color: '#fff' }}>
                Warehousing
              </label>
            </div>

            {/* Packing */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center',
              gap: '8px'
            }}>
              <input 
                type="checkbox"
                checked={mockData.carrier.additionalServices.packing}
                readOnly
                style={{ 
                  width: '16px',
                  height: '16px',
                  cursor: 'default',
                  accentColor: '#7367f0'
                }}
              />
              <label style={{ color: '#fff' }}>
                Packing
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Reference/PO/BOL区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginTop: '24px'
      }}>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px'
        }}>
          {/* Reference No. */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              Reference No.
            </label>
            <input 
              type="text"
              value={mockData.reference.referenceNo}
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>

          {/* PO No. */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              PO No.
            </label>
            <input 
              type="text"
              value={mockData.reference.poNo}
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>

          {/* BOL No. */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              BOL No.
            </label>
            <input 
              type="text"
              value={mockData.reference.bolNo}
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>
        </div>
      </div>

      {/* Timeline和地图区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginTop: '24px',
        display: 'flex',
        gap: '24px'
      }}>
        {/* Timeline区域 - 左侧 */}
        <div style={{ 
          flex: '0 0 300px',  // 固定宽度
          backgroundColor: '#141414',
          borderRadius: '6px',
          padding: '16px'
        }}>
          <h3 style={{ 
            color: '#fff',
            margin: '0 0 16px 0',
            fontSize: '16px',
            fontWeight: 500
          }}>
            Order Time line
          </h3>

          {/* Timeline列表 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { time: '07/21/24 10:15:54', label: 'Created' },
              { time: '07/21/24 10:15:54', label: 'dispatch:' },
              { time: '07/21/24 10:15:54', label: 'Send to carrier' },
              { time: '07/21/24 10:15:54', label: 'Carrier accepts order' },
              { time: '07/21/24 10:15:54', label: 'The rider has received the order' },
              { time: '07/21/24 10:15:54', label: 'The rider has picked up the item' },
              { time: '07/21/24 10:15:54', label: 'Delivery completed' }
            ].map((item, index) => (
              <div key={index} style={{ 
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px'
              }}>
                {/* 时间点标记 */}
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: index === 0 ? '#7367f0' : '#303030',
                  marginTop: '6px'
                }} />
                
                {/* 时间和文本 */}
                <div>
                  <div style={{ color: '#a2a3b7', fontSize: '12px' }}>{item.time}</div>
                  <div style={{ color: '#fff' }}>{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 地图区域 - 右侧 */}
        <div style={{ 
          flex: 1,
          backgroundColor: '#141414',
          borderRadius: '6px',
          minHeight: '400px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* 模拟地图背景 */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.1,
            backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)',
            backgroundSize: '50px 50px'
          }} />

          {/* 起点和终点标记 */}
          <div style={{
            position: 'absolute',
            top: '30%',
            left: '20%',
            width: '12px',
            height: '12px',
            backgroundColor: '#7367f0',
            borderRadius: '50%',
            boxShadow: '0 0 0 4px rgba(115, 103, 240, 0.2)'
          }} />

          <div style={{
            position: 'absolute',
            top: '40%',
            right: '20%',
            width: '12px',
            height: '12px',
            backgroundColor: '#7367f0',
            borderRadius: '50%',
            boxShadow: '0 0 0 4px rgba(115, 103, 240, 0.2)'
          }} />

          {/* 连接线 */}
          <svg 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%'
            }}
          >
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon 
                  points="0 0, 10 3.5, 0 7" 
                  fill="#7367f0"
                />
              </marker>
            </defs>
            <path
              d="M 22% 32% L 78% 42%"
              stroke="#7367f0"
              strokeWidth="2"
              fill="none"
              strokeDasharray="4"
              markerEnd="url(#arrowhead)"
            />
          </svg>

          {/* 地点标签 */}
          <div style={{
            position: 'absolute',
            top: '25%',
            left: '15%',
            color: '#fff',
            fontSize: '12px',
            padding: '4px 8px',
            backgroundColor: 'rgba(115, 103, 240, 0.1)',
            borderRadius: '4px',
            border: '1px solid rgba(115, 103, 240, 0.2)'
          }}>
            Shanghai, China
          </div>

          <div style={{
            position: 'absolute',
            top: '35%',
            right: '15%',
            color: '#fff',
            fontSize: '12px',
            padding: '4px 8px',
            backgroundColor: 'rgba(115, 103, 240, 0.1)',
            borderRadius: '4px',
            border: '1px solid rgba(115, 103, 240, 0.2)'
          }}>
            Los Angeles, USA
          </div>

          {/* 缩放控制按钮 */}
          <div style={{
            position: 'absolute',
            right: '16px',
            bottom: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}>
            <button style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#1f1f1f',
              border: '1px solid #303030',
              borderRadius: '4px',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
              +
            </button>
            <button style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#1f1f1f',
              border: '1px solid #303030',
              borderRadius: '4px',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
              -
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShipmentDetail; 