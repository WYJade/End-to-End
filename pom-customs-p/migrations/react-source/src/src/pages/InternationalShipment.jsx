import React, { useState } from 'react';

const InternationalShipment = ({ onNavigate }) => {
  const [showMoreOptions, setShowMoreOptions] = useState(true);
  const [selectedItems, setSelectedItems] = useState([]);

  // 示例数据
  const data = [
    {
      shipmentNo: 'SHP20240101001',
      referenceNo: 'REF001',
      poNo: 'PO20240101',
      bolNo: 'BOL001',
      containerNo: 'CONT001',
      vesselName: 'EVERGREEN',
      shippingStatus: 'In Transit',
      voyageFlightNo: 'VF001',
      carrier: 'Carrier A',
      shipMethod: 'Sea',
      createdDateFrom: '2024-01-01'
    },
    {
      shipmentNo: 'SHP20240102002',
      referenceNo: 'REF002',
      poNo: 'PO20240102',
      bolNo: 'BOL002',
      containerNo: 'CONT002',
      vesselName: 'MAERSK LINE',
      shippingStatus: 'Pending',
      voyageFlightNo: 'VF002',
      carrier: 'Carrier B',
      shipMethod: 'Air',
      createdDateFrom: '2024-01-02'
    },
    {
      shipmentNo: 'SHP20240103003',
      referenceNo: 'REF003',
      poNo: 'PO20240103',
      bolNo: 'BOL003',
      containerNo: 'CONT003',
      vesselName: 'MSC',
      shippingStatus: 'Delivered',
      voyageFlightNo: 'VF003',
      carrier: 'Carrier C',
      shipMethod: 'Sea',
      createdDateFrom: '2024-01-03'
    },
    {
      shipmentNo: 'SHP20240104004',
      referenceNo: 'REF004',
      poNo: 'PO20240104',
      bolNo: 'BOL004',
      containerNo: 'CONT004',
      vesselName: 'CMA CGM',
      shippingStatus: 'In Transit',
      voyageFlightNo: 'VF004',
      carrier: 'Carrier A',
      shipMethod: 'Air',
      createdDateFrom: '2024-01-04'
    },
    {
      shipmentNo: 'SHP20240105005',
      referenceNo: 'REF005',
      poNo: 'PO20240105',
      bolNo: 'BOL005',
      containerNo: 'CONT005',
      vesselName: 'COSCO',
      shippingStatus: 'Pending',
      voyageFlightNo: 'VF005',
      carrier: 'Carrier B',
      shipMethod: 'Sea',
      createdDateFrom: '2024-01-05'
    }
  ];

  // 创建一个通用的输入框样式，宽度减少20px
  const inputStyle = { 
    width: 'calc(100% - 20px)', // 减少20px宽度
    padding: '8px 12px',
    backgroundColor: '#141414', 
    color: '#fff', 
    borderColor: '#303030',
    borderRadius: '6px',
    border: '1px solid #303030'
  };

  // 添加全选处理函数
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedItems(data.map(item => item.shipmentNo));
    } else {
      setSelectedItems([]);
    }
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {/* 返回按钮 */}
        <button
          onClick={() => onNavigate && onNavigate('BookShipment')}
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
          <svg 
            viewBox="0 0 24 24" 
            width="24" 
            height="24" 
            fill="currentColor"
          >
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
          International Shipment
        </h2>

        <button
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
          onClick={() => onNavigate('CreateInternationalShipment')}
        >
          <span style={{ fontSize: '16px' }}>+</span>
          Add New
        </button>
      </div>

      <div style={{ 
        backgroundColor: '#1f1f1f', 
        padding: '24px', 
        marginBottom: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        position: 'relative'
      }}>
        <div style={{ marginBottom: '16px', color: '#fff' }}>SEARCH BY</div>
        <div style={{ display: 'flex', gap: '48px', alignItems: 'flex-end' }}>
          <div style={{ flex: 1 }}>
            <label style={{ 
              display: 'block', 
              color: '#fff',
              marginBottom: '8px'
            }}>
              Shipment No.
            </label>
            <input 
              type="text"
              placeholder="Enter shipment number"
              style={inputStyle}
            />
          </div>

          <button 
            onClick={() => setShowMoreOptions(!showMoreOptions)}
            style={{
              background: 'none',
              border: 'none',
              color: '#1890ff',
              cursor: 'pointer',
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              marginBottom: '2px'
            }}
          >
            <svg 
              viewBox="0 0 24 24" 
              width="24" 
              height="24" 
              fill="currentColor"
              style={{
                transform: showMoreOptions ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s'
              }}
            >
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
            </svg>
          </button>

          <button 
            style={{
              background: 'none',
              border: 'none',
              color: '#1890ff',
              cursor: 'pointer',
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              marginBottom: '2px'
            }}
          >
            <span style={{ fontSize: '24px' }}>🔍</span>
          </button>
        </div>

        {showMoreOptions && (
          <div style={{ 
            marginTop: '16px', 
            display: 'grid', 
            gridTemplateColumns: 'repeat(5, 1fr)', 
            gap: '16px'
          }}>
            {/* Shipment No. */}
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff',
                marginBottom: '8px'
              }}>
                Shipment No.
              </label>
              <input 
                type="text"
                placeholder="Enter shipment number"
                style={inputStyle}
              />
            </div>

            {/* Reference No. */}
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff',
                marginBottom: '8px'
              }}>
                Reference No.
              </label>
              <input 
                type="text"
                placeholder="Enter reference number"
                style={inputStyle}
              />
            </div>

            {/* PO No. */}
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff',
                marginBottom: '8px'
              }}>
                PO No.
              </label>
              <input 
                type="text"
                placeholder="Enter PO number"
                style={inputStyle}
              />
            </div>

            {/* BOL NO. */}
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff',
                marginBottom: '8px'
              }}>
                BOL NO.
              </label>
              <input 
                type="text"
                placeholder="Enter BOL number"
                style={inputStyle}
              />
            </div>

            {/* Container No. */}
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff',
                marginBottom: '8px'
              }}>
                Container No.
              </label>
              <input 
                type="text"
                placeholder="Enter container number"
                style={inputStyle}
              />
            </div>

            {/* Vessel Name */}
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff',
                marginBottom: '8px'
              }}>
                Vessel Name
              </label>
              <input 
                type="text"
                placeholder="Enter vessel name"
                style={inputStyle}
              />
            </div>

            {/* Shipping Status */}
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff',
                marginBottom: '8px'
              }}>
                Shipping Status
              </label>
              <select style={inputStyle}>
                <option value="">Select status</option>
                <option value="pending">Pending</option>
                <option value="in_transit">In Transit</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>

            {/* Voyage Flight No. */}
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff',
                marginBottom: '8px'
              }}>
                Voyage Flight No.
              </label>
              <input 
                type="text"
                placeholder="Enter voyage flight number"
                style={inputStyle}
              />
            </div>

            {/* Carrier */}
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff',
                marginBottom: '8px'
              }}>
                Carrier
              </label>
              <select style={inputStyle}>
                <option value="">Select carrier</option>
                <option value="carrier1">Carrier 1</option>
                <option value="carrier2">Carrier 2</option>
                <option value="carrier3">Carrier 3</option>
              </select>
            </div>

            {/* Ship Method */}
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff',
                marginBottom: '8px'
              }}>
                Ship Method
              </label>
              <select style={inputStyle}>
                <option value="">Select method</option>
                <option value="air">Air</option>
                <option value="sea">Sea</option>
                <option value="land">Land</option>
              </select>
            </div>

            {/* Created Date - 修改为时间区间选择 */}
            <div style={{ 
              gridColumn: 'span 2',  // 让日期选择占据两列宽度
              display: 'flex',
              gap: '8px'
            }}>
              <div style={{ flex: 1 }}>
                <label style={{ 
                  display: 'block', 
                  color: '#fff',
                  marginBottom: '8px'
                }}>
                  Created Date From
                </label>
                <input 
                  type="date"
                  style={inputStyle}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ 
                  display: 'block', 
                  color: '#fff',
                  marginBottom: '8px'
                }}>
                  Created Date To
                </label>
                <input 
                  type="date"
                  style={inputStyle}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 列表区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f', 
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030'
      }}>
        {/* 表格头部 */}
        <div style={{ 
          display: 'flex', 
          borderBottom: '1px solid #303030',
          padding: '12px 0',
          color: '#a2a3b7',
          fontWeight: 500,
          backgroundColor: '#1f1f1f'
        }}>
          {/* 添加全选复选框 */}
          <div style={{ width: '40px', padding: '0 12px' }}>
            <input 
              type="checkbox"
              checked={selectedItems.length === data.length}
              onChange={handleSelectAll}
              style={{ 
                width: '16px',
                height: '16px',
                cursor: 'pointer',
                accentColor: '#7367f0'
              }}
            />
          </div>
          <div style={{ width: '9%', padding: '0 12px' }}>Shipment No.</div>
          <div style={{ width: '9%', padding: '0 12px' }}>Reference No.</div>
          <div style={{ width: '9%', padding: '0 12px' }}>PO No.</div>
          <div style={{ width: '9%', padding: '0 12px' }}>BOL NO.</div>
          <div style={{ width: '9%', padding: '0 12px' }}>Container No.</div>
          <div style={{ width: '9%', padding: '0 12px' }}>Vessel Name</div>
          <div style={{ width: '9%', padding: '0 12px' }}>Shipping Status</div>
          <div style={{ width: '9%', padding: '0 12px' }}>Voyage Flight No.</div>
          <div style={{ width: '9%', padding: '0 12px' }}>Carrier</div>
          <div style={{ width: '9%', padding: '0 12px' }}>Ship Method</div>
          <div style={{ width: '10%', padding: '0 12px' }}>Created Date From</div>
        </div>

        {/* 表格内容 */}
        {data.map((item, index) => (
          <div 
            key={index} 
            style={{ 
              display: 'flex', 
              borderBottom: '1px solid #303030',
              padding: '12px 0',
              color: '#fff',
              backgroundColor: index % 2 === 0 ? '#141414' : '#1a1a1a',
            }}
          >
            {/* 添加单行复选框 */}
            <div style={{ width: '40px', padding: '0 12px' }}>
              <input 
                type="checkbox"
                checked={selectedItems.includes(item.shipmentNo)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedItems([...selectedItems, item.shipmentNo]);
                  } else {
                    setSelectedItems(selectedItems.filter(id => id !== item.shipmentNo));
                  }
                }}
                style={{ 
                  width: '16px',
                  height: '16px',
                  cursor: 'pointer',
                  accentColor: '#7367f0'
                }}
              />
            </div>
            {/* Shipment No. - 添加点击功能 */}
            <div 
              style={{ 
                width: '9%', 
                padding: '0 12px',
                cursor: 'pointer',
                color: '#7367f0',  // 使用紫色表示可点击
                '&:hover': {
                  textDecoration: 'underline'
                }
              }}
              onClick={() => onNavigate('ShipmentDetail', { shipmentNo: item.shipmentNo })}
            >
              {item.shipmentNo}
            </div>

            {/* Reference No. - 添加点击功能 */}
            <div 
              style={{ 
                width: '9%', 
                padding: '0 12px',
                cursor: 'pointer',
                color: '#7367f0',  // 使用紫色表示可点击
                '&:hover': {
                  textDecoration: 'underline'
                }
              }}
              onClick={() => onNavigate('ShipmentDetail', { referenceNo: item.referenceNo })}
            >
              {item.referenceNo}
            </div>

            {/* 其他列保持不变 */}
            <div style={{ width: '9%', padding: '0 12px' }}>{item.poNo}</div>
            <div style={{ width: '9%', padding: '0 12px' }}>{item.bolNo}</div>
            <div style={{ width: '9%', padding: '0 12px' }}>{item.containerNo}</div>
            <div style={{ width: '9%', padding: '0 12px' }}>{item.vesselName}</div>
            <div style={{ width: '9%', padding: '0 12px' }}>{item.shippingStatus}</div>
            <div style={{ width: '9%', padding: '0 12px' }}>{item.voyageFlightNo}</div>
            <div style={{ width: '9%', padding: '0 12px' }}>{item.carrier}</div>
            <div style={{ width: '9%', padding: '0 12px' }}>{item.shipMethod}</div>
            <div style={{ width: '10%', padding: '0 12px' }}>{item.createdDateFrom}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InternationalShipment; 