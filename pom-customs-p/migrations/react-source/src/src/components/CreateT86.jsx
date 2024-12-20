import React from 'react';
import { useState } from 'react';

const CreateT86 = ({ onBack }) => {
  const [products, setProducts] = useState([{
    productName: '',
    htsCode: '',
    description: '',
    countryOfOrigin: '',
    quantity: '',
    unitPrice: '',
    totalPrice: '',
    retailPrice: ''
  }]);

  const handleAddProduct = () => {
    setProducts([...products, {
      productName: '',
      htsCode: '',
      description: '',
      countryOfOrigin: '',
      quantity: '',
      unitPrice: '',
      totalPrice: '',
      retailPrice: ''
    }]);
  };

  const handleDeleteProduct = (index) => {
    const newProducts = products.filter((_, i) => i !== index);
    setProducts(newProducts);
  };

  const handleProductChange = (index, field, value) => {
    const newProducts = [...products];
    newProducts[index][field] = value;
    setProducts(newProducts);
  };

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
        <h1 style={{ color: '#ffffff', fontSize: '20px', fontWeight: 'normal' }}>Create T86 Clearance</h1>
      </div>

      {/* Project 和 Shipment No 区域 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '24px',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ color: '#ffffff', fontSize: '12px' }}>Project</label>
          <select
            style={{
              background: '#151521',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '4px',
              padding: '8px',
              color: '#ffffff',
              height: '37px'
            }}
          >
            <option value="">Select project</option>
            {/* 这里可以添加项目选项 */}
          </select>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ color: '#ffffff', fontSize: '12px' }}>Shipment No</label>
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

      {/* 表单内容区域 */}
      <div style={{
        background: '#1b1b29',
        borderRadius: '8px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        {/* 发件人和收件人区域 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px'
        }}>
          {/* 发件人信息 */}
          <div style={{
            background: '#151521',
            borderRadius: '4px',
            padding: '16px'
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
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact Name</label>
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
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact Phone</label>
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

          {/* 收件人信息 */}
          <div style={{
            background: '#151521',
            borderRadius: '4px',
            padding: '16px'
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
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact Name</label>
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
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact Phone</label>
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

          {/* Importer Info */}
          <div style={{
            background: '#151521',
            borderRadius: '4px',
            padding: '16px'
          }}>
            <h3 style={{ color: '#ffffff', fontSize: '14px', marginBottom: '16px' }}>Importer Info</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Company Name</label>
                <input 
                  type="text"
                  placeholder="Enter company name"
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
                  placeholder="Enter address"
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
                    placeholder="Enter city"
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
                    placeholder="Enter country"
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
                    placeholder="Enter state/province"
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
                    placeholder="Enter zip code"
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
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact Name</label>
                  <input 
                    type="text"
                    placeholder="Enter contact name"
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
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact Phone</label>
                  <input 
                    type="text"
                    placeholder="Enter phone number"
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
        </div>

        {/* Transport Information */}
        <div style={{
          background: '#151521',
          borderRadius: '4px',
          padding: '16px'
        }}>
          <h3 style={{ color: '#ffffff', fontSize: '14px', marginBottom: '16px' }}>Transport Information</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Tracking No</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>BOL</label>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Broker Ref. No.</label>
              <input 
                type="text" 
                placeholder="Enter broker reference"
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Transport Mode</label>
              <select
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '8px',
                  color: '#ffffff',
                  height: '37px'
                }}
              >
                <option value="">Select mode</option>
                <option value="air">Air</option>
                <option value="ocean">Ocean</option>
                <option value="land">Land</option>
              </select>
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Port of Loading</label>
              <input 
                type="text" 
                placeholder="Enter loading port"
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Port of Discharge</label>
              <input 
                type="text" 
                placeholder="Enter discharge port"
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Shipping Rate</label>
              <input 
                type="text" 
                placeholder="Enter rate"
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
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Export Date</label>
              <input 
                type="text" 
                placeholder="MM/DD/YYYY"
                onFocus={(e) => e.target.type = 'date'}
                onBlur={(e) => {
                  e.target.type = 'text';
                  if (!e.target.value) {
                    e.target.placeholder = 'MM/DD/YYYY';
                  }
                }}
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '0 8px',
                  color: '#ffffff',
                  height: '35px',
                  lineHeight: '35px',
                  '::placeholder': {
                    color: 'rgba(255,255,255,0.3)'
                  }
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Arrival Date</label>
              <input 
                type="text" 
                placeholder="MM/DD/YYYY"
                onFocus={(e) => e.target.type = 'date'}
                onBlur={(e) => {
                  e.target.type = 'text';
                  if (!e.target.value) {
                    e.target.placeholder = 'MM/DD/YYYY';
                  }
                }}
                style={{
                  background: '#151521',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  padding: '0 8px',
                  color: '#ffffff',
                  height: '35px',
                  lineHeight: '35px',
                  '::placeholder': {
                    color: 'rgba(255,255,255,0.3)'
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* Product Information */}
        <div style={{ 
          background: '#151521',
          borderRadius: '4px',
          padding: '16px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <h3 style={{ color: '#ffffff', fontSize: '14px' }}>Product Information</h3>
            <button
              onClick={handleAddProduct}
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
              <span>Add Product</span>
            </button>
          </div>
          {products.map((product, index) => (
            <div key={index} style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(9, 1fr)',
              gap: '16px',
              marginBottom: index < products.length - 1 ? '16px' : '0'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Product Name</label>
                <input 
                  type="text" 
                  value={product.productName}
                  onChange={(e) => handleProductChange(index, 'productName', e.target.value)}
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>HTS Code</label>
                <input 
                  type="text" 
                  value={product.htsCode}
                  onChange={(e) => handleProductChange(index, 'htsCode', e.target.value)}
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Description</label>
                <input 
                  type="text" 
                  value={product.description}
                  onChange={(e) => handleProductChange(index, 'description', e.target.value)}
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Country of Origin</label>
                <input 
                  type="text" 
                  value={product.countryOfOrigin}
                  onChange={(e) => handleProductChange(index, 'countryOfOrigin', e.target.value)}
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Quantity</label>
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Unit Price ($)</label>
                <input 
                  type="text" 
                  value={product.unitPrice}
                  onChange={(e) => handleProductChange(index, 'unitPrice', e.target.value)}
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Total Price ($)</label>
                <input 
                  type="text" 
                  value={product.totalPrice}
                  onChange={(e) => handleProductChange(index, 'totalPrice', e.target.value)}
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
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Retail Price ($)</label>
                <input 
                  type="text" 
                  value={product.retailPrice}
                  onChange={(e) => handleProductChange(index, 'retailPrice', e.target.value)}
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
                alignItems: 'flex-end',
                paddingBottom: '8px'
              }}>
                <button
                  onClick={() => handleDeleteProduct(index)}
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
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div style={{ 
          background: '#151521',
          borderRadius: '4px',
          padding: '16px'
        }}>
          <h3 style={{ color: '#ffffff', fontSize: '14px', marginBottom: '16px' }}>Additional Information</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px'
          }}>
            {/* 发票上传 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Invoice</label>
              <div style={{
                border: '1px dashed rgba(255,255,255,0.1)',
                borderRadius: '4px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}>
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.5)" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>
                  Click to upload or drag and drop
                </span>
              </div>
            </div>
            
            {/* 授权文件上传 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Authorization Letter</label>
              <div style={{
                border: '1px dashed rgba(255,255,255,0.1)',
                borderRadius: '4px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}>
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.5)" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>
                  Click to upload or drag and drop
                </span>
              </div>
            </div>

            {/* 其他文件上传 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Other Documents</label>
              <div style={{
                border: '1px dashed rgba(255,255,255,0.1)',
                borderRadius: '4px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}>
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.5)" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>
                  Click to upload or drag and drop
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 底部按钮 */}
      <div style={{
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px',
        marginTop: '24px'
      }}>
        <button
          onClick={onBack}
          style={{
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#ffffff',
            padding: '8px 24px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '13px'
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
            fontSize: '13px'
          }}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default CreateT86; 