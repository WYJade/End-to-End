import React, { useState } from 'react';

// 添加价格明细弹窗组件
const PriceDetailModal = ({ isVisible, onClose, priceDetails }) => (
  <div style={{
    display: isVisible ? 'block' : 'none',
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
      width: '60%',
      maxWidth: '800px',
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
        <h3 style={{ color: '#fff', margin: 0 }}>Price Details</h3>
        <button 
          onClick={onClose}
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

      {/* 价格明细表格 */}
      <div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500
        }}>
          <div>ITEM</div>
          <div>PRICE</div>
          <div>NOTE</div>
        </div>

        {priceDetails.map((item, index) => (
          <div
            key={index}
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr',
              gap: '16px',
              padding: '12px 0',
              borderBottom: '1px solid #303030',
              color: '#fff'
            }}
          >
            <div>{item.name}</div>
            <div>${item.price.toFixed(2)}</div>
            <div>{item.note}</div>
          </div>
        ))}

        {/* 总计 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr',
          gap: '16px',
          padding: '12px 0',
          color: '#fff',
          fontWeight: 'bold',
          marginTop: '12px'
        }}>
          <div>Total</div>
          <div>${priceDetails.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</div>
          <div></div>
        </div>
      </div>
    </div>
  </div>
);

const DomesticQuote = ({ onNavigate }) => {
  const [showHistory, setShowHistory] = useState(false);
  const [showPriceDetail, setShowPriceDetail] = useState(false);
  const [selectedPriceDetails, setSelectedPriceDetails] = useState([]);

  // 模拟历史数据
  const historyData = [
    {
      id: '001',
      date: '2024-01-20',
      carrier: 'UPS',
      origin: 'New York',
      destination: 'Los Angeles',
      status: 'Completed',
      price: '1,250.00'
    },
    // ... 更多历史记录
  ];

  // 模拟价格明细数据
  const mockPriceDetails = {
    '001': [
      { name: 'Base Rate', price: 800.00, note: 'Standard shipping rate' },
      { name: 'Fuel Surcharge', price: 150.00, note: 'Current fuel rate' },
      { name: 'Insurance', price: 200.00, note: 'Shipping insurance' },
      { name: 'Additional Handling', price: 100.00, note: 'Oversized package' }
    ]
  };

  // 处理价格点击事件
  const handlePriceClick = (quoteId, e) => {
    e.stopPropagation();
    setSelectedPriceDetails(mockPriceDetails[quoteId] || []);
    setShowPriceDetail(true);
  };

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
          <h3 style={{ color: '#fff', margin: 0 }}>Quote History</h3>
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
            <div>QUOTE NO.</div>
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
              <div>QT-{item.id}</div>
              <div>{item.date}</div>
              <div>{item.carrier}</div>
              <div>{item.origin}</div>
              <div>{item.destination}</div>
              <div>{item.status}</div>
              <div 
                onClick={(e) => handlePriceClick(item.id, e)}
                style={{
                  cursor: 'pointer',
                  color: '#7367f0',  // 使用紫色突出显示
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
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        marginBottom: '24px'
      }}>
        {/* 返回按钮 */}
        <button
          onClick={() => onNavigate('QuoteOrder')}
          style={{
            background: 'none',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            padding: '4px',
            marginRight: '12px',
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
          Domestic Quote
        </h2>

        {/* History按钮 */}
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
          History
        </button>
      </div>

      <div style={{ 
        backgroundColor: '#1e1e2d',
        borderRadius: '8px',
        padding: '24px'
      }}>
        <h3 style={{ 
          color: '#fff',
          fontSize: '16px',
          marginBottom: '24px'
        }}>
          RATE CALCULATOR
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', gap: '20px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ 
                display: 'block',
                color: '#fff',
                marginBottom: '8px'
              }}>
                Shipping Method
              </label>
              <select style={{
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '6px'
              }}>
                <option value="small">Small Parcel</option>
                <option value="ltl">LTL</option>
                <option value="tl">TL</option>
              </select>
            </div>

            <div style={{ flex: 1 }}>
              <label style={{ 
                display: 'block',
                color: '#fff',
                marginBottom: '8px'
              }}>
                Carrier
              </label>
              <select style={{
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '6px'
              }}>
                <option value="">Select carrier</option>
              </select>
            </div>

            <div style={{ flex: 1 }}>
              <label style={{ 
                display: 'block',
                color: '#fff',
                marginBottom: '8px'
              }}>
                Delivery Service
              </label>
              <select style={{
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '6px'
              }}>
                <option value="">Select delivery service</option>
              </select>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ 
                  display: 'block',
                  color: '#fff',
                  marginBottom: '8px'
                }}>
                  Length
                </label>
                <input 
                  type="number"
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

              <div style={{ flex: 1 }}>
                <label style={{ 
                  display: 'block',
                  color: '#fff',
                  marginBottom: '8px'
                }}>
                  Width
                </label>
                <input 
                  type="number"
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

              <div style={{ flex: 1 }}>
                <label style={{ 
                  display: 'block',
                  color: '#fff',
                  marginBottom: '8px'
                }}>
                  Height
                </label>
                <input 
                  type="number"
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

              <div style={{ flex: 1 }}>
                <label style={{ 
                  display: 'block',
                  color: '#fff',
                  marginBottom: '8px'
                }}>
                  UOM
                </label>
                <select style={{
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414',
                  color: '#fff',
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}>
                  <option value="cm">cm</option>
                  <option value="inch">inch</option>
                  <option value="m">m</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label style={{ 
              display: 'block',
              color: '#fff',
              marginBottom: '8px'
            }}>
              Weight (kg)
            </label>
            <input 
              type="number"
              style={{
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
          </div>

          <div>
            <label style={{ 
              display: 'block',
              color: '#fff',
              marginBottom: '8px'
            }}>
              Ship From
            </label>
            <div style={{ display: 'flex', gap: '16px' }}>
              <select style={{
                width: '160px',
                padding: '8px 12px',
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '6px'
              }}>
                <option>Country</option>
              </select>
              <select style={{
                width: '160px',
                padding: '8px 12px',
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '6px'
              }}>
                <option>City</option>
              </select>
              <select style={{
                width: '160px',
                padding: '8px 12px',
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '6px'
              }}>
                <option>State</option>
              </select>
              <input 
                placeholder="Address"
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  backgroundColor: '#141414',
                  color: '#fff',
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ 
              display: 'block',
              color: '#fff',
              marginBottom: '8px'
            }}>
              Ship To
            </label>
            <div style={{ display: 'flex', gap: '16px' }}>
              <select style={{
                width: '160px',
                padding: '8px 12px',
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '6px'
              }}>
                <option>Country</option>
              </select>
              <select style={{
                width: '160px',
                padding: '8px 12px',
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '6px'
              }}>
                <option>City</option>
              </select>
              <select style={{
                width: '160px',
                padding: '8px 12px',
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '6px'
              }}>
                <option>State</option>
              </select>
              <input 
                placeholder="Address"
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  backgroundColor: '#141414',
                  color: '#fff',
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ 
              display: 'block',
              color: '#fff',
              marginBottom: '8px'
            }}>
              Additional Service
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ 
                display: 'flex', 
                alignItems: 'center',
                color: '#fff',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox"
                  style={{ marginRight: '8px' }}
                />
                After Hour P/U or Delivery
              </label>

              <label style={{ 
                display: 'flex', 
                alignItems: 'center',
                color: '#fff',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox"
                  style={{ marginRight: '8px' }}
                />
                Appointment Needed
              </label>

              <label style={{ 
                display: 'flex', 
                alignItems: 'center',
                color: '#fff',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox"
                  style={{ marginRight: '8px' }}
                />
                Bind Shipment
              </label>

              <label style={{ 
                display: 'flex', 
                alignItems: 'center',
                color: '#fff',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox"
                  style={{ marginRight: '8px' }}
                />
                COO
              </label>

              <label style={{ 
                display: 'flex', 
                alignItems: 'center',
                color: '#fff',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox"
                  style={{ marginRight: '8px' }}
                />
                Exhibition Site Pickup or Delivery
              </label>

              <label style={{ 
                display: 'flex', 
                alignItems: 'center',
                color: '#fff',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox"
                  style={{ marginRight: '8px' }}
                />
                Government, Airport, Mine or Gas Fields
              </label>

              <label style={{ 
                display: 'flex', 
                alignItems: 'center',
                color: '#fff',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox"
                  style={{ marginRight: '8px' }}
                />
                Inside Delivery
              </label>

              <label style={{ 
                display: 'flex', 
                alignItems: 'center',
                color: '#fff',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox"
                  style={{ marginRight: '8px' }}
                />
                Life-Gate
              </label>

              <label style={{ 
                display: 'flex', 
                alignItems: 'center',
                color: '#fff',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox"
                  style={{ marginRight: '8px' }}
                />
                Residential/Non-commercial
              </label>

              <label style={{ 
                display: 'flex', 
                alignItems: 'center',
                color: '#fff',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox"
                  style={{ marginRight: '8px' }}
                />
                Saturday/Sunday
              </label>
            </div>
          </div>
        </div>

        <button style={{
          width: '100%',
          padding: '12px',
          backgroundColor: '#7367f0',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          marginTop: '24px'
        }}>
          Calculate Rate
        </button>
      </div>

      {/* 添加历史记录弹窗 */}
      <HistoryModal />
      <PriceDetailModal 
        isVisible={showPriceDetail}
        onClose={() => setShowPriceDetail(false)}
        priceDetails={selectedPriceDetails}
      />
    </div>
  );
};

export default DomesticQuote; 