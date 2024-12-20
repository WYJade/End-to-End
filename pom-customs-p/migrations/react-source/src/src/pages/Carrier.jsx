import React, { useState } from 'react';
import CarrierSchedule from './CarrierSchedule';

const Carrier = () => {
  const [selectedCarrier, setSelectedCarrier] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);

  // 定义承运商数据
  const carrierData = [
    {
      code: 'UPS',
      name: 'United Parcel Service',
      shipMethod: 'Ground, Air, Freight',
      service: 'UPS Worldwide Express, Saver',
      feature: 'Fast, Reliable, Global Network Support',
      supportsIntl: 'Yes'
    },
    {
      code: 'FEDEX',
      name: 'FedEx Corporation',
      shipMethod: 'Ground, Air, Freight',
      service: 'FedEx International Priority, Economy',
      feature: 'Fast Delivery, Wide Coverage, Flexible Options',
      supportsIntl: 'Yes'
    },
    {
      code: 'DHL',
      name: 'DHL Express',
      shipMethod: 'Air, Ocean Freight',
      service: 'DHL Express Worldwide',
      feature: 'Fast Delivery, Comprehensive Solutions',
      supportsIntl: 'Yes'
    },
    {
      code: 'USPS',
      name: 'United States Postal Service',
      shipMethod: 'Air',
      service: 'Global Express Guaranteed',
      feature: 'Cost-effective, Small Package International',
      supportsIntl: 'Yes'
    },
    {
      code: 'MSK',
      name: 'Maersk',
      shipMethod: 'Ocean Freight',
      service: 'Multiple Ocean Freight Routes',
      feature: 'Comprehensive Port Coverage, Efficient Network',
      supportsIntl: 'Yes'
    },
    {
      code: 'CMA',
      name: 'CMA CGM',
      shipMethod: 'Ocean Freight',
      service: 'Asia-to-US Routes',
      feature: 'Global Shipping and Logistics Focus',
      supportsIntl: 'Yes'
    },
    {
      code: 'ONE',
      name: 'Ocean Network Express',
      shipMethod: 'Ocean Freight',
      service: 'Trans-Pacific Services',
      feature: 'Efficient Shipping Network',
      supportsIntl: 'Yes'
    },
    {
      code: 'ZIM',
      name: 'ZIM Integrated Shipping',
      shipMethod: 'Ocean Freight',
      service: 'Global Coverage',
      feature: 'Global Coverage, Reliable Network',
      supportsIntl: 'Yes'
    },
    {
      code: 'COSCO',
      name: 'COSCO Shipping Lines',
      shipMethod: 'Ocean Freight',
      service: 'Intercontinental Container Services',
      feature: 'Wide Port Coverage, Efficient Network',
      supportsIntl: 'Yes'
    },
    {
      code: 'Evergreen',
      name: 'Evergreen Marine Corp.',
      shipMethod: 'Ocean Freight',
      service: 'Asia-US Container Services',
      feature: 'Efficient Shipping Network',
      supportsIntl: 'Yes'
    },
    {
      code: 'NCL',
      name: 'Norwegian Cruise Line',
      shipMethod: 'Ocean Freight',
      service: 'Global Maritime Logistics',
      feature: 'Efficient Maritime Network',
      supportsIntl: 'Yes'
    }
  ];

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(carrierData.map((_, index) => index));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (index) => {
    if (selectedRows.includes(index)) {
      setSelectedRows(selectedRows.filter(i => i !== index));
    } else {
      setSelectedRows([...selectedRows, index]);
    }
  };

  if (selectedCarrier) {
    return <CarrierSchedule 
      carrier={selectedCarrier} 
      onBack={() => setSelectedCarrier(null)}
    />;
  }

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      <h2 style={{ 
        color: '#fff', 
        margin: '0 0 24px 0',
        fontSize: '20px',
        fontWeight: 500
      }}>
        Carrier
      </h2>

      {/* 搜索区域 */}
      <div style={{ 
        backgroundColor: '#1b1b29',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginBottom: '24px'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'flex-end',
          gap: '16px'
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: '16px', color: '#fff' }}>SEARCH BY</div>
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '48px'
            }}>
              {/* Carrier Code */}
              <div style={{ width: '100%' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                  Carrier Code
                </label>
                <input 
                  type="text"
                  placeholder="Enter carrier code"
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

              {/* Carrier Name */}
              <div style={{ width: '100%' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                  Carrier Name
                </label>
                <input 
                  type="text"
                  placeholder="Enter carrier name"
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
              <div style={{ width: '100%' }}>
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
                  <option value="ocean">Ocean Freight</option>
                  <option value="ground">Ground</option>
                </select>
              </div>

              {/* Supports International */}
              <div style={{ width: '100%' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                  Supports Intl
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
                  <option value="">All</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
            </div>
          </div>

          {/* Search Button */}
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
      </div>

      {/* Download 按钮区域 */}
      <div style={{ 
        display: 'flex',
        justifyContent: 'flex-end',
        marginBottom: '24px'
      }}>
        <button
          style={{
            padding: '8px 16px',
            backgroundColor: '#7367f0',
            color: '#ffffff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onClick={() => console.log('Download clicked')}
        >
          <span style={{ fontSize: '16px' }}>⬇️</span>
          Download
        </button>
      </div>

      {/* 列表区��� */}
      <div style={{ 
        backgroundColor: '#1b1b29',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030'
      }}>
        {/* 表格头部 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '60px 1fr 1.5fr 1fr 1.5fr 1fr 1fr 0.8fr',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <input
              type="checkbox"
              checked={selectedRows.length === carrierData.length}
              onChange={handleSelectAll}
              style={{
                width: '16px',
                height: '16px',
                cursor: 'pointer'
              }}
            />
          </div>
          <div>CARRIER CODE</div>
          <div>CARRIER NAME</div>
          <div>SHIP METHOD</div>
          <div>DELIVERY SERVICE</div>
          <div>FEATURE</div>
          <div>SUPPORTS INTL</div>
          <div>ACTION</div>
        </div>

        {/* 表格内容 */}
        {carrierData.map((carrier, index) => (
          <div 
            key={index}
            style={{ 
              display: 'grid',
              gridTemplateColumns: '60px 1fr 1.5fr 1fr 1.5fr 1fr 1fr 0.8fr',
              gap: '16px',
              padding: '12px 0',
              borderBottom: '1px solid #303030',
              color: '#fff',
              backgroundColor: index % 2 === 0 ? '#141414' : '#1a1a1a'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <input
                type="checkbox"
                checked={selectedRows.includes(index)}
                onChange={() => handleSelectRow(index)}
                style={{
                  width: '16px',
                  height: '16px',
                  cursor: 'pointer'
                }}
              />
            </div>
            <div>{carrier.code}</div>
            <div>{carrier.name}</div>
            <div>{carrier.shipMethod}</div>
            <div>{carrier.service}</div>
            <div>{carrier.feature}</div>
            <div>{carrier.supportsIntl}</div>
            <div style={{ 
              display: 'flex', 
              gap: '8px'
            }}>
              <button
                style={{
                  padding: '4px 8px',
                  backgroundColor: '#1b1b29',
                  color: '#7367f0',
                  border: '1px solid #7367f0',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  width: '100%'
                }}
                onClick={() => setSelectedCarrier(carrier)}
              >
                Schedule
              </button>
            </div>
          </div>
        ))}

        {/* 分页组件 */}
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          marginTop: '24px',
          gap: '16px',
          color: '#fff'
        }}>
          {/* 每页显示数量选择 */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span>Show:</span>
            <select style={{
              padding: '4px 8px',
              backgroundColor: '#141414',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>

          {/* 页码导航 */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            {/* 上一页按钮 */}
            <button style={{
              padding: '4px 8px',
              backgroundColor: '#141414',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Previous
            </button>

            {/* 页码按钮 */}
            {[1, 2, 3, 4, 5].map((page) => (
              <button
                key={page}
                style={{
                  padding: '4px 12px',
                  backgroundColor: page === 1 ? '#7367f0' : '#141414',
                  color: '#fff',
                  border: '1px solid #303030',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                {page}
              </button>
            ))}

            {/* 下一页按钮 */}
            <button style={{
              padding: '4px 8px',
              backgroundColor: '#141414',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Next
            </button>
          </div>

          {/* 总条数显示 */}
          <div>
            Showing 1 to 10 of 50 entries
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carrier; 