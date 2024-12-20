import React, { useState } from 'react';

const InternationalQuote = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('standard');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const tabs = [
    { key: 'standard', label: 'Standard containers' },
    { key: 'oversized', label: 'Oversized cargo' },
    { key: 'lcl', label: 'Less-than-Container Load (LCL)' }
  ];

  const StandardContainerContent = () => {
    const [effectiveDate, setEffectiveDate] = useState(new Date('2024-11-22'));
    const [expiryDate, setExpiryDate] = useState(new Date('2024-11-30'));

    const handleCancel = () => {
      const form = document.querySelector('form');
      if (form) {
        form.reset();
      }
    };

    const handleSubmit = () => {
      setShowSuccessMessage(true);
    };

    return (
      <form style={{ color: '#fff' }}>
        {/* Route Section */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>Route</h3>
          <div style={{ display: 'flex', gap: '24px' }}>
            {/* From */}
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: '8px' }}>From (City, Country/Region)</div>
              <input
                type="text"
                placeholder="Enter city or port"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414',
                  border: '1px solid #303030',
                  borderRadius: '6px',
                  color: '#fff'
                }}
              />
            </div>
            {/* To */}
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: '8px' }}>To (City, Country/Region)</div>
              <input
                type="text"
                placeholder="Enter city or port"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414',
                  border: '1px solid #303030',
                  borderRadius: '6px',
                  color: '#fff'
                }}
              />
            </div>
          </div>
        </div>

        {/* Service mode Section */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', gap: '24px' }}>
            {/* From Service Mode */}
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: '8px' }}>Service mode</div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="radio" name="fromService" defaultChecked />
                  Container yard (CY)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="radio" name="fromService" />
                  Store door (SD)
                </label>
              </div>
            </div>
            {/* To Service Mode */}
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: '8px' }}>Service mode</div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="radio" name="toService" defaultChecked />
                  Container yard (CY)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="radio" name="toService" />
                  Store door (SD)
                </label>
              </div>
            </div>
          </div>
          <button
            style={{
              marginTop: '12px',
              background: 'none',
              border: 'none',
              color: '#7367f0',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            + Add additional locations
          </button>
        </div>

        {/* Commodity Section */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>Commodity</h3>
          <div style={{ marginBottom: '16px' }}>
            <div style={{ marginBottom: '8px' }}>Commodity</div>
            <select
              style={{
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414',
                border: '1px solid #303030',
                borderRadius: '6px',
                color: '#fff'
              }}
            >
              <option value="">Select commodity</option>
            </select>
          </div>
          <div style={{ fontSize: '12px', color: '#999', marginBottom: '12px' }}>
            For all pharmaceuticals please reach out to local sales office
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" />
              Requires temperature control
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" />
              Considered dangerous
            </label>
          </div>
        </div>

        {/* Containers Section */}
        <div>
          <h3 style={{ marginBottom: '16px' }}>Containers</h3>
          <div style={{
            backgroundColor: '#1a1a1a',
            padding: '12px',
            borderRadius: '6px',
            marginBottom: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#7367f0' }}>
              <span>ℹ</span>
              <span>Please note</span>
            </div>
            <div style={{ color: '#999', fontSize: '14px' }}>
              An additional surcharge is applicable if the weight of the cargo exceeds 34500 kg subject to terminal approval
            </div>
          </div>
          <div style={{ display: 'flex', gap: '24px', marginBottom: '16px' }}>
            <div style={{ flex: 2 }}>
              <div style={{ marginBottom: '8px' }}>Container type and size</div>
              <input
                type="text"
                placeholder="Type a container i.e. 20 DRY"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414',
                  border: '1px solid #303030',
                  borderRadius: '6px',
                  color: '#fff'
                }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: '8px' }}>Number of containers</div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <button style={{
                  padding: '8px 12px',
                  backgroundColor: '#141414',
                  border: '1px solid #303030',
                  color: '#fff',
                  borderRadius: '6px 0 0 6px'
                }}>-</button>
                <input
                  type="text"
                  value="1"
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: '#141414',
                    border: '1px solid #303030',
                    borderRadius: '0',
                    color: '#fff',
                    textAlign: 'center'
                  }}
                />
                <button style={{
                  padding: '8px 12px',
                  backgroundColor: '#141414',
                  border: '1px solid #303030',
                  color: '#fff',
                  borderRadius: '0 6px 6px 0'
                }}>+</button>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: '8px' }}>Weight per container</div>
              <div style={{ display: 'flex' }}>
                <input
                  type="text"
                  placeholder="0"
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: '#141414',
                    border: '1px solid #303030',
                    borderRadius: '6px 0 0 6px',
                    color: '#fff'
                  }}
                />
                <span style={{
                  padding: '8px 12px',
                  backgroundColor: '#141414',
                  border: '1px solid #303030',
                  borderRadius: '0 6px 6px 0',
                  borderLeft: 'none'
                }}>kg</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" />
              Shipper's own container
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" />
              Import return container or triangulation option
            </label>
          </div>
          <button
            style={{
              background: 'none',
              border: 'none',
              color: '#7367f0',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            + Add another container type
          </button>
        </div>

        {/* Dates Section */}
        <div style={{ marginTop: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>Date Range</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Departing/Arriving 选择框 */}
            <select
              style={{
                padding: '8px 12px',
                backgroundColor: '#141414',
                border: '1px solid #303030',
                borderRadius: '6px',
                color: '#fff',
                cursor: 'pointer',
                width: '120px'
              }}
            >
              <option value="departing">Departing</option>
              <option value="arriving">Arriving by</option>
            </select>

            {/* 第一个日期选择框 */}
            <div style={{ position: 'relative' }}>
              <input 
                type="text"
                placeholder="YYYY/MM/DD"
                style={{
                  width: '120px',
                  padding: '8px 12px',
                  backgroundColor: '#141414',
                  border: '1px solid #303030',
                  borderRadius: '6px',
                  color: '#fff',
                  cursor: 'pointer'
                }}
                readOnly
              />
              <input 
                type="date"
                onChange={(e) => {
                  const date = new Date(e.target.value);
                  const formattedDate = date.toLocaleDateString('en-GB', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit'
                  }).split('/').join('/');
                  e.target.previousElementSibling.value = formattedDate;
                }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  opacity: 0,
                  cursor: 'pointer'
                }}
              />
            </div>

            {/* 分隔符 */}
            <span style={{ color: '#fff' }}>-</span>

            {/* 第二个日期选择框 */}
            <div style={{ position: 'relative' }}>
              <input 
                type="text"
                placeholder="YYYY/MM/DD"
                style={{
                  width: '120px',
                  padding: '8px 12px',
                  backgroundColor: '#141414',
                  border: '1px solid #303030',
                  borderRadius: '6px',
                  color: '#fff',
                  cursor: 'pointer'
                }}
                readOnly
              />
              <input 
                type="date"
                onChange={(e) => {
                  const date = new Date(e.target.value);
                  const formattedDate = date.toLocaleDateString('en-GB', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit'
                  }).split('/').join('/');
                  e.target.previousElementSibling.value = formattedDate;
                }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  opacity: 0,
                  cursor: 'pointer'
                }}
              />
            </div>
          </div>
        </div>

        {/* Additional services Section */}
        <div style={{ marginTop: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>Additional services</h3>
          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', gap: '24px' }}>
              <label style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                color: '#fff'
              }}>
                <input 
                  type="checkbox"
                  style={{
                    width: '16px',
                    height: '16px'
                  }}
                />
                Transport Document Issuance Service - Export
              </label>
              <label style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                color: '#fff'
              }}>
                <input 
                  type="checkbox"
                  style={{
                    width: '16px',
                    height: '16px'
                  }}
                />
                Transport Document Issuance Service
              </label>
              <label style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                color: '#fff'
              }}>
                <input 
                  type="checkbox"
                  style={{
                    width: '16px',
                    height: '16px'
                  }}
                />
                Transport Document Issuance Service - Import
              </label>
            </div>
          </div>
          <button
            style={{
              padding: '8px 16px',
              backgroundColor: '#001F3F',
              border: 'none',
              borderRadius: '6px',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            Request additional services
          </button>
        </div>

        {/* Company Details Section */}
        <div style={{ marginTop: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>Company Details</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Company name and Company email */}
            <div style={{ display: 'flex', gap: '24px' }}>
              {/* Company name */}
              <div style={{ flex: 1 }}>
                <div style={{ marginBottom: '8px' }}>Company name</div>
                <input
                  type="text"
                  placeholder="Enter company name"
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: '#141414',
                    border: '1px solid #303030',
                    borderRadius: '6px',
                    color: '#fff'
                  }}
                />
              </div>

              {/* Company email */}
              <div style={{ flex: 1 }}>
                <div style={{ marginBottom: '8px' }}>Company email</div>
                <input
                  type="email"
                  placeholder="Enter your email"
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: '#141414',
                    border: '1px solid #303030',
                    borderRadius: '6px',
                    color: '#fff'
                  }}
                />
              </div>
            </div>

            {/* Country and Phone */}
            <div style={{ display: 'flex', gap: '24px' }}>
              {/* Country */}
              <div style={{ flex: 1 }}>
                <div style={{ marginBottom: '8px' }}>Country</div>
                <input
                  type="text"
                  placeholder="Type in minimum 2 characters"
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: '#141414',
                    border: '1px solid #303030',
                    borderRadius: '6px',
                    color: '#fff'
                  }}
                />
              </div>

              {/* Phone */}
              <div style={{ flex: 1 }}>
                <div style={{ marginBottom: '8px' }}>Phone</div>
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: '#141414',
                    border: '1px solid #303030',
                    borderRadius: '6px',
                    color: '#fff'
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 在 Company Details Section 后面添加按钮组 */}
        <div style={{ 
          marginTop: '24px',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '16px'
        }}>
          <button
            type="button"
            onClick={handleCancel}
            style={{
              padding: '8px 24px',
              backgroundColor: '#141414',
              border: '1px solid #303030',
              borderRadius: '6px',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            style={{
              padding: '8px 24px',
              backgroundColor: '#7367f0',
              border: 'none',
              borderRadius: '6px',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            Submit
          </button>
        </div>

        {/* 成功提示框 */}
        {showSuccessMessage && (
          <>
            {/* 遮罩层 */}
            <div style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              zIndex: 1000,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              {/* 提示框 */}
              <div style={{
                backgroundColor: '#1f1f1f',  // 与菜单相同的背景色
                color: '#fff',
                padding: '24px',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                width: '400px',
                animation: 'fadeIn 0.3s ease-out'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginBottom: '16px'
                }}>
                  <div style={{ fontSize: '18px', fontWeight: 500 }}>Success!</div>
                  <button 
                    onClick={() => setShowSuccessMessage(false)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#fff',
                      cursor: 'pointer',
                      fontSize: '20px',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    ×
                  </button>
                </div>
                <div style={{ color: '#ccc', lineHeight: '1.5' }}>
                  We have received your information and will contact you soon.
                </div>
              </div>
            </div>
          </>
        )}

        {/* 修改动画样式 */}
        <style>
          {`
            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateY(-20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}
        </style>
      </form>
    );
  };

  // 模拟历史数据
  const historyData = [
    {
      id: 'IQ001',
      date: '2024-01-20',
      carrier: 'COSCO',
      origin: 'Shanghai',
      destination: 'Los Angeles',
      status: 'Completed',
      price: '3,500.00'
    },
    {
      id: 'IQ002',
      date: '2024-01-21',
      carrier: 'MSC',
      origin: 'Ningbo',
      destination: 'Rotterdam',
      status: 'Pending',
      price: '4,200.00'
    },
    {
      id: 'IQ003',
      date: '2024-01-22',
      carrier: 'Maersk',
      origin: 'Shenzhen',
      destination: 'Hamburg',
      status: 'Processing',
      price: '3,800.00'
    }
  ];

  // 历史记录弹窗组件
  const HistoryModal = () => (
    <div style={{
      display: showHistory ? 'block' : 'none',
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      zIndex: 1000
    }}>
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        width: '80%',
        maxWidth: '1000px',
        maxHeight: '80vh',
        overflowY: 'auto'
      }}>
        {/* 弹窗标题 */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#fff', margin: 0 }}>Inquiry History</h3>
          <button 
            onClick={() => setShowHistory(false)}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              fontSize: '20px',
              cursor: 'pointer'
            }}
          >
            ×
          </button>
        </div>

        {/* 历史记录表格 */}
        <div>
          {/* 表头 */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(8, 1fr)',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#a2a3b7',
            fontWeight: 500
          }}>
            <div>INQUIRY NO.</div>
            <div>DATE</div>
            <div>CARRIER</div>
            <div>ORIGIN</div>
            <div>DESTINATION</div>
            <div>STATUS</div>
            <div>PRICE</div>
            <div>ACTION</div>
          </div>

          {/* 历史记录列表 */}
          {historyData.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(8, 1fr)',
                gap: '16px',
                padding: '12px 0',
                borderBottom: '1px solid #303030',
                color: '#fff'
              }}
            >
              <div>{item.id}</div>
              <div>{item.date}</div>
              <div>{item.carrier}</div>
              <div>{item.origin}</div>
              <div>{item.destination}</div>
              <div>{item.status}</div>
              <div 
                style={{
                  cursor: 'pointer',
                  color: '#7367f0',
                  textDecoration: 'underline'
                }}
              >
                ${item.price}
              </div>
              <div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    // 处理重新询价逻辑
                  }}
                  style={{
                    backgroundColor: '#7367f0',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  Re-quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      {/* 标题和按钮组 */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <button
          onClick={() => onNavigate('QuoteOrder')}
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
          fontWeight: 500,
          flex: 1
        }}>
          International Quote
        </h2>

        {/* Inquiry History按钮 */}
        <button
          onClick={() => setShowHistory(true)}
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
          <svg 
            viewBox="0 0 24 24" 
            width="16" 
            height="16" 
            fill="currentColor"
          >
            <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.25 2.52.77-1.28-3.52-2.09V8z"/>
          </svg>
          Inquiry History
        </button>
      </div>

      {/* Tab 导航 */}
      <div style={{ 
        display: 'flex', 
        borderBottom: '1px solid #303030',
        marginBottom: '24px'
      }}>
        {tabs.map(tab => (
          <div
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: '12px 24px',
              cursor: 'pointer',
              color: activeTab === tab.key ? '#7367f0' : '#fff',
              borderBottom: activeTab === tab.key ? '2px solid #7367f0' : 'none',
              marginBottom: '-1px'
            }}
          >
            {tab.label}
          </div>
        ))}
      </div>

      {/* Tab 内容 */}
      <div>
        {activeTab === 'standard' && <StandardContainerContent />}
        {activeTab === 'oversized' && (
          <div>Oversized cargo content</div>
        )}
        {activeTab === 'lcl' && (
          <div>Less-than-Container Load (LCL) content</div>
        )}
      </div>

      {/* 添加历史记录弹窗 */}
      <HistoryModal />
    </div>
  );
};

export default InternationalQuote; 