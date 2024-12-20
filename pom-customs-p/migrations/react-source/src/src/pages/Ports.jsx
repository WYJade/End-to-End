import React, { useState } from 'react';

const Ports = () => {
  // 示例数据
  const [ports] = useState([
    {
      code: 'SHA',
      name: 'Shanghai Port',
      portFullName: 'Port of Shanghai International Port Group',
      unLocode: 'CNSHA',
      countryCode: 'CN',
      country: 'China',
      city: 'Shanghai',
      type: 'Sea Port',
      status: 'Active'
    },
    {
      code: 'HKG',
      name: 'Hong Kong Port',
      portFullName: 'Hong Kong International Terminals',
      unLocode: 'HKHKG',
      countryCode: 'HK',
      country: 'China',
      city: 'Hong Kong',
      type: 'Sea Port',
      status: 'Active'
    },
    {
      code: 'LAX',
      name: 'Los Angeles Airport',
      portFullName: 'Los Angeles International Airport',
      unLocode: 'USLAX',
      countryCode: 'US',
      country: 'United States',
      city: 'Los Angeles',
      type: 'Airport',
      status: 'Active'
    }
  ]);

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      <h2 style={{ 
        color: '#fff', 
        margin: '0 0 24px 0',
        fontSize: '20px',
        fontWeight: 500
      }}>
        Ports
      </h2>

      {/* 搜索区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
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
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '16px'
            }}>
              {/* Port Code */}
              <div>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                  Port Code
                </label>
                <input 
                  type="text"
                  placeholder="Enter port code"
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

              {/* Port Name */}
              <div>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                  Port Name
                </label>
                <input 
                  type="text"
                  placeholder="Enter port name"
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
                  <option value="CN">China</option>
                  <option value="US">United States</option>
                </select>
              </div>

              {/* Type */}
              <div>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px' }}>
                  Type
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
                  <option value="">Select type</option>
                  <option value="sea">Sea Port</option>
                  <option value="air">Airport</option>
                </select>
              </div>
            </div>
          </div>

          {/* 添加搜索按钮 */}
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

      {/* 列表区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030'
      }}>
        {/* 表格头部 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(8, 1fr)',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500
        }}>
          <div>PORT CODE</div>
          <div>UN/LOCODE</div>
          <div>PORT NAME</div>
          <div>PORT FULL NAME</div>
          <div>COUNTRY CODE</div>
          <div>COUNTRY</div>
          <div>CITY</div>
          <div>TYPE</div>
        </div>

        {/* 表格内容 */}
        {ports.map((port, index) => (
          <div 
            key={index}
            style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(8, 1fr)',
              gap: '16px',
              padding: '12px 0',
              borderBottom: '1px solid #303030',
              color: '#fff',
              backgroundColor: index % 2 === 0 ? '#141414' : '#1a1a1a'
            }}
          >
            <div>{port.code}</div>
            <div>{port.unLocode}</div>
            <div>{port.name}</div>
            <div>{port.portFullName}</div>
            <div>{port.countryCode}</div>
            <div>{port.country}</div>
            <div>{port.city}</div>
            <div>{port.type}</div>
          </div>
        ))}

        {/* 分页组件 */}
        <div style={{ 
          backgroundColor: '#1f1f1f',
          padding: '24px',
          borderRadius: '8px',
          border: '1px solid #303030'
        }}>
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
    </div>
  );
};

export default Ports; 