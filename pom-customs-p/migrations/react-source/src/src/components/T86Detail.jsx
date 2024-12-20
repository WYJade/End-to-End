import React, { useState } from 'react';

const T86Detail = ({ id, onBack }) => {
  const [isEditing, setIsEditing] = useState(false);
  // 模拟数据
  const detail = {
    project: 'Project A',
    shipmentNo: 'SHP001',
    status: 'Pending',
    clearanceNo: 'CLR20240321001',
    shipper: {
      companyName: 'ABC Company',
      address: '123 Shipper St',
      city: 'Shanghai',
      country: 'China',
      stateProvince: 'Shanghai',
      zipCode: '200000',
      contactName: 'John Smith',
      contactPhone: '+86 123456789'
    },
    consignee: {
      companyName: 'XYZ Corp',
      address: '456 Consignee Ave',
      city: 'Los Angeles',
      country: 'USA',
      stateProvince: 'California',
      zipCode: '90001',
      contactName: 'Jane Doe',
      contactPhone: '+1 987654321'
    },
    importer: {
      companyName: 'Import Corp',
      address: '789 Importer Rd',
      city: 'Chicago',
      country: 'USA',
      stateProvince: 'Illinois',
      zipCode: '60601',
      contactName: 'Tom Wilson',
      contactPhone: '+1 555-0123'
    },
    transport: {
      trackingNo: 'TRK001',
      bol: 'BOL001',
      brokerRefNo: 'BRK001',
      transportMode: 'Ocean',
      carrierCode: 'CAR001',
      vesselName: 'VESSEL001',
      voyageNumber: 'VOY001',
      portOfLoading: 'Shanghai',
      portOfDischarge: 'Los Angeles',
      shippingRate: '1000.00',
      exportDate: '2024-03-20',
      arrivalDate: '2024-04-05'
    },
    products: [
      {
        productName: 'Product 1',
        htsCode: 'HTS001',
        description: 'Product description',
        countryOfOrigin: 'China',
        quantity: '100',
        unitPrice: '10.00',
        totalPrice: '1000.00',
        retailPrice: '20.00'
      }
    ],
    documents: {
      invoice: 'invoice.pdf',
      invoiceUrl: '/path/to/invoice.pdf',
      authLetter: 'auth.pdf',
      authLetterUrl: '/path/to/auth.pdf',
      otherDocs: 'other.pdf',
      otherDocsUrl: '/path/to/other.pdf'
    }
  };

  // 状态颜色映射
  const statusColors = {
    'Pending': '#ff9f43',      // 橙色
    'Processing': '#7367f0',   // 紫色
    'Completed': '#28c76f',    // 绿色
    'Failed': '#ea5455',       // 红色
    'Cancelled': '#82868b'     // 灰色
  };

  // 状态样式生成函数
  const getStatusStyle = (status) => ({
    display: 'inline-block',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '12px',
    color: '#ffffff',
    background: statusColors[status] || '#82868b',
    textAlign: 'center'
  });

  // 通用的输入框样式
  const inputStyle = {
    background: '#151521',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '4px',
    padding: '8px',
    color: '#ffffff',
    pointerEvents: 'none'  // 禁用交互
  };

  // 判断是否可以编辑
  const canEdit = detail.status !== 'Completed';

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
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flex: 1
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
          <h1 style={{ color: '#ffffff', fontSize: '20px', fontWeight: 'normal' }}>T86 Clearance Detail</h1>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            marginLeft: '24px'
          }}>
            <span style={getStatusStyle(detail.status)}>
              {detail.status}
            </span>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span style={{ 
                color: '#ffffff',
                fontSize: '14px',
                opacity: 0.7
              }}>
                Customs clearance NO:
              </span>
              <span style={{ 
                color: '#ffffff',
                fontSize: '14px'
              }}>
                {detail.clearanceNo}
              </span>
            </div>
          </div>
        </div>
        {canEdit && (
          <button
            onClick={() => setIsEditing(!isEditing)}
            style={{
              background: isEditing ? '#28c76f' : 'transparent',
              border: `1px solid ${isEditing ? '#28c76f' : '#7367f0'}`,
              color: isEditing ? '#ffffff' : '#7367f0',
              padding: '6px 16px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '13px'
            }}
          >
            {isEditing ? 'Submit' : 'Edit'}
          </button>
        )}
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
          <input 
            type="text"
            value={detail.project}
            readOnly={!isEditing}
            style={{
              ...inputStyle,
              pointerEvents: isEditing ? 'auto' : 'none',
              opacity: isEditing ? 1 : 0.7
            }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ color: '#ffffff', fontSize: '12px' }}>Shipment No</label>
          <input 
            type="text"
            value={detail.shipmentNo}
            readOnly
            style={inputStyle}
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
        {/* ��件人和收件人区域 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px'
        }}>
          {/* Shipper Info */}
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
                  value={detail.shipper.companyName}
                  readOnly
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Address</label>
                <input 
                  type="text"
                  value={detail.shipper.address}
                  readOnly
                  style={inputStyle}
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
                    value={detail.shipper.city}
                    readOnly
                    style={inputStyle}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Country</label>
                  <input 
                    type="text"
                    value={detail.shipper.country}
                    readOnly
                    style={inputStyle}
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
                    value={detail.shipper.stateProvince}
                    readOnly
                    style={inputStyle}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Zip Code</label>
                  <input 
                    type="text"
                    value={detail.shipper.zipCode}
                    readOnly
                    style={inputStyle}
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
                    value={detail.shipper.contactName}
                    readOnly
                    style={inputStyle}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact Phone</label>
                  <input 
                    type="text"
                    value={detail.shipper.contactPhone}
                    readOnly
                    style={inputStyle}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Consignee Info */}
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
                  value={detail.consignee.companyName}
                  readOnly
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Address</label>
                <input 
                  type="text"
                  value={detail.consignee.address}
                  readOnly
                  style={inputStyle}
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
                    value={detail.consignee.city}
                    readOnly
                    style={inputStyle}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Country</label>
                  <input 
                    type="text"
                    value={detail.consignee.country}
                    readOnly
                    style={inputStyle}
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
                    value={detail.consignee.stateProvince}
                    readOnly
                    style={inputStyle}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Zip Code</label>
                  <input 
                    type="text"
                    value={detail.consignee.zipCode}
                    readOnly
                    style={inputStyle}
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
                    value={detail.consignee.contactName}
                    readOnly
                    style={inputStyle}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact Phone</label>
                  <input 
                    type="text"
                    value={detail.consignee.contactPhone}
                    readOnly
                    style={inputStyle}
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
                  value={detail.importer.companyName}
                  readOnly={!isEditing}
                  style={{
                    ...inputStyle,
                    pointerEvents: isEditing ? 'auto' : 'none',
                    opacity: isEditing ? 1 : 0.7
                  }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Address</label>
                <input 
                  type="text"
                  value={detail.importer.address}
                  readOnly={!isEditing}
                  style={{
                    ...inputStyle,
                    pointerEvents: isEditing ? 'auto' : 'none',
                    opacity: isEditing ? 1 : 0.7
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
                    value={detail.importer.city}
                    readOnly={!isEditing}
                    style={{
                      ...inputStyle,
                      pointerEvents: isEditing ? 'auto' : 'none',
                      opacity: isEditing ? 1 : 0.7
                    }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Country</label>
                  <input 
                    type="text"
                    value={detail.importer.country}
                    readOnly={!isEditing}
                    style={{
                      ...inputStyle,
                      pointerEvents: isEditing ? 'auto' : 'none',
                      opacity: isEditing ? 1 : 0.7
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
                    value={detail.importer.stateProvince}
                    readOnly={!isEditing}
                    style={{
                      ...inputStyle,
                      pointerEvents: isEditing ? 'auto' : 'none',
                      opacity: isEditing ? 1 : 0.7
                    }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Zip Code</label>
                  <input 
                    type="text"
                    value={detail.importer.zipCode}
                    readOnly={!isEditing}
                    style={{
                      ...inputStyle,
                      pointerEvents: isEditing ? 'auto' : 'none',
                      opacity: isEditing ? 1 : 0.7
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
                    value={detail.importer.contactName}
                    readOnly={!isEditing}
                    style={{
                      ...inputStyle,
                      pointerEvents: isEditing ? 'auto' : 'none',
                      opacity: isEditing ? 1 : 0.7
                    }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: '#ffffff', fontSize: '12px' }}>Contact Phone</label>
                  <input 
                    type="text"
                    value={detail.importer.contactPhone}
                    readOnly={!isEditing}
                    style={{
                      ...inputStyle,
                      pointerEvents: isEditing ? 'auto' : 'none',
                      opacity: isEditing ? 1 : 0.7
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
            gridTemplateColumns: 'repeat(8, 1fr)',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Tracking No</label>
              <input 
                type="text"
                value={detail.transport.trackingNo}
                readOnly
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>BOL</label>
              <input 
                type="text"
                value={detail.transport.bol}
                readOnly
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Transport Mode</label>
              <input 
                type="text"
                value={detail.transport.transportMode}
                readOnly
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Carrier Code</label>
              <input 
                type="text"
                value={detail.transport.carrierCode}
                readOnly
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Vessel Name</label>
              <input 
                type="text"
                value={detail.transport.vesselName}
                readOnly
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Voyage Number</label>
              <input 
                type="text"
                value={detail.transport.voyageNumber}
                readOnly
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Port of Loading</label>
              <input 
                type="text"
                value={detail.transport.portOfLoading}
                readOnly
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Shipping Rate</label>
              <input 
                type="text"
                value={detail.transport.shippingRate}
                readOnly
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Broker Ref. No.</label>
              <input 
                type="text"
                value={detail.transport.brokerRefNo}
                readOnly={!isEditing}
                style={{
                  ...inputStyle,
                  pointerEvents: isEditing ? 'auto' : 'none',
                  opacity: isEditing ? 1 : 0.7
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Port of Discharge</label>
              <input 
                type="text"
                value={detail.transport.portOfDischarge}
                readOnly={!isEditing}
                style={{
                  ...inputStyle,
                  pointerEvents: isEditing ? 'auto' : 'none',
                  opacity: isEditing ? 1 : 0.7
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Export Date</label>
              <input 
                type="text"
                value={detail.transport.exportDate}
                placeholder="MM/DD/YYYY"
                onFocus={(e) => isEditing && (e.target.type = 'date')}
                onBlur={(e) => {
                  e.target.type = 'text';
                  if (!e.target.value) {
                    e.target.placeholder = 'MM/DD/YYYY';
                  }
                }}
                readOnly={!isEditing}
                style={{
                  ...inputStyle,
                  padding: '0 8px',
                  height: '35px',
                  lineHeight: '35px',
                  pointerEvents: isEditing ? 'auto' : 'none',
                  opacity: isEditing ? 1 : 0.7
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Arrival Date</label>
              <input 
                type="text"
                value={detail.transport.arrivalDate}
                placeholder="MM/DD/YYYY"
                onFocus={(e) => isEditing && (e.target.type = 'date')}
                onBlur={(e) => {
                  e.target.type = 'text';
                  if (!e.target.value) {
                    e.target.placeholder = 'MM/DD/YYYY';
                  }
                }}
                readOnly={!isEditing}
                style={{
                  ...inputStyle,
                  padding: '0 8px',
                  height: '35px',
                  lineHeight: '35px',
                  pointerEvents: isEditing ? 'auto' : 'none',
                  opacity: isEditing ? 1 : 0.7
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
          <h3 style={{ color: '#ffffff', fontSize: '14px', marginBottom: '16px' }}>Product Information</h3>
          {detail.products.map((product, index) => (
            <div key={index} style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(9, 1fr)',
              gap: '16px',
              marginBottom: index < detail.products.length - 1 ? '16px' : '0'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Product Name</label>
                <input 
                  type="text"
                  value={product.productName}
                  readOnly
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>HTS Code</label>
                <input 
                  type="text"
                  value={product.htsCode}
                  readOnly
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Description</label>
                <input 
                  type="text"
                  value={product.description}
                  readOnly
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Country of Origin</label>
                <input 
                  type="text"
                  value={product.countryOfOrigin}
                  readOnly
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Quantity</label>
                <input 
                  type="text"
                  value={product.quantity}
                  readOnly
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Unit Price</label>
                <input 
                  type="text"
                  value={product.unitPrice}
                  readOnly
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Total Price</label>
                <input 
                  type="text"
                  value={product.totalPrice}
                  readOnly
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ffffff', fontSize: '12px' }}>Retail Price</label>
                <input 
                  type="text"
                  value={product.retailPrice}
                  readOnly
                  style={inputStyle}
                />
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
          <h3 style={{ color: '#7367f0', fontSize: '14px', marginBottom: '16px' }}>Additional Information</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Invoice</label>
              <div style={{
                background: '#151521',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '4px',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}
              onClick={() => window.open(detail.documents.invoiceUrl, '_blank')}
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
                  style={{ color: '#7367f0' }}
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                <span style={{ 
                  color: '#7367f0',
                  flex: 1,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {detail.documents.invoice}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Authorization Letter</label>
              <div style={{
                background: '#151521',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '4px',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}
              onClick={() => window.open(detail.documents.authLetterUrl, '_blank')}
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
                  style={{ color: '#7367f0' }}
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                <span style={{ 
                  color: '#7367f0',
                  flex: 1,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {detail.documents.authLetter}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#ffffff', fontSize: '12px' }}>Other Documents</label>
              <div style={{
                background: '#151521',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '4px',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}
              onClick={() => window.open(detail.documents.otherDocsUrl, '_blank')}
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
                  style={{ color: '#7367f0' }}
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                <span style={{ 
                  color: '#7367f0',
                  flex: 1,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {detail.documents.otherDocs}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default T86Detail; 