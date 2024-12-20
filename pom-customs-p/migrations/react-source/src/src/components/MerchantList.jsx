import React, { useState, useRef, useEffect } from 'react';
import '../styles/merchantList.css';

const MerchantList = () => {
  const [activeTab, setActiveTab] = useState('merchant');
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [hideDisabled, setHideDisabled] = useState(false);
  const [showNewMerchantModal, setShowNewMerchantModal] = useState(false);
  const [showNewSupplierModal, setShowNewSupplierModal] = useState(false);
  const [selectedSuppliers, setSelectedSuppliers] = useState([]);
  const [showSupplierDropdown, setShowSupplierDropdown] = useState(false);
  const [supplierSearchText, setSupplierSearchText] = useState('');
  const dropdownRef = useRef(null);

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

  const suppliers = [
    { id: 1, name: 'COOLERSBYU', status: 'Enabled' },
    { id: 2, name: 'Elevate Brands - Encha', status: 'Enabled' },
    { id: 3, name: 'FOUNDING SALES LLC', status: 'Enabled' },
    { id: 4, name: 'Goodsport Nutrition', status: 'Enabled' },
    { id: 5, name: 'IBA PLANT-POWERED ENERGY DRINK', status: 'Enabled' }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowSupplierDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSupplierSelect = (supplier) => {
    if (selectedSuppliers.find(s => s.id === supplier.id)) {
      setSelectedSuppliers(selectedSuppliers.filter(s => s.id !== supplier.id));
    } else {
      setSelectedSuppliers([...selectedSuppliers, supplier]);
    }
  };

  const removeSupplier = (supplierId) => {
    setSelectedSuppliers(selectedSuppliers.filter(s => s.id !== supplierId));
  };

  const handleNewMerchant = () => {
    setShowNewMerchantModal(true);
  };

  const handleNewSupplier = () => {
    setShowNewSupplierModal(true);
  };

  const handleCloseModal = () => {
    setShowNewMerchantModal(false);
    setShowNewSupplierModal(false);
  };

  const handleHideDisabledToggle = () => {
    setHideDisabled(!hideDisabled);
  };

  const filteredMerchants = merchants.filter(merchant => 
    !hideDisabled || merchant.status === 'Enabled'
  );

  const filteredSuppliers = suppliers.filter(supplier => 
    !hideDisabled || supplier.status === 'Enabled'
  );

  return (
    <div className="ocean-ams-container">
      <div className="header">
        <h2>Organization</h2>
        <div className="header-actions">
          <div className="toggle-container">
            <span>Hide Disabled Merchant</span>
            <label className="switch">
              <input 
                type="checkbox"
                checked={hideDisabled}
                onChange={handleHideDisabledToggle}
              />
              <span className="slider"></span>
            </label>
          </div>
          <div className="button-group">
            <button className="add-button" onClick={handleNewSupplier}>+ New Supplier</button>
            <button className="add-button" onClick={handleNewMerchant}>+ New Merchant</button>
          </div>
        </div>
      </div>

      <div className="search-section">
        <h3>SEARCH BY</h3>
        <div className="search-fields">
          <div className="field-group">
            <label>{activeTab === 'merchant' ? 'Merchant Name' : 'Supplier Name'}</label>
            <div className="search-input-container">
              <input 
                type="text" 
                placeholder="Enter name" 
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              {searchText && (
                <button 
                  className="clear-search"
                  onClick={() => setSearchText('')}
                >
                  ×
                </button>
              )}
            </div>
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

      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'merchant' ? 'active' : ''}`}
          onClick={() => setActiveTab('merchant')}
        >
          Merchant
        </button>
        <button 
          className={`tab-button ${activeTab === 'supplier' ? 'active' : ''}`}
          onClick={() => setActiveTab('supplier')}
        >
          Supplier
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'merchant' && (
          <div className="merchant-grid">
            {filteredMerchants.map(merchant => (
              <div key={merchant.id} className="merchant-card">
                <div className="card-header">
                  <div className="store-icon">🏪</div>
                  <div className="dropdown-container">
                    <button 
                      className="more-options"
                      onClick={() => setActiveDropdown(activeDropdown === merchant.id ? null : merchant.id)}
                    >
                      ⋮
                    </button>
                    {activeDropdown === merchant.id && (
                      <div className="dropdown-menu">
                        <button className="dropdown-item">Edit</button>
                        <button className="dropdown-item">
                          {merchant.status === 'Enabled' ? 'Disable' : 'Enable'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <div className="merchant-info">
                  <h3>{merchant.name}</h3>
                  <div className={`status-badge ${merchant.status.toLowerCase()}`}>
                    {merchant.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'supplier' && (
          <div className="merchant-grid">
            {filteredSuppliers.map(supplier => (
              <div key={supplier.id} className="merchant-card">
                <div className="card-header">
                  <div className="store-icon">🏭</div>
                  <div className="dropdown-container">
                    <button 
                      className="more-options"
                      onClick={() => setActiveDropdown(activeDropdown === supplier.id ? null : supplier.id)}
                    >
                      ⋮
                    </button>
                    {activeDropdown === supplier.id && (
                      <div className="dropdown-menu">
                        <button className="dropdown-item">Edit</button>
                        <button className="dropdown-item">
                          {supplier.status === 'Enabled' ? 'Disable' : 'Enable'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <div className="merchant-info">
                  <h3>{supplier.name}</h3>
                  <div className={`status-badge ${supplier.status.toLowerCase()}`}>
                    {supplier.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showNewMerchantModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Create Merchant</h3>
              <button className="close-button" onClick={handleCloseModal}>×</button>
            </div>
            <div className="modal-content">
              <div className="form-group">
                <div className="form-item">
                  <label className="required">Merchant Name</label>
                  <input type="text" placeholder="Enter merchant name" />
                </div>
                <div className="form-item">
                  <label className="required">Status</label>
                  <select defaultValue="Enabled">
                    <option value="Enabled">Enabled</option>
                    <option value="Disabled">Disabled</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <div className="form-item">
                  <label className="required">Country/Region</label>
                  <select defaultValue="United States">
                    <option value="United States">United States</option>
                  </select>
                </div>
                <div className="form-item">
                  <label className="required">Currency</label>
                  <select defaultValue="USD">
                    <option value="USD">USD - US Dollar ($)</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <div className="form-item">
                  <label>Email</label>
                  <input type="email" placeholder="Enter email" />
                </div>
                <div className="form-item">
                  <label>Phone</label>
                  <input type="tel" placeholder="Enter phone number" />
                </div>
              </div>
              <div className="form-item full-width">
                <label>Address</label>
                <input type="text" placeholder="Enter address" />
              </div>
              <div className="form-item full-width">
                <label>Related Supplier</label>
                <div className="multi-select-container" ref={dropdownRef}>
                  <div className="multi-select-input-container">
                    {selectedSuppliers.length > 0 && (
                      <div className="selected-tags">
                        {selectedSuppliers.map(supplier => (
                          <span key={supplier.id} className="selected-tag">
                            {supplier.name}
                            <button 
                              className="remove-tag"
                              onClick={() => removeSupplier(supplier.id)}
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                    <input 
                      type="text" 
                      placeholder={selectedSuppliers.length ? '' : 'Enter supplier name'}
                      className="multi-select-input"
                      value={supplierSearchText}
                      onChange={(e) => setSupplierSearchText(e.target.value)}
                      onClick={() => setShowSupplierDropdown(true)}
                    />
                  </div>
                  {showSupplierDropdown && (
                    <div className="selected-items">
                      {suppliers
                        .filter(supplier => 
                          supplier.name.toLowerCase().includes(supplierSearchText.toLowerCase())
                        )
                        .map(supplier => (
                          <div key={supplier.id} className="checkbox-item">
                            <label>
                              <input 
                                type="checkbox"
                                checked={selectedSuppliers.some(s => s.id === supplier.id)}
                                onChange={() => handleSupplierSelect(supplier)}
                              />
                              <span>{supplier.name}</span>
                            </label>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="form-item full-width">
                <label>Upload Logo</label>
                <div className="upload-area">
                  Drag and drop or click to browse (2MB max)
                </div>
              </div>
              <div className="form-item full-width">
                <label>Note</label>
                <textarea placeholder="Enter note"></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-button" onClick={handleCloseModal}>Cancel</button>
              <button className="save-button">Save</button>
            </div>
          </div>
        </div>
      )}

      {showNewSupplierModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Create Supplier</h3>
              <button className="close-button" onClick={handleCloseModal}>×</button>
            </div>
            <div className="modal-content">
              <div className="form-group">
                <div className="form-item">
                  <label className="required">Supplier Name</label>
                  <input type="text" placeholder="Enter supplier name" />
                </div>
                <div className="form-item">
                  <label className="required">Status</label>
                  <select defaultValue="Enabled">
                    <option value="Enabled">Enabled</option>
                    <option value="Disabled">Disabled</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <div className="form-item">
                  <label>Related Merchant</label>
                  <select>
                    <option value="">Select merchant</option>
                    {merchants.map(merchant => (
                      <option key={merchant.id} value={merchant.id}>
                        {merchant.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-item">
                  <label>Email</label>
                  <input type="email" placeholder="Enter email" />
                </div>
              </div>
              <div className="form-group">
                <div className="form-item">
                  <label>Phone</label>
                  <input type="tel" placeholder="Enter phone number" />
                </div>
                <div className="form-item">
                  <label>Address</label>
                  <input type="text" placeholder="Enter address" />
                </div>
              </div>
              <div className="form-group">
                <div className="form-item">
                  <label>Receiving file path</label>
                  <input type="text" placeholder="Enter receiving file path" />
                </div>
                <div className="form-item">
                  <label>Processed file path</label>
                  <input type="text" placeholder="Enter processed file path" />
                </div>
              </div>
              <div className="form-group">
                <div className="form-item">
                  <label>Error file path</label>
                  <input type="text" placeholder="Enter error file path" />
                </div>
                <div className="form-item">
                  <label>Success file path</label>
                  <input type="text" placeholder="Enter success file path" />
                </div>
              </div>
              <div className="form-item full-width">
                <label>Upload Logo</label>
                <div className="upload-area">
                  Drag and drop or click to browse (2MB max)
                </div>
              </div>
              <div className="form-item full-width">
                <label>Note</label>
                <textarea placeholder="Enter note"></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-button" onClick={handleCloseModal}>Cancel</button>
              <button className="save-button">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MerchantList; 