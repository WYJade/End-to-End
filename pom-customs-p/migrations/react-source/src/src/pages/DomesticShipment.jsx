import React, { useState } from 'react';

const DomesticShipment = ({ onNavigate }) => {
  const [selectedItems, setSelectedItems] = useState([]);

  // 模拟数据
  const shipments = [
    {
      id: 'DS001',
      channel: 'Channel A',
      channelNo: 'CH001',
      transactionNo: 'TR001',
      orderNo: 'ORD001',
      paymentMethod: 'Credit Card',
      status: 'Processing',
      carrier: 'UPS',
      shipMethod: 'Ground',
      buyerCode: 'BUY001',
      requestShipDate: '2024-02-20',
      createdTime: '2024-02-20 10:30:00',
      updateTime: '2024-02-20 15:45:00'
    }
  ];

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      {/* 标题部分 */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {/* 返回按钮 */}
        <button
          onClick={() => onNavigate('BookShipment')}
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
          Domestic Shipment
        </h2>
      </div>

      {/* 状态标签 */}
      <div style={{ 
        display: 'flex', 
        gap: '12px',
        marginBottom: '12px'
      }}>
        <span style={{ 
          color: '#fff', 
          padding: '4px 12px',
          cursor: 'pointer'
        }}>
          All(0)
        </span>
        <span style={{ 
          color: '#a2a3b7', 
          padding: '4px 12px',
          cursor: 'pointer'
        }}>
          New(0)
        </span>
        <span style={{ 
          color: '#a2a3b7', 
          padding: '4px 12px',
          cursor: 'pointer'
        }}>
          Dispatched(0)
        </span>
        <span style={{ 
          color: '#a2a3b7', 
          padding: '4px 12px',
          cursor: 'pointer'
        }}>
          Processing(0)
        </span>
        <span style={{ 
          color: '#a2a3b7', 
          padding: '4px 12px',
          cursor: 'pointer'
        }}>
          Shipped(0)
        </span>
        <span style={{ 
          color: '#a2a3b7', 
          padding: '4px 12px',
          cursor: 'pointer'
        }}>
          Cancelling(0)
        </span>
        <span style={{ 
          color: '#a2a3b7', 
          padding: '4px 12px',
          cursor: 'pointer'
        }}>
          Cancelled(0)
        </span>
        <span style={{ 
          color: '#a2a3b7', 
          padding: '4px 12px',
          cursor: 'pointer'
        }}>
          Closed(0)
        </span>
      </div>

      {/* 操作按钮组 */}
      <div style={{ 
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px',
        marginBottom: '24px'
      }}>
        <button style={{
          backgroundColor: '#7367f0',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          padding: '8px 16px',
          cursor: 'pointer'
        }}>
          Add New
        </button>
        <button style={{
          backgroundColor: '#7367f0',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          padding: '8px 16px',
          cursor: 'pointer'
        }}>
          Designated carrier
        </button>
        <button style={{
          backgroundColor: '#7367f0',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          padding: '8px 16px',
          cursor: 'pointer'
        }}>
          Accept
        </button>
        <button style={{
          backgroundColor: '#7367f0',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          padding: '8px 16px',
          cursor: 'pointer'
        }}>
          Reject
        </button>
        <button style={{
          backgroundColor: '#7367f0',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          padding: '8px 16px',
          cursor: 'pointer'
        }}>
          void
        </button>
      </div>

      {/* 搜索区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginBottom: '24px'
      }}>
        <div style={{ marginBottom: '16px', color: '#fff' }}>SEARCH BY</div>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
          marginBottom: '20px'
        }}>
          <input 
            type="text"
            placeholder="Order No."
            style={{ 
              width: '100%',
              padding: '8px 12px',
              backgroundColor: '#141414', 
              color: '#fff', 
              border: '1px solid #303030',
              borderRadius: '6px'
            }}
          />
          <input 
            type="text"
            placeholder="Transaction No."
            style={{ 
              width: '100%',
              padding: '8px 12px',
              backgroundColor: '#141414', 
              color: '#fff', 
              border: '1px solid #303030',
              borderRadius: '6px'
            }}
          />
          <input 
            type="text"
            placeholder="ShipMethod"
            style={{ 
              width: '100%',
              padding: '8px 12px',
              backgroundColor: '#141414', 
              color: '#fff', 
              border: '1px solid #303030',
              borderRadius: '6px'
            }}
          />
          <input 
            type="text"
            placeholder="Channel No."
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

        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
          marginBottom: '20px'
        }}>
          <input 
            type="text"
            placeholder="Carrier"
            style={{ 
              width: '100%',
              padding: '8px 12px',
              backgroundColor: '#141414', 
              color: '#fff', 
              border: '1px solid #303030',
              borderRadius: '6px'
            }}
          />
          <input 
            type="text"
            placeholder="Delivery Service"
            style={{ 
              width: '100%',
              padding: '8px 12px',
              backgroundColor: '#141414', 
              color: '#fff', 
              border: '1px solid #303030',
              borderRadius: '6px'
            }}
          />
          <input 
            type="text"
            placeholder="Buyer Code"
            style={{ 
              width: '100%',
              padding: '8px 12px',
              backgroundColor: '#141414', 
              color: '#fff', 
              border: '1px solid #303030',
              borderRadius: '6px'
            }}
          />
          <div style={{ 
            display: 'flex',
            gap: '8px'
          }}>
            <input 
              type="text"
              placeholder="Create Date Start"
              style={{ 
                flex: 1,
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
            <span style={{ color: '#fff', alignSelf: 'center' }}>-</span>
            <input 
              type="text"
              placeholder="Create Date End"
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

        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '20px'
        }}>
          <div style={{ 
            display: 'flex',
            gap: '8px'
          }}>
            <input 
              type="text"
              placeholder="Last Updated Start"
              style={{ 
                flex: 1,
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
            <span style={{ color: '#fff', alignSelf: 'center' }}>-</span>
            <input 
              type="text"
              placeholder="Last Updated End"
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
          <div style={{ 
            display: 'flex',
            gap: '8px'
          }}>
            <input 
              type="text"
              placeholder="Request Ship Date Start"
              style={{ 
                flex: 1,
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
            <span style={{ color: '#fff', alignSelf: 'center' }}>-</span>
            <input 
              type="text"
              placeholder="Request Ship Date End"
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

        <div style={{ 
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px',
          marginTop: '20px'
        }}>
          <button style={{
            backgroundColor: '#141414',
            color: '#fff',
            border: '1px solid #303030',
            borderRadius: '6px',
            padding: '8px 24px',
            cursor: 'pointer'
          }}>
            Close
          </button>
          <button style={{
            backgroundColor: '#7367f0',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            padding: '8px 24px',
            cursor: 'pointer'
          }}>
            Search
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
          gridTemplateColumns: '40px repeat(12, 1fr)',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <input 
              type="checkbox"
              checked={selectedItems.length === shipments.length}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedItems(shipments.map(item => item.id));
                } else {
                  setSelectedItems([]);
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
          <div>CHANNEL</div>
          <div>CHANNEL NO.</div>
          <div>TRANSACTION NO.</div>
          <div>ORDER NO.</div>
          <div>PAYMENT METHOD</div>
          <div>STATUS</div>
          <div>CARRIER</div>
          <div>SHIPMETHOD</div>
          <div>BUYER CODE</div>
          <div>REQUEST SHIP DATE</div>
          <div>CREATED TIME</div>
          <div>UPDATE TIME</div>
        </div>

        {/* 表格内容 */}
        {shipments.length === 0 ? (
          <div style={{ 
            color: '#a2a3b7', 
            textAlign: 'center', 
            padding: '24px 0' 
          }}>
            There is no information to display at this time.
          </div>
        ) : (
          shipments.map((shipment, index) => (
            <div 
              key={shipment.id}
              style={{ 
                display: 'grid',
                gridTemplateColumns: '40px repeat(12, 1fr)',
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
                  checked={selectedItems.includes(shipment.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedItems([...selectedItems, shipment.id]);
                    } else {
                      setSelectedItems(selectedItems.filter(id => id !== shipment.id));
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
              <div>{shipment.channel}</div>
              <div>{shipment.channelNo}</div>
              <div>{shipment.transactionNo}</div>
              <div>{shipment.orderNo}</div>
              <div>{shipment.paymentMethod}</div>
              <div>{shipment.status}</div>
              <div>{shipment.carrier}</div>
              <div>{shipment.shipMethod}</div>
              <div>{shipment.buyerCode}</div>
              <div>{shipment.requestShipDate}</div>
              <div>{shipment.createdTime}</div>
              <div>{shipment.updateTime}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DomesticShipment; 