import React from 'react';

const Merchant = () => {
  const merchants = [
    { id: 1, name: '1', status: 'Enabled' },
    { id: 2, name: 'Bruwi Coffee', status: 'Enabled' },
    { id: 3, name: 'BT Swan', status: 'Enabled' },
    { id: 4, name: 'CLEAN MAPLE', status: 'Enabled' },
    { id: 5, name: 'CMPG', status: 'Enabled' },
    { id: 6, name: 'COOLERSBYU', status: 'Enabled' },
    { id: 7, name: 'Elevate Brands - Encha', status: 'Enabled' },
    { id: 8, name: 'FOUNDING SALES LLC', status: 'Enabled' },
    { id: 9, name: 'Goodsport Nutrition', status: 'Enabled' },
    { id: 10, name: 'IBA PLANT-POWERED ENERGY DRINK', status: 'Enabled' }
  ];

  return (
    <div className="merchant-page">
      <div className="page-header">
        <h2>Merchants (26)</h2>
        <div className="header-actions">
          <div className="toggle-container">
            <span>Hide Disabled Merchant</span>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>
          <button className="sort-button">
            <span className="icon">⇅</span> Sort
          </button>
          <button className="new-merchant-button">
            + New Merchant
          </button>
        </div>
      </div>
      
      <div className="search-bar">
        <input type="text" placeholder="Search By merchant name" />
      </div>

      <div className="merchant-grid">
        {merchants.map(merchant => (
          <div key={merchant.id} className="merchant-card">
            <div className="store-icon">🏪</div>
            <div className="merchant-info">
              <h3>{merchant.name}</h3>
              <div className="status-badge enabled">{merchant.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Merchant; 