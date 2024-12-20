import React from 'react';

const SingleProduct = () => {
  const tableData = [
    {
      itemCode: 'ITEM001',
      itemName: 'Coffee Beans - Arabica',
      category: 'Beverages',
      status: 'Enabled',
      description: 'Premium Arabica coffee beans from Brazil',
      createdTime: '2024-03-20 10:30:00',
      updatedTime: '2024-03-20 15:45:00'
    },
    {
      itemCode: 'ITEM002',
      itemName: 'Green Tea - Premium',
      category: 'Beverages',
      status: 'Enabled',
      description: 'High quality Japanese green tea',
      createdTime: '2024-03-21 09:15:00',
      updatedTime: '2024-03-21 14:20:00'
    },
    {
      itemCode: 'ITEM003',
      itemName: 'Organic Honey',
      category: 'Condiments',
      status: 'Enabled',
      description: 'Pure organic honey from local farms',
      createdTime: '2024-03-22 11:00:00',
      updatedTime: '2024-03-22 16:30:00'
    },
    {
      itemCode: 'ITEM004',
      itemName: 'Dark Chocolate Bar',
      category: 'Confectionery',
      status: 'Disabled',
      description: '70% cocoa dark chocolate',
      createdTime: '2024-03-23 08:45:00',
      updatedTime: '2024-03-23 13:15:00'
    },
    {
      itemCode: 'ITEM005',
      itemName: 'Vanilla Extract',
      category: 'Baking',
      status: 'Enabled',
      description: 'Pure Madagascar vanilla extract',
      createdTime: '2024-03-24 10:00:00',
      updatedTime: '2024-03-24 15:30:00'
    }
  ];

  return (
    <div className="ocean-ams-container">
      <div className="header">
        <h2>Single Product</h2>
      </div>

      <div className="search-section">
        <h3>SEARCH BY</h3>
        <div className="search-fields" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr) auto', 
          gap: '16px',
          alignItems: 'end' 
        }}>
          <div className="field-group">
            <label>Item Code</label>
            <input type="text" placeholder="Enter item code" />
          </div>
          <div className="field-group">
            <label>Item Name</label>
            <input type="text" placeholder="Enter item name" />
          </div>
          <div className="field-group">
            <label>Category</label>
            <select>
              <option value="">All</option>
              <option value="category1">Category 1</option>
              <option value="category2">Category 2</option>
              <option value="category3">Category 3</option>
            </select>
          </div>
          <div className="field-group">
            <label>Status</label>
            <select>
              <option value="">All</option>
              <option value="enabled">Enabled</option>
              <option value="disabled">Disabled</option>
            </select>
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
          <div style={{ flex: 1 }}>Item Code</div>
          <div style={{ flex: 1 }}>Item Name</div>
          <div style={{ flex: 1 }}>Category</div>
          <div style={{ flex: 1 }}>Status</div>
          <div style={{ flex: 1 }}>Description</div>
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
            <div style={{ flex: 1 }}>{row.itemCode}</div>
            <div style={{ flex: 1 }}>{row.itemName}</div>
            <div style={{ flex: 1 }}>{row.category}</div>
            <div style={{ flex: 1 }}>{row.status}</div>
            <div style={{ flex: 1 }}>{row.description}</div>
            <div style={{ flex: 1 }}>{row.createdTime}</div>
            <div style={{ flex: 1 }}>{row.updatedTime}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SingleProduct; 