import React from 'react';

const OrganizationRelationship = () => {
  const tableData = [
    {
      merchant: 'Bruwi Coffee',
      supplier: 'COOLERSBYU',
      supplierCode: 'SUP001',
      createdTime: '2024-03-20 10:30:00',
      updatedTime: '2024-03-20 15:45:00'
    },
    {
      merchant: 'BT Swan',
      supplier: 'Elevate Brands',
      supplierCode: 'SUP002',
      createdTime: '2024-03-21 09:15:00',
      updatedTime: '2024-03-21 14:20:00'
    },
    {
      merchant: 'CLEAN MAPLE',
      supplier: 'FOUNDING SALES LLC',
      supplierCode: 'SUP003',
      createdTime: '2024-03-22 11:00:00',
      updatedTime: '2024-03-22 16:30:00'
    },
    {
      merchant: 'CMPG',
      supplier: 'Goodsport Nutrition',
      supplierCode: 'SUP004',
      createdTime: '2024-03-23 08:45:00',
      updatedTime: '2024-03-23 13:15:00'
    },
    {
      merchant: 'IBA PLANT',
      supplier: 'ENERGY DRINK',
      supplierCode: 'SUP005',
      createdTime: '2024-03-24 10:00:00',
      updatedTime: '2024-03-24 15:30:00'
    }
  ];

  return (
    <div className="ocean-ams-container">
      <div className="header">
        <h2>Organization Relationship</h2>
      </div>

      <div className="search-section">
        <h3>SEARCH BY</h3>
        <div className="search-fields">
          <div className="field-group">
            <label>Merchant Name</label>
            <input type="text" placeholder="Enter merchant name" />
          </div>
          <div className="field-group">
            <label>Supplier Name</label>
            <input type="text" placeholder="Enter supplier name" />
          </div>
          <div className="action-buttons">
            <button className="search-button">🔍</button>
          </div>
        </div>
      </div>

      <div className="list-container" style={{
        background: '#1b1b29',
        borderRadius: '8px',
        marginTop: '10px',
        padding: '0',
        overflow: 'hidden'
      }}>
        <div className="table-header" style={{
          background: '#1b1b29',
          borderBottom: '1px solid #2f2f3f',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          color: '#6e6b7b'
        }}>
          <div style={{ width: '40px' }}><input type="checkbox" /></div>
          <div style={{ flex: 1 }}>Merchant Name</div>
          <div style={{ flex: 1 }}>Supplier Name</div>
          <div style={{ flex: 1 }}>Supplier Code</div>
          <div style={{ flex: 1 }}>Created Time</div>
          <div style={{ flex: 1 }}>Updated Time</div>
        </div>
        {tableData.map((row, index) => (
          <div key={index} style={{
            display: 'flex',
            alignItems: 'center',
            padding: '12px 16px',
            borderBottom: '1px solid #2f2f3f',
            background: '#151521',
            color: '#fff'
          }}>
            <div style={{ width: '40px' }}><input type="checkbox" /></div>
            <div style={{ flex: 1 }}>{row.merchant}</div>
            <div style={{ flex: 1 }}>{row.supplier}</div>
            <div style={{ flex: 1 }}>{row.supplierCode}</div>
            <div style={{ flex: 1 }}>{row.createdTime}</div>
            <div style={{ flex: 1 }}>{row.updatedTime}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrganizationRelationship; 