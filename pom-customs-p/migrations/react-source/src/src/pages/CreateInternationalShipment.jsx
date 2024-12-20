import React, { useState } from 'react';

const CreateInternationalShipment = ({ onNavigate }) => {
  // 添加products状态
  const [products, setProducts] = useState([]);

  // 添加containers状态
  const [containers, setContainers] = useState([]);

  // 定义时间节点数据
  const timelineNodes = [
    { id: 1, label: 'Created', active: true },
    { id: 2, label: 'Booked', active: false },
    { id: 3, label: 'At Origin', active: false },
    { id: 4, label: 'Customs Clearance', active: false },
    { id: 5, label: 'At Destination', active: false },
    { id: 6, label: 'Delivered', active: false }
  ];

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

        <div style={{ 
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          flex: 1
        }}>
          <h2 style={{ 
            color: '#fff', 
            margin: 0,
            fontSize: '20px',
            fontWeight: 500,
          }}>
            Create International Shipment
          </h2>

          {/* 修改标题部分的Project显示 */}
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ 
              color: '#a2a3b7',
              fontSize: '14px'
            }}>
              Select Project:
            </span>
            <select
              defaultValue="project1"
              style={{ 
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '4px',
                padding: '4px 8px',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              <option value="project1">Project 1</option>
              <option value="project2">Project 2</option>
              <option value="project3">Project 3</option>
            </select>
          </div>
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

      {/* 在时间节点下方添加Shipper和Consignee区域 */}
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
                placeholder="Enter name"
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
                placeholder="Enter email"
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
                placeholder="Enter phone number"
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
              <select style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}>
                <option value="">Select country</option>
                <option value="US">United States</option>
                <option value="CN">China</option>
              </select>
            </div>

            {/* State/Province */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                State/Province
              </label>
              <input 
                type="text"
                placeholder="Enter state/province"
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
                placeholder="Enter city"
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
                placeholder="Enter address"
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
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Zip Code
              </label>
              <input 
                type="text"
                placeholder="Enter zip code"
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

            {/* Service mode - 在Shipper Information区域 */}
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Service mode
              </label>
              <div style={{ 
                display: 'flex',
                gap: '24px'
              }}>
                {/* Container yard (CY) */}
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <input 
                    type="radio"
                    id="shipper-cy"
                    name="shipper-service-mode"
                    value="cy"
                    style={{ 
                      width: '16px',
                      height: '16px',
                      cursor: 'pointer',
                      accentColor: '#7367f0'
                    }}
                  />
                  <label 
                    htmlFor="shipper-cy"
                    style={{ 
                      color: '#fff',
                      cursor: 'pointer'
                    }}
                  >
                    Container yard (CY)
                  </label>
                </div>

                {/* Store door (SD) */}
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <input 
                    type="radio"
                    id="shipper-sd"
                    name="shipper-service-mode"
                    value="sd"
                    style={{ 
                      width: '16px',
                      height: '16px',
                      cursor: 'pointer',
                      accentColor: '#7367f0'
                    }}
                  />
                  <label 
                    htmlFor="shipper-sd"
                    style={{ 
                      color: '#fff',
                      cursor: 'pointer'
                    }}
                  >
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
                placeholder="Enter name"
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
                placeholder="Enter email"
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
                placeholder="Enter phone number"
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
              <select style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}>
                <option value="">Select country</option>
                <option value="US">United States</option>
                <option value="CN">China</option>
              </select>
            </div>

            {/* State/Province */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                State/Province
              </label>
              <input 
                type="text"
                placeholder="Enter state/province"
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
                placeholder="Enter city"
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
                placeholder="Enter address"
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
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Zip Code
              </label>
              <input 
                type="text"
                placeholder="Enter zip code"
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

            {/* Service mode - 在Consignee Information区域 */}
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Service mode
              </label>
              <div style={{ 
                display: 'flex',
                gap: '24px'
              }}>
                {/* Container yard (CY) */}
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <input 
                    type="radio"
                    id="consignee-cy"
                    name="consignee-service-mode"
                    value="cy"
                    style={{ 
                      width: '16px',
                      height: '16px',
                      cursor: 'pointer',
                      accentColor: '#7367f0'
                    }}
                  />
                  <label 
                    htmlFor="consignee-cy"
                    style={{ 
                      color: '#fff',
                      cursor: 'pointer'
                    }}
                  >
                    Container yard (CY)
                  </label>
                </div>

                {/* Store door (SD) */}
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <input 
                    type="radio"
                    id="consignee-sd"
                    name="consignee-service-mode"
                    value="sd"
                    style={{ 
                      width: '16px',
                      height: '16px',
                      cursor: 'pointer',
                      accentColor: '#7367f0'
                    }}
                  />
                  <label 
                    htmlFor="consignee-sd"
                    style={{ 
                      color: '#fff',
                      cursor: 'pointer'
                    }}
                  >
                    Store door (SD)
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 在Shipper和Consignee区域下方添加Product区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginTop: '24px'
      }}>
        {/* 标题和Add Product按钮 */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h3 style={{ 
            color: '#fff',
            margin: 0,
            fontSize: '16px',
            fontWeight: 500
          }}>
            Product Information
          </h3>
          <button
            onClick={() => {
              // 添加新的商品行
              setProducts([...products, {
                id: Date.now(),
                product: '',
                unitPrice: '',
                qty: '',
                deliveryOrderPrice: '',
                deliveryOrderDiscount: '',
                total: ''
              }]);
            }}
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
            <span style={{ fontSize: '16px' }}>+</span>
            Add Product
          </button>
        </div>

        {/* 品表格 */}
        <div>
          {/* 表头 */}
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr 40px',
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
            <div></div>
          </div>

          {/* 商品列表 */}
          {products.map((product, index) => (
            <div 
              key={product.id}
              style={{ 
                display: 'grid',
                gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr 40px',
                gap: '16px',
                padding: '12px 0',
                borderBottom: '1px solid #303030',
                alignItems: 'center'
              }}
            >
              <div>
                <input 
                  type="text"
                  placeholder="Select product"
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
              <div>
                <input 
                  type="number"
                  placeholder="0.00"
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
              <div>
                <input 
                  type="number"
                  placeholder="0"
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
              <div>
                <input 
                  type="number"
                  placeholder="0.00"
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
              <div>
                <input 
                  type="number"
                  placeholder="0.00"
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
              <div style={{ color: '#fff' }}>
                $0.00
              </div>

              <div>
                <button
                  onClick={() => {
                    // 删除当前行
                    setProducts(products.filter(p => p.id !== product.id));
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ff4d4f',
                    cursor: 'pointer',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    width="16" 
                    height="16" 
                    fill="currentColor"
                  >
                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Containers Information区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginTop: '24px'
      }}>
        {/* 标题、Add Container按钮和Shipper's own container选择框 */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            gap: '24px'
          }}>
            <h3 style={{ 
              color: '#fff',
              margin: 0,
              fontSize: '16px',
              fontWeight: 500
            }}>
              Containers Information
            </h3>
            
            {/* Shipper's own container选择框 */}
            <div style={{ 
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <input 
                type="checkbox"
                id="shipperOwnContainer"
                style={{ 
                  width: '16px',
                  height: '16px',
                  cursor: 'pointer',
                  accentColor: '#7367f0'
                }}
              />
              <label 
                htmlFor="shipperOwnContainer"
                style={{ 
                  color: '#fff',
                  cursor: 'pointer'
                }}
              >
                Shipper's own container
              </label>
            </div>
          </div>

          <button
            onClick={() => {
              setContainers([...containers, {
                id: Date.now(),
                containerNo: '',
                containerType: '',
                weight: '',
                volume: '',
                packageQty: '',
                seal: ''
              }]);
            }}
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
            <span style={{ fontSize: '16px' }}>+</span>
            Add Container
          </button>
        </div>

        {/* Containers Information区域的表格部分 */}
        <div>
          {/* 表格头部 - 只保留一个 */}
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr 40px',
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
            <div></div>
          </div>

          {/* Containers列表 */}
          {containers.map((container) => (
            <div 
              key={container.id}
              style={{ 
                display: 'grid',
                gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr 40px',
                gap: '16px',
                padding: '12px 0',
                borderBottom: '1px solid #303030',
                alignItems: 'center'
              }}
            >
              <div>
                <input 
                  type="text"
                  placeholder="Enter container number"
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
              <div>
                <select
                  style={{ 
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: '#141414', 
                    color: '#fff', 
                    borderColor: '#303030',
                    borderRadius: '6px',
                    border: '1px solid #303030'
                  }}
                >
                  <option value="" style={{ backgroundColor: '#141414' }}>Select type</option>
                  {/* REGULAR SIZED CARGO */}
                  <optgroup label="REGULAR SIZED CARGO" style={{ 
                    backgroundColor: '#141414',
                    color: '#7367f0',  // 紫色
                    fontWeight: 'bold'
                  }}>
                    <option value="20DRY" style={{ backgroundColor: '#141414', color: '#fff' }}>20 Dry Standard</option>
                    <option value="40DRY" style={{ backgroundColor: '#141414', color: '#fff' }}>40 Dry Standard</option>
                    <option value="40DRH" style={{ backgroundColor: '#141414', color: '#fff' }}>40 Dry High</option>
                    <option value="45DRH" style={{ backgroundColor: '#141414', color: '#fff' }}>45 Dry High</option>
                    <option value="20TNK" style={{ backgroundColor: '#141414', color: '#fff' }}>20 Tank</option>
                    <option value="40TNK" style={{ backgroundColor: '#141414', color: '#fff' }}>40 Tank</option>
                  </optgroup>

                  {/* REEFER CONTAINER */}
                  <optgroup label="REEFER CONTAINER" style={{ 
                    backgroundColor: '#141414',
                    color: '#7367f0',  // 紫色
                    fontWeight: 'bold'
                  }}>
                    <option value="20RFS" style={{ backgroundColor: '#141414', color: '#fff' }}>20' Reefer Standard</option>
                    <option value="40RFH" style={{ backgroundColor: '#141414', color: '#fff' }}>40' Reefer High</option>
                  </optgroup>

                  {/* ODD SIZED CONTAINER */}
                  <optgroup label="ODD SIZED CONTAINER" style={{ 
                    backgroundColor: '#141414',
                    color: '#7367f0',  // 紫色
                    fontWeight: 'bold'
                  }}>
                    <option value="20OT" style={{ backgroundColor: '#141414', color: '#fff' }}>20 Open Top</option>
                    <option value="40OT" style={{ backgroundColor: '#141414', color: '#fff' }}>40 Open Top</option>
                    <option value="40OTH" style={{ backgroundColor: '#141414', color: '#fff' }}>40 Open Top High</option>
                    <option value="40FLS" style={{ backgroundColor: '#141414', color: '#fff' }}>40 Flat Standard</option>
                    <option value="40FLH" style={{ backgroundColor: '#141414', color: '#fff' }}>40 Flat High</option>
                    <option value="20FLT" style={{ backgroundColor: '#141414', color: '#fff' }}>20 Flat</option>
                  </optgroup>
                </select>
              </div>
              <div>
                <input 
                  type="number"
                  placeholder="0.00"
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
              <div>
                <input 
                  type="number"
                  placeholder="0.00"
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
              <div>
                <input 
                  type="number"
                  placeholder="0"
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
              <div>
                <input 
                  type="text"
                  placeholder="Enter seal"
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

              {/* 删除按钮 */}
              <div>
                <button
                  onClick={() => {
                    setContainers(containers.filter(c => c.id !== container.id));
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ff4d4f',
                    cursor: 'pointer',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    width="16" 
                    height="16" 
                    fill="currentColor"
                  >
                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Carrier区域 */}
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
          gap: '16px'
        }}>
          {/* Carrier */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              Carrier
            </label>
            <select style={{ 
              width: '100%',
              padding: '8px 12px',
              backgroundColor: '#141414', 
              color: '#fff', 
              borderColor: '#303030',
              borderRadius: '6px',
              border: '1px solid #303030'
            }}>
              <option value="">Select carrier</option>
              <option value="carrier1">Carrier 1</option>
              <option value="carrier2">Carrier 2</option>
              <option value="carrier3">Carrier 3</option>
            </select>
          </div>

          {/* Ship Method */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              Ship Method
            </label>
            <select style={{ 
              width: '100%',
              padding: '8px 12px',
              backgroundColor: '#141414', 
              color: '#fff', 
              borderColor: '#303030',
              borderRadius: '6px',
              border: '1px solid #303030'
            }}>
              <option value="">Select method</option>
              <option value="air">Air</option>
              <option value="sea">Sea</option>
              <option value="land">Land</option>
            </select>
          </div>

          {/* Vessel Name */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              Vessel Name
            </label>
            <input 
              type="text"
              placeholder="Enter vessel name"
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
              placeholder="Enter voyage flight number"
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
              type="date"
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
              type="date"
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

        {/* Additional services部分 */}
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

          {/* 现有的Carrier字段网格布局 */}
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
            marginBottom: '24px'  // 添加底部间距
          }}>
            {/* Carrier */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Carrier
              </label>
              <select style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}>
                <option value="">Select carrier</option>
                <option value="carrier1">Carrier 1</option>
                <option value="carrier2">Carrier 2</option>
                <option value="carrier3">Carrier 3</option>
              </select>
            </div>

            {/* Ship Method */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Ship Method
              </label>
              <select style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}>
                <option value="">Select method</option>
                <option value="air">Air</option>
                <option value="sea">Sea</option>
                <option value="land">Land</option>
              </select>
            </div>

            {/* Vessel Name */}
            <div>
              <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                Vessel Name
              </label>
              <input 
                type="text"
                placeholder="Enter vessel name"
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
                placeholder="Enter voyage flight number"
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
                type="date"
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
                type="date"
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

          {/* Additional services部分 */}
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
                  id="customsClearance"
                  style={{ 
                    width: '16px',
                    height: '16px',
                    cursor: 'pointer',
                    accentColor: '#7367f0'
                  }}
                />
                <label 
                  htmlFor="customsClearance"
                  style={{ 
                    color: '#fff',
                    cursor: 'pointer'
                  }}
                >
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
                  id="insurance"
                  style={{ 
                    width: '16px',
                    height: '16px',
                    cursor: 'pointer',
                    accentColor: '#7367f0'
                  }}
                />
                <label 
                  htmlFor="insurance"
                  style={{ 
                    color: '#fff',
                    cursor: 'pointer'
                  }}
                >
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
                  id="warehousing"
                  style={{ 
                    width: '16px',
                    height: '16px',
                    cursor: 'pointer',
                    accentColor: '#7367f0'
                  }}
                />
                <label 
                  htmlFor="warehousing"
                  style={{ 
                    color: '#fff',
                    cursor: 'pointer'
                  }}
                >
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
                  id="packing"
                  style={{ 
                    width: '16px',
                    height: '16px',
                    cursor: 'pointer',
                    accentColor: '#7367f0'
                  }}
                />
                <label 
                  htmlFor="packing"
                  style={{ 
                    color: '#fff',
                    cursor: 'pointer'
                  }}
                >
                  Packing
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 在按钮组之前添加其他字段 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginTop: '24px'
      }}>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',  // 改为4列以容纳新字段
          gap: '16px'
        }}>
          {/* Reference No. */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              Reference No.
            </label>
            <input 
              type="text"
              placeholder="Enter reference number"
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
              placeholder="Enter PO number"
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

          {/* House Bill of Lading */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              House Bill of Lading
            </label>
            <input 
              type="text"
              placeholder="Enter house bill of lading"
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

          {/* Master Bill of Lading */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
              Master Bill of Lading
            </label>
            <input 
              type="text"
              placeholder="Enter master bill of lading"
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

      {/* 原有的按钮组 */}
      <div style={{ 
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '16px',
        marginTop: '24px',
        padding: '24px',
        backgroundColor: '#1f1f1f',
        borderRadius: '8px',
        border: '1px solid #303030'
      }}>
        {/* Cancel按钮 */}
        <button
          onClick={() => onNavigate && onNavigate('InternationalShipment')}
          style={{
            backgroundColor: '#141414',
            color: '#fff',
            border: '1px solid #303030',
            borderRadius: '6px',
            padding: '8px 24px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Cancel
        </button>

        {/* Submit按钮 */}
        <button
          onClick={() => {
            // 处理提交逻辑
            onNavigate && onNavigate('InternationalShipment');
          }}
          style={{
            backgroundColor: '#7367f0',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            padding: '8px 24px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default CreateInternationalShipment; 