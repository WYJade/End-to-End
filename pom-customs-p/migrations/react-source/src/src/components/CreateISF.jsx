import React, { useState } from 'react';

const CreateISF = ({ onBack }) => {
  const [showTitle, setShowTitle] = useState(false);

  return (
    <div style={{ 
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      background: '#000000',
      padding: '24px'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            onClick={onBack}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              cursor: 'pointer',
              fontSize: '20px',
              display: 'flex',
              alignItems: 'center',
              padding: '4px'
            }}
          >
            ←
          </button>
          <h1 style={{ color: '#ffffff', fontSize: '20px', fontWeight: 'normal' }}>Create ISF Filing</h1>
        </div>
      </div>

      <div style={{
        background: '#1b1b29',
        borderRadius: '8px',
        padding: '24px'
      }}>
        {/* Initial Information */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ color: '#ffffff', fontSize: '16px', marginBottom: '16px' }}>Initial Information</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Importer Organization ID</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Broker Organization ID</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Entry Type</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Shipment Type</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>File No.</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Customs Response No.</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Status</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Consignee Organization ID</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Mode of Transport</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
          </div>
        </div>

        {/* Shipment Information */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ color: '#ffffff', fontSize: '16px', marginBottom: '16px' }}>
            Shipment Information
          </h2>
          
          {/* 添加 Carrier 标题 */}
          <div className={`carrier-title ${showTitle ? 'show' : ''}`}>
            承运人信息
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Bill SCAC</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Master SCAC</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Master Bill No.</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>House Bill No.</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div 
              onClick={() => setShowTitle(!showTitle)}
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '8px',
                cursor: 'pointer' 
              }}
            >
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Carrier Text</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
                onClick={(e) => e.stopPropagation()} // 防止输入框点击触发父元素点击事件
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Carrier Code</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Vessel Name</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Voyage No.</label>
              <input 
                type="text" 
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>ETD</label>
              <input 
                type="text" 
                placeholder="YYYY/MM/DD"
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>ETA</label>
              <input 
                type="text" 
                placeholder="YYYY/MM/DD"
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>ATD</label>
              <input 
                type="text" 
                placeholder="YYYY/MM/DD"
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>ATA</label>
              <input 
                type="text" 
                placeholder="YYYY/MM/DD"
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
          </div>
        </div>

        {/* Port Information */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ color: '#ffffff', fontSize: '16px', marginBottom: '16px' }}>Port Information</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Port of Loading Text</label>
              <input 
                type="text" 
                placeholder="Port Name"
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Port of Lading Code</label>
              <input 
                type="text" 
                placeholder="Port Name"
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Port of Discharge Text</label>
              <input 
                type="text" 
                placeholder="Port Name"
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Port of Discharge Code</label>
              <input 
                type="text" 
                placeholder="Port Name"
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff'
                }}
              />
            </div>
          </div>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          marginTop: '24px'
        }}>
          <button 
            onClick={onBack}
            style={{
              background: 'transparent',
              border: '1px solid #7367f0',
              color: '#7367f0',
              padding: '8px 24px',
              borderRadius: '4px',
              cursor: 'pointer',
              width: '120px'
            }}
          >
            Cancel
          </button>
          <button style={{
            background: '#7367f0',
            border: 'none',
            color: '#ffffff',
            padding: '8px 24px',
            borderRadius: '4px',
            cursor: 'pointer',
            width: '120px'
          }}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateISF; 