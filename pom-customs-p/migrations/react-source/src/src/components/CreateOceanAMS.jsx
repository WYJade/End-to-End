import React from 'react';
import { useState } from 'react';

const CreateOceanAMS = ({ onBack }) => {
  const [showAlsoNotify, setShowAlsoNotify] = useState(false);
  const [containers, setContainers] = useState([{
    containerNo: '',
    containerType: '',
    sealNo: '',
    packageQty: '',
    weight: '',
    volume: '',
    mode: '',
    hts: '',
    countryOrigin: ''
  }]);
  const [hazardous, setHazardous] = useState([{
    packageGroup: '',
    unNo: '',
    class: '',
    pageNo: '',
    flashpointTemp: '',
    flashpointUnit: '',
    contactInfo: '',
    descriptionLabel: ''
  }]);

  const handleAddContainer = () => {
    setContainers([...containers, {
      containerNo: '',
      containerType: '',
      sealNo: '',
      packageQty: '',
      weight: '',
      volume: '',
      mode: '',
      hts: '',
      countryOrigin: ''
    }]);
  };

  const handleDeleteContainer = (index) => {
    const newContainers = containers.filter((_, i) => i !== index);
    setContainers(newContainers);
  };

  const handleAddHazardous = () => {
    setHazardous([...hazardous, {
      packageGroup: '',
      unNo: '',
      class: '',
      pageNo: '',
      flashpointTemp: '',
      flashpointUnit: '',
      contactInfo: '',
      descriptionLabel: ''
    }]);
  };

  const handleDeleteHazardous = (index) => {
    const newHazardous = hazardous.filter((_, i) => i !== index);
    setHazardous(newHazardous);
  };

  const Modal = ({ onClose }) => (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: '#1b1b29',
        borderRadius: '8px',
        padding: '24px',
        width: '90%',
        maxWidth: '600px',
        maxHeight: '90vh',
        overflow: 'auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#ffffff', fontSize: '16px' }}>Also Notify Info</h3>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              cursor: 'pointer',
              fontSize: '20px'
            }}
          >
            ×
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ color: '#ffffff', fontSize: '12px' }}>Company Name</label>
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
          <label style={{ color: '#ffffff', fontSize: '12px' }}>Address</label>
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
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '8px'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: '#ffffff', fontSize: '12px' }}>City</label>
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
            <label style={{ color: '#ffffff', fontSize: '12px' }}>Country</label>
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
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '8px'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: '#ffffff', fontSize: '12px' }}>State/Province</label>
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
            <label style={{ color: '#ffffff', fontSize: '12px' }}>Zip Code</label>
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact</label>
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
          <label style={{ color: '#ffffff', fontSize: '12px' }}>Phone</label>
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
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          marginTop: '24px'
        }}>
          <button 
            onClick={onClose}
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
          <button 
            style={{
              background: '#7367f0',
              border: 'none',
              color: '#ffffff',
              padding: '8px 24px',
              borderRadius: '4px',
              cursor: 'pointer',
              width: '120px'
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );

  // 定义枚举选项
  const containerTypes = [
    '20GP', '40GP', '40HQ', '45HQ',
    '20RF', '40RF', '20OT', '40OT',
    '20FR', '40FR', '20TK', '40TK'
  ];

  const modes = [
    'FCL', 'LCL'
  ];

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
        alignItems: 'center',
        gap: '12px',
        marginBottom: '24px'
      }}>
        <button 
          onClick={onBack}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#ffffff',
            cursor: 'pointer',
            fontSize: '20px',
            padding: '4px'
          }}
        >
          ←
        </button>
        <h1 style={{ color: '#ffffff', fontSize: '20px', fontWeight: 'normal' }}>Create Ocean AMS</h1>
      </div>

      <div style={{
        background: '#1b1b29',
        borderRadius: '8px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px'
        }}>
          <div style={{ 
            padding: '16px',
            background: '#151521',
            borderRadius: '4px'
          }}>
            <h3 style={{ color: '#ffffff', fontSize: '14px', marginBottom: '16px' }}>Shipper Info</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Company Name</label>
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Address</label>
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
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>City</label>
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
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Country</label>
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
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>State/Province</label>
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
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Zip Code</label>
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
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact</label>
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Phone</label>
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

          {/* Consignee Info */}
          <div style={{ 
            padding: '16px',
            background: '#151521',
            borderRadius: '4px'
          }}>
            <h3 style={{ color: '#ffffff', fontSize: '14px', marginBottom: '16px' }}>Consignee Info</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Company Name</label>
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Address</label>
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
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>City</label>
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
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Country</label>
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
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>State/Province</label>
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
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Zip Code</label>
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
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact</label>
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Phone</label>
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

          {/* Notify Info */}
          <div style={{ 
            padding: '16px',
            background: '#151521',
            borderRadius: '4px'
          }}>
            <div style={{ 
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px'
            }}>
              <h3 style={{ color: '#ffffff', fontSize: '14px' }}>Notify Info</h3>
              <button
                onClick={() => setShowAlsoNotify(true)}
                style={{
                  background: 'transparent',
                  border: '1px solid #7367f0',
                  color: '#7367f0',
                  padding: '4px 12px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                Also Notify Info
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Company Name</label>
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Address</label>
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
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>City</label>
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
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Country</label>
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
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>State/Province</label>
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
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Zip Code</label>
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
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact</label>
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Phone</label>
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
        </div>

        {/* Initial Information */}
        <div style={{ 
          padding: '10px',
          background: '#151521',
          borderRadius: '4px'
        }}>
          <h2 style={{ color: '#ffffff', fontSize: '16px', marginBottom: '16px' }}>Initial Information</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>B/L Sales Number</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>B/L Type</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>SCAC Code</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Master B/L of Lading Number</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>House B/L of Lading Number</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Mode</label>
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Is Master Issued?</label>
              <div style={{
                width: '40px',
                height: '20px',
                background: '#7367f0',
                borderRadius: '10px',
                position: 'relative',
                cursor: 'pointer'
              }}>
                <div style={{
                  width: '16px',
                  height: '16px',
                  background: '#ffffff',
                  borderRadius: '50%',
                  position: 'absolute',
                  right: '2px',
                  top: '2px'
                }} />
              </div>
            </div>
          </div>
        </div>

        {/* Transport Information */}
        <div style={{ 
          padding: '16px',
          background: '#151521',
          borderRadius: '4px'
        }}>
          <h3 style={{ color: '#ffffff', fontSize: '14px', marginBottom: '16px' }}>Transport Information</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px'
          }}>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Vessel Country Code</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Lloyd IMO</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Voyage Number</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Modified Sequence Number</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Discharge Transport Mode Code</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Port of Record</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Transport Mode Code</label>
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

        {/* Container Information */}
        <div style={{ 
          padding: '16px',
          background: '#151521',
          borderRadius: '4px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <h3 style={{ color: '#ffffff', fontSize: '14px' }}>Container Information</h3>
            <button
              onClick={handleAddContainer}
              style={{
                background: '#7367f0',
                border: 'none',
                color: '#ffffff',
                padding: '4px 12px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span>+</span>
              <span>Add Container</span>
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {containers.map((container, index) => (
              <div key={index} style={{ 
                display: 'flex',
                gap: '8px',
                alignItems: 'flex-end'
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(9, 1fr)',
                  gap: '8px',
                  alignItems: 'end',
                  flex: 1
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>Container no.</label>
                    <input 
                      type="text"
                      value={container.containerNo}
                      onChange={(e) => {
                        const newContainers = [...containers];
                        newContainers[index].containerNo = e.target.value;
                        setContainers(newContainers);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>Container type.</label>
                    <select
                      value={container.containerType}
                      onChange={(e) => {
                        const newContainers = [...containers];
                        newContainers[index].containerType = e.target.value;
                        setContainers(newContainers);
                      }}
                      style={{
                        background: '#151521',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '4px',
                        padding: '8px',
                        color: '#ffffff',
                        appearance: 'none',
                        backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg width='12' height='7' viewBox='0 0 12 7' fill='none' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M1 1L6 6L11 1' stroke='%23ffffff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3e%3c/svg%3e")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 8px center',
                        paddingRight: '24px'
                      }}
                    >
                      <option value="">Select type</option>
                      {containerTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>Seal NO</label>
                    <input 
                      type="text"
                      value={container.sealNo}
                      onChange={(e) => {
                        const newContainers = [...containers];
                        newContainers[index].sealNo = e.target.value;
                        setContainers(newContainers);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>Package QTY</label>
                    <input 
                      type="text"
                      value={container.packageQty}
                      onChange={(e) => {
                        const newContainers = [...containers];
                        newContainers[index].packageQty = e.target.value;
                        setContainers(newContainers);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>weight(KG)</label>
                    <input 
                      type="text"
                      value={container.weight}
                      onChange={(e) => {
                        const newContainers = [...containers];
                        newContainers[index].weight = e.target.value;
                        setContainers(newContainers);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>volume</label>
                    <input 
                      type="text"
                      value={container.volume}
                      onChange={(e) => {
                        const newContainers = [...containers];
                        newContainers[index].volume = e.target.value;
                        setContainers(newContainers);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>mode</label>
                    <select
                      value={container.mode}
                      onChange={(e) => {
                        const newContainers = [...containers];
                        newContainers[index].mode = e.target.value;
                        setContainers(newContainers);
                      }}
                      style={{
                        background: '#151521',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '4px',
                        padding: '8px',
                        color: '#ffffff',
                        appearance: 'none',
                        backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg width='12' height='7' viewBox='0 0 12 7' fill='none' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M1 1L6 6L11 1' stroke='%23ffffff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3e%3c/svg%3e")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 8px center',
                        paddingRight: '24px'
                      }}
                    >
                      <option value="">Select mode</option>
                      {modes.map(mode => (
                        <option key={mode} value={mode}>{mode}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>HTS</label>
                    <input 
                      type="text"
                      value={container.hts}
                      onChange={(e) => {
                        const newContainers = [...containers];
                        newContainers[index].hts = e.target.value;
                        setContainers(newContainers);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>Country Origin</label>
                    <input 
                      type="text"
                      value={container.countryOrigin}
                      onChange={(e) => {
                        const newContainers = [...containers];
                        newContainers[index].countryOrigin = e.target.value;
                        setContainers(newContainers);
                      }}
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
                <button
                  onClick={() => handleDeleteContainer(index)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#ff4d4f',
                    cursor: 'pointer',
                    padding: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M3 6h18"></path>
                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Hazardous Information */}
        <div style={{ 
          padding: '16px',
          background: '#151521',
          borderRadius: '4px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <h3 style={{ color: '#ffffff', fontSize: '14px' }}>Hazardous Information</h3>
            <button
              onClick={handleAddHazardous}
              style={{
                background: '#7367f0',
                border: 'none',
                color: '#ffffff',
                padding: '4px 12px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span>+</span>
              <span>Add Hazardous</span>
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {hazardous.map((item, index) => (
              <div key={index} style={{ 
                display: 'flex',
                gap: '8px',
                alignItems: 'flex-end'
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(8, 1fr)',
                  gap: '8px',
                  alignItems: 'end',
                  flex: 1
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>Package Group *</label>
                    <input 
                      type="text"
                      value={item.packageGroup}
                      onChange={(e) => {
                        const newHazardous = [...hazardous];
                        newHazardous[index].packageGroup = e.target.value;
                        setHazardous(newHazardous);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>UN No. *</label>
                    <input 
                      type="text"
                      value={item.unNo}
                      onChange={(e) => {
                        const newHazardous = [...hazardous];
                        newHazardous[index].unNo = e.target.value;
                        setHazardous(newHazardous);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>Class *</label>
                    <input 
                      type="text"
                      value={item.class}
                      onChange={(e) => {
                        const newHazardous = [...hazardous];
                        newHazardous[index].class = e.target.value;
                        setHazardous(newHazardous);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>page No. *</label>
                    <input 
                      type="text"
                      value={item.pageNo}
                      onChange={(e) => {
                        const newHazardous = [...hazardous];
                        newHazardous[index].pageNo = e.target.value;
                        setHazardous(newHazardous);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>Flashpoint Temp</label>
                    <input 
                      type="text"
                      value={item.flashpointTemp}
                      onChange={(e) => {
                        const newHazardous = [...hazardous];
                        newHazardous[index].flashpointTemp = e.target.value;
                        setHazardous(newHazardous);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>Flashpoint Unit</label>
                    <input 
                      type="text"
                      value={item.flashpointUnit}
                      onChange={(e) => {
                        const newHazardous = [...hazardous];
                        newHazardous[index].flashpointUnit = e.target.value;
                        setHazardous(newHazardous);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact Name/Number</label>
                    <input 
                      type="text"
                      value={item.contactInfo}
                      onChange={(e) => {
                        const newHazardous = [...hazardous];
                        newHazardous[index].contactInfo = e.target.value;
                        setHazardous(newHazardous);
                      }}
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
                    <label style={{ color: '#ffffff', fontSize: '12px' }}>Description Label</label>
                    <input 
                      type="text"
                      value={item.descriptionLabel}
                      onChange={(e) => {
                        const newHazardous = [...hazardous];
                        newHazardous[index].descriptionLabel = e.target.value;
                        setHazardous(newHazardous);
                      }}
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
                <button
                  onClick={() => handleDeleteHazardous(index)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#ff4d4f',
                    cursor: 'pointer',
                    padding: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M3 6h18"></path>
                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Ports */}
        <div style={{ 
          padding: '10px',
          background: '#151521',
          borderRadius: '4px'
        }}>
          <h2 style={{ color: '#ffffff', fontSize: '16px', marginBottom: '16px' }}>Ports</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Port of Loading Code</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  placeholder="Port Name"
                  style={{
                    flex: 1,
                    background: '#151521',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '4px',
                    padding: '8px',
                    color: '#ffffff'
                  }}
                />
                <button style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: 'rgba(255,255,255,0.5)',
                  cursor: 'pointer'
                }}>
                  Port Code
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>First Foreign Port Code</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  placeholder="Port Name"
                  style={{
                    flex: 1,
                    background: '#151521',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '4px',
                    padding: '8px',
                    color: '#ffffff'
                  }}
                />
                <button style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: 'rgba(255,255,255,0.5)',
                  cursor: 'pointer'
                }}>
                  Port Code
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Last Foreign Port Code</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  placeholder="Port Name"
                  style={{
                    flex: 1,
                    background: '#151521',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '4px',
                    padding: '8px',
                    color: '#ffffff'
                  }}
                />
                <button style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: 'rgba(255,255,255,0.5)',
                  cursor: 'pointer'
                }}>
                  Port Code
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Port of Loading Code</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  placeholder="Port Name"
                  style={{
                    flex: 1,
                    background: '#151521',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '4px',
                    padding: '8px',
                    color: '#ffffff'
                  }}
                />
                <button style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: 'rgba(255,255,255,0.5)',
                  cursor: 'pointer'
                }}>
                  Port Code
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>US Destination Port</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  placeholder="Port Name"
                  style={{
                    flex: 1,
                    background: '#151521',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '4px',
                    padding: '8px',
                    color: '#ffffff'
                  }}
                />
                <button style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: 'rgba(255,255,255,0.5)',
                  cursor: 'pointer'
                }}>
                  Port Code
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Foreign Destination Port</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  placeholder="Port Name"
                  style={{
                    flex: 1,
                    background: '#151521',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '4px',
                    padding: '8px',
                    color: '#ffffff'
                  }}
                />
                <button style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: 'rgba(255,255,255,0.5)',
                  cursor: 'pointer'
                }}>
                  Port Code
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Measurements */}
        <div style={{ 
          padding: '10px',
          background: '#151521',
          borderRadius: '4px'
        }}>
          <h2 style={{ color: '#ffffff', fontSize: '16px', marginBottom: '16px' }}>Measurements</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Weight</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Weight Unit</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Volume</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Volume Unit</label>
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

        {/* Miscellaneous Information */}
        <div style={{ 
          padding: '10px',
          background: '#151521',
          borderRadius: '4px'
        }}>
          <h2 style={{ color: '#ffffff', fontSize: '16px', marginBottom: '16px' }}>Miscellaneous Information</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Sub-master Serial Num</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Manifest Quantity</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Manifest Unit Code</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Payment Method</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Inward Carrier Code</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Vessel Entry Type</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Vessel Number</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Inward Transport Mode Code</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Vessel Arrival Name</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Broker Carrier Identifier</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Second Notify Party 1</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Second Notify Party 2</label>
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Is ISF AMS?</label>
              <div style={{
                width: '40px',
                height: '20px',
                background: '#7367f0',
                borderRadius: '10px',
                position: 'relative',
                cursor: 'pointer'
              }}>
                <div style={{
                  width: '16px',
                  height: '16px',
                  background: '#ffffff',
                  borderRadius: '50%',
                  position: 'absolute',
                  right: '2px',
                  top: '2px'
                }} />
              </div>
            </div>
          </div>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          marginTop: '10px'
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

      {/* 弹窗 */}
      {showAlsoNotify && <Modal onClose={() => setShowAlsoNotify(false)} />}
    </div>
  );
};

export default CreateOceanAMS; 