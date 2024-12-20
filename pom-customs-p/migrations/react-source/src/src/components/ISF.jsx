import React, { useState } from 'react';
import CreateISF from './CreateISF';

const ISF = () => {
  const [showCreate, setShowCreate] = useState(false);
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  if (showCreate) {
    return <CreateISF onBack={() => setShowCreate(false)} />;
  }

  return (
    <div style={{ 
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      background: '#000000'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        margin: '20px 20px 20px'
      }}>
        <div style={{ color: '#ffffff' }}>ISF Filing</div>
        <button 
          onClick={() => setShowCreate(true)}
          style={{
            background: '#7367f0',
            color: '#ffffff',
            border: 'none',
            padding: '6px 16px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '13px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <span>+</span>
          <span>Add</span>
        </button>
      </div>

      <div style={{ 
        background: '#1b1b29', 
        margin: '0 20px',
        padding: '20px',
        borderRadius: '8px'
      }}>
        <div style={{ color: '#ffffff', marginBottom: '15px' }}>SEARCH BY</div>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(5, minmax(100px, 1fr))',
          gap: '30px',
          alignItems: 'start'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: '#ffffff', fontSize: '12px' }}>File No.</label>
            <input 
              type="text" 
              placeholder="Ex.123456" 
              style={{
                width: '100%',
                background: '#151521',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '4px',
                padding: '3px 6px',
                color: '#ffffff',
                fontSize: '11px',
                height: '24px'
              }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: '#ffffff', fontSize: '12px' }}>Customs Response No.</label>
            <input 
              type="text" 
              placeholder="Ex.123456" 
              style={{
                width: '100%',
                background: '#151521',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '4px',
                padding: '3px 6px',
                color: '#ffffff',
                fontSize: '11px',
                height: '24px'
              }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: '#ffffff', fontSize: '12px' }}>Ocean Bill No.</label>
            <input 
              type="text" 
              placeholder="Ex.ABCDEF" 
              style={{
                width: '100%',
                background: '#151521',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '4px',
                padding: '3px 6px',
                color: '#ffffff',
                fontSize: '11px',
                height: '24px'
              }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: '#ffffff', fontSize: '12px' }}>Master Bill No.</label>
            <input 
              type="text" 
              placeholder="Voyage" 
              style={{
                width: '100%',
                background: '#151521',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '4px',
                padding: '3px 6px',
                color: '#ffffff',
                fontSize: '11px',
                height: '24px'
              }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: '#ffffff', fontSize: '12px' }}>Bill SCAC</label>
            <div style={{ 
              display: 'flex', 
              gap: '8px',
              position: 'relative'
            }}>
              <input 
                type="text" 
                placeholder="Ex.123456789"
                style={{
                  width: '100%',
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '3px 6px',
                  color: '#ffffff',
                  fontSize: '11px',
                  height: '24px'
                }}
              />
              <div style={{
                position: 'absolute',
                right: '0',
                top: '0',
                display: 'flex',
                gap: '8px'
              }}>
                <button 
                  style={{
                    width: '24px',
                    height: '24px',
                    background: '#151521',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '4px',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                  onClick={() => setShowMoreFilters(!showMoreFilters)}
                >
                  ☰
                </button>
                <button style={{
                  width: '24px',
                  height: '24px',
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}>
                  🔍
                </button>
              </div>
            </div>
          </div>
        </div>

        {showMoreFilters && (
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(5, minmax(100px, 1fr))',
            gap: '30px',
            alignItems: 'start',
            marginTop: '16px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Importer of Record</label>
              <input 
                type="text" 
                placeholder="Ex.Company ABC"
                style={{
                  width: '100%',
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '3px 6px',
                  color: '#ffffff',
                  fontSize: '11px',
                  height: '24px'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Date Range</label>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input 
                  type="text" 
                  placeholder="YYYY/MM/DD"
                  style={{
                    flex: 1,
                    background: '#151521',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '4px',
                    padding: '3px 6px',
                    color: '#ffffff',
                    fontSize: '11px',
                    height: '24px'
                  }}
                />
                <span style={{ color: '#ffffff' }}>-</span>
                <input 
                  type="text" 
                  placeholder="YYYY/MM/DD"
                  style={{
                    flex: 1,
                    background: '#151521',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '4px',
                    padding: '3px 6px',
                    color: '#ffffff',
                    fontSize: '11px',
                    height: '24px'
                  }}
                />
              </div>
            </div>
            <div></div>
            <div></div>
            <div></div>
          </div>
        )}
      </div>

      <div style={{ 
        background: '#1b1b29',
        margin: '40px 20px 0',
        borderRadius: '8px',
        overflow: 'hidden'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#1e1e2d' }}>
              <th style={{ 
                padding: '12px 16px',
                width: '40px'
              }}>
                <input 
                  type="checkbox" 
                  style={{
                    margin: 0,
                    cursor: 'pointer'
                  }}
                />
              </th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>File No</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Master Bill No</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Shipment Type</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Mode of Transport</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Vessel Name</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Voyage No</th>
            </tr>
          </thead>
          <tbody style={{ background: '#151521' }}>
            <tr>
              <td style={{ 
                padding: '12px 16px',
                textAlign: 'center',
                borderBottom: '1px solid rgba(255,255,255,0.05)'
              }}>
                <input 
                  type="checkbox" 
                  style={{
                    margin: 0,
                    cursor: 'pointer'
                  }}
                />
              </td>
              <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>MBLNO123</td>
              <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>HBLNO123</td>
              <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>FCL</td>
              <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Ocean</td>
              <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>VESSEL123</td>
              <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>VOY123</td>
            </tr>
            {/* 可以添加更多行 */}
          </tbody>
        </table>

        {/* 添加分页部分 */}
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          padding: '16px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          alignItems: 'center',
          gap: '16px'
        }}>
          <span style={{ color: '#ffffff', fontSize: '13px' }}>Total: 53</span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              cursor: 'pointer',
              fontSize: '14px'
            }}>
              ←
            </button>
            <button style={{
              background: '#7367f0',
              border: 'none',
              color: '#ffffff',
              width: '32px',
              height: '32px',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
              1
            </button>
            <button style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
              2
            </button>
            <button style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
              3
            </button>
            <button style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
              4
            </button>
            <button style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
              5
            </button>
            <button style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
              6
            </button>
            <button style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              cursor: 'pointer',
              fontSize: '14px'
            }}>
              →
            </button>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginLeft: '8px',
              background: '#1b1b29',
              padding: '4px 12px',
              borderRadius: '4px'
            }}>
              <span style={{ color: '#ffffff' }}>10 / Page</span>
              <span style={{ color: '#ffffff' }}>▼</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ISF; 