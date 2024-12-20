import React, { useState } from 'react';
import CreateT86 from './CreateT86';
import T86Detail from './T86Detail';

const T86 = () => {
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [showImport, setShowImport] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);
  const [data, setData] = useState([
    {
      id: '123',
      trackingNo: 'TR123456789',
      projectNo: 'PR123456789',
      clearanceNo: 'CLR20240321001',
      status: 'Pending',
      consigneeName: 'John Doe',
      shippingRate: '$100.00',
      shipperName: 'ABC Company',
      consigneeZipcode: '12345',
      consigneeCountry: 'USA',
      createdTime: '2024-03-20',
      updatedTime: '2024-03-21'
    },
    {
      id: '124',
      trackingNo: 'TR987654321',
      projectNo: 'PR987654321',
      clearanceNo: 'CLR20240321002',
      status: 'Processing',
      consigneeName: 'Jane Smith',
      shippingRate: '$150.00',
      shipperName: 'XYZ Corp',
      consigneeZipcode: '67890',
      consigneeCountry: 'Canada',
      createdTime: '2024-03-19',
      updatedTime: '2024-03-20'
    },
    {
      id: '125',
      trackingNo: 'TR456789123',
      projectNo: 'PR456789123',
      clearanceNo: 'CLR20240321003',
      status: 'Completed',
      consigneeName: 'Robert Johnson',
      shippingRate: '$200.00',
      shipperName: 'DEF Industries',
      consigneeZipcode: '54321',
      consigneeCountry: 'UK',
      createdTime: '2024-03-18',
      updatedTime: '2024-03-19'
    },
    {
      id: '126',
      trackingNo: 'TR789123456',
      projectNo: 'PR789123456',
      clearanceNo: 'CLR20240321004',
      status: 'Failed',
      consigneeName: 'Alice Brown',
      shippingRate: '$120.00',
      shipperName: 'GHI Exports',
      consigneeZipcode: '98765',
      consigneeCountry: 'Australia',
      createdTime: '2024-03-17',
      updatedTime: '2024-03-18'
    },
    {
      id: '127',
      trackingNo: 'TR321654987',
      projectNo: 'PR321654987',
      clearanceNo: 'CLR20240321005',
      status: 'Cancelled',
      consigneeName: 'Michael Wilson',
      shippingRate: '$180.00',
      shipperName: 'JKL Trading',
      consigneeZipcode: '13579',
      consigneeCountry: 'Germany',
      createdTime: '2024-03-16',
      updatedTime: '2024-03-17'
    }
  ]);

  // 定义状态颜色映射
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

  const handleLinkClick = (id) => {
    setSelectedId(id);
    setShowDetail(true);
  };

  const handleSelectRow = (id) => {
    setSelectedRows(prev => {
      if (prev.includes(id)) {
        return prev.filter(rowId => rowId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(data.map(row => row.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleCancel = () => {
    if (selectedRows.length === 0) return;
    
    // 删除选中的行
    setData(prev => prev.filter(row => !selectedRows.includes(row.id)));
    // 清空选中状态
    setSelectedRows([]);
  };

  if (showDetail) {
    return <T86Detail id={selectedId} onBack={() => setShowDetail(false)} />;
  }

  if (showCreate) {
    return <CreateT86 onBack={() => setShowCreate(false)} />;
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
        <div style={{ color: '#ffffff' }}>T86</div>
        <div style={{
          display: 'flex',
          gap: '12px'
        }}>
          <button
            onClick={handleCancel}
            disabled={selectedRows.length === 0}
            style={{
              background: 'transparent',
              border: '1px solid #ea5455',
              color: selectedRows.length === 0 ? 'rgba(234,84,85,0.5)' : '#ea5455',
              padding: '6px 16px',
              borderRadius: '4px',
              cursor: selectedRows.length === 0 ? 'not-allowed' : 'pointer',
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <span>Cancel</span>
          </button>
          <button 
            onClick={() => setShowImport(true)}
            style={{
              background: 'transparent',
              border: '1px solid #7367f0',
              color: '#7367f0',
              padding: '6px 16px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <svg 
              width="14" 
              height="14" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            <span>Import</span>
          </button>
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
      </div>

      {/* 筛选区域 */}
      <div style={{ 
        background: '#1b1b29', 
        margin: '0 20px',
        padding: '20px',
        borderRadius: '8px'
      }}>
        <div style={{ color: '#ffffff', marginBottom: '15px' }}>SEARCH BY</div>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '30px',
          alignItems: 'start'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: '#ffffff', fontSize: '12px' }}>Project No</label>
            <input 
              type="text" 
              placeholder="Enter project number"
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
            <label style={{ color: '#ffffff', fontSize: '12px' }}>Status</label>
            <input 
              type="text" 
              placeholder="Select status"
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
            <label style={{ color: '#ffffff', fontSize: '12px' }}>Consignee Name</label>
            <input 
              type="text" 
              placeholder="Enter consignee name"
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
            <label style={{ color: '#ffffff', fontSize: '12px' }}>Consignee Country</label>
            <div>
              <input 
                type="text" 
                placeholder="Enter country"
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
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: '#ffffff', fontSize: '12px' }}>Customs clearance NO</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input 
                type="text" 
                placeholder="Enter clearance number"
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

      {/* 列表区域 */}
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
                  checked={selectedRows.length === data.length}
                  onChange={handleSelectAll}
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
              }}>Tracking NO</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Project No</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Customs clearance NO</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Status</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Consignee Name</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Shipping Rate</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Shipper Name</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Consignee Zipcode</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Consignee Country</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Created Time</th>
              <th style={{ 
                color: '#ffffff', 
                padding: '12px 16px', 
                textAlign: 'left',
                fontWeight: 'normal',
                fontSize: '13px'
              }}>Updated Time</th>
            </tr>
          </thead>
          <tbody style={{ background: '#151521' }}>
            {data.map(row => (
              <tr key={row.id}>
                <td style={{ 
                  padding: '12px 16px',
                  textAlign: 'center',
                  borderBottom: '1px solid rgba(255,255,255,0.05)'
                }}>
                  <input 
                    type="checkbox"
                    checked={selectedRows.includes(row.id)}
                    onChange={() => handleSelectRow(row.id)}
                    style={{
                      margin: 0,
                      cursor: 'pointer'
                    }}
                  />
                </td>
                <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <a
                    onClick={() => handleLinkClick(row.id)}
                    style={{
                      color: '#7367f0',
                      textDecoration: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    {row.trackingNo}
                  </a>
                </td>
                <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <a
                    onClick={() => handleLinkClick(row.id)}
                    style={{
                      color: '#7367f0',
                      textDecoration: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    {row.projectNo}
                  </a>
                </td>
                <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {row.clearanceNo}
                </td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={getStatusStyle(row.status)}>
                    {row.status}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {row.consigneeName}
                </td>
                <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {row.shippingRate}
                </td>
                <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {row.shipperName}
                </td>
                <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {row.consigneeZipcode}
                </td>
                <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {row.consigneeCountry}
                </td>
                <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {row.createdTime}
                </td>
                <td style={{ padding: '12px 16px', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {row.updatedTime}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 分页部分 */}
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          padding: '16px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          alignItems: 'center',
          gap: '16px'
        }}>
          <span style={{ color: '#ffffff', fontSize: '13px' }}>Total: 1</span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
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

      {/* Import Dialog */}
      {showImport && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: '#1b1b29',
            borderRadius: '8px',
            padding: '24px',
            width: '400px'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px'
            }}>
              <h3 style={{ 
                color: '#ffffff', 
                margin: 0,
                fontSize: '16px'
              }}>Import T86 Data</h3>
              <button
                onClick={() => setShowImport(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#ffffff',
                  cursor: 'pointer',
                  fontSize: '20px',
                  padding: '4px'
                }}
              >
                ×
              </button>
            </div>
            
            {/* Download Template */}
            <div style={{
              marginBottom: '20px'
            }}>
              <button
                onClick={() => window.open('/path/to/template.xlsx', '_blank')}
                style={{
                  background: 'transparent',
                  border: '1px solid #7367f0',
                  color: '#7367f0',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  justifyContent: 'center'
                }}
              >
                <svg 
                  width="14" 
                  height="14" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Download Template
              </button>
            </div>
            
            {/* File Upload */}
            <div style={{
              border: '1px dashed rgba(255,255,255,0.1)',
              borderRadius: '4px',
              padding: '20px',
              textAlign: 'center',
              marginBottom: '20px',
              cursor: 'pointer'
            }}
            onClick={() => document.getElementById('fileInput').click()}
            >
              <input
                id="fileInput"
                type="file"
                accept=".xlsx,.xls"
                style={{ display: 'none' }}
                onChange={(e) => setSelectedFile(e.target.files[0])}
              />
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="rgba(255,255,255,0.5)" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                style={{ marginBottom: '8px' }}
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>
                {selectedFile ? selectedFile.name : 'Click to upload or drag and drop'}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', marginTop: '4px' }}>
                Support: .xlsx, .xls
              </div>
            </div>
            
            {/* Submit Button */}
            <button
              onClick={() => {
                // Handle file upload
                if (selectedFile) {
                  // TODO: Implement file upload logic
                  console.log('Uploading file:', selectedFile);
                }
                setShowImport(false);
              }}
              disabled={!selectedFile}
              style={{
                background: selectedFile ? '#7367f0' : 'rgba(115,103,240,0.5)',
                border: 'none',
                color: '#ffffff',
                padding: '8px 24px',
                borderRadius: '4px',
                cursor: selectedFile ? 'pointer' : 'not-allowed',
                fontSize: '13px',
                width: '100%'
              }}
            >
              Submit
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default T86; 