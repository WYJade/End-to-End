import React from 'react';

const BookShipment = ({ onNavigate }) => {
  return (
    <div style={{ padding: '24px', backgroundColor: '#141414' }}>
      {/* 标题和按钮容器 */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '24px'
      }}>
        <h2 style={{ 
          color: '#fff',
          margin: 0,
          fontSize: '20px',
          fontWeight: 500
        }}>
          Book Shipment
        </h2>
      </div>

      {/* 卡片容器 */}
      <div style={{ 
        display: 'flex', 
        gap: '24px',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 'calc(100vh - 200px)'
      }}>
        {/* International Card */}
        <div style={{
          backgroundColor: '#1f1f1f',
          borderRadius: '8px',
          padding: '24px',
          width: '300px',
          textAlign: 'center'
        }}>
          <h3 style={{ 
            color: '#fff',
            marginBottom: '16px',
            fontSize: '18px'
          }}>
            International
          </h3>
          <p style={{ 
            color: '#999',
            marginBottom: '24px',
            fontSize: '14px'
          }}>
            Create international shipping booking
          </p>
          <button
            onClick={() => onNavigate('InternationalShipment')}
            style={{
              padding: '8px 24px',
              backgroundColor: '#7367f0',
              border: 'none',
              borderRadius: '6px',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            Go to booking
          </button>
        </div>

        {/* Domestic Card */}
        <div style={{
          backgroundColor: '#1f1f1f',
          borderRadius: '8px',
          padding: '24px',
          width: '300px',
          textAlign: 'center'
        }}>
          <h3 style={{ 
            color: '#fff',
            marginBottom: '16px',
            fontSize: '18px'
          }}>
            Domestic
          </h3>
          <p style={{ 
            color: '#999',
            marginBottom: '24px',
            fontSize: '14px'
          }}>
            Create domestic shipping booking
          </p>
          <button
            onClick={() => onNavigate('DomesticShipment')}
            style={{
              padding: '8px 24px',
              backgroundColor: '#7367f0',
              border: 'none',
              borderRadius: '6px',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            Go to booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookShipment; 