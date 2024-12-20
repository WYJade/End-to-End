import React, { useState } from 'react';

const ProductList = () => {
  const [activeTab, setActiveTab] = useState('single');
  const [showCreatePage, setShowCreatePage] = useState(false);
  const [createActiveTab, setCreateActiveTab] = useState('basic');
  const [showProductDetail, setShowProductDetail] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailActiveTab, setDetailActiveTab] = useState('basic');
  const [isEditing, setIsEditing] = useState(false);

  const tableData = [
    {
      itemCode: 'ITEM001',
      itemName: 'Coffee Beans - Arabica',
      category: 'Beverages',
      supplier: 'COOLERSBYU',
      status: 'Active',
      description: 'Premium Arabica coffee beans from Brazil',
      createdTime: '2024-03-20 10:30:00',
      updatedTime: '2024-03-20 15:45:00'
    },
    {
      itemCode: 'ITEM002',
      itemName: 'Green Tea - Premium',
      category: 'Beverages',
      supplier: 'Elevate Brands',
      status: 'Inactive',
      description: 'High quality Japanese green tea',
      createdTime: '2024-03-21 09:15:00',
      updatedTime: '2024-03-21 14:20:00'
    },
    {
      itemCode: 'ITEM003',
      itemName: 'Organic Honey',
      category: 'Condiments',
      supplier: 'FOUNDING SALES LLC',
      status: 'Discontinue',
      description: 'Pure organic honey from local farms',
      createdTime: '2024-03-22 11:00:00',
      updatedTime: '2024-03-22 16:30:00'
    },
    {
      itemCode: 'ITEM004',
      itemName: 'Dark Chocolate Bar',
      category: 'Confectionery',
      supplier: 'Goodsport Nutrition',
      status: 'Active',
      description: '70% cocoa dark chocolate',
      createdTime: '2024-03-23 08:45:00',
      updatedTime: '2024-03-23 13:15:00'
    },
    {
      itemCode: 'ITEM005',
      itemName: 'Vanilla Extract',
      category: 'Baking',
      supplier: 'ENERGY DRINK',
      status: 'Inactive',
      description: 'Pure Madagascar vanilla extract',
      createdTime: '2024-03-24 10:00:00',
      updatedTime: '2024-03-24 15:30:00'
    }
  ];

  const handleAddNew = () => {
    setShowCreatePage(true);
  };

  const handleProductClick = (field, product) => {
    if (field === 'itemCode' || field === 'itemName') {
      setSelectedProduct(product);
      setShowProductDetail(true);
      setDetailActiveTab('basic');
    }
  };

  if (showCreatePage) {
    return (
      <div className="ocean-ams-container">
        <div className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Create Single Product</h2>
        </div>

        <div className="tabs" style={{ marginBottom: '20px', borderBottom: '1px solid #2f2f3f' }}>
          <button 
            className={`tab-button ${createActiveTab === 'basic' ? 'active' : ''}`}
            onClick={() => setCreateActiveTab('basic')}
            style={{ minWidth: '120px' }}
          >
            Basic Info
          </button>
          <button 
            className={`tab-button ${createActiveTab === 'spec' ? 'active' : ''}`}
            onClick={() => setCreateActiveTab('spec')}
            style={{ minWidth: '120px' }}
          >
            Spec Info
          </button>
          <button 
            className={`tab-button ${createActiveTab === 'custom' ? 'active' : ''}`}
            onClick={() => setCreateActiveTab('custom')}
            style={{ minWidth: '120px' }}
          >
            Custom Info
          </button>
        </div>

        <div className="form-container" style={{ 
          background: '#1b1b29',
          borderRadius: '8px',
          padding: '20px',
          marginTop: '20px'
        }}>
          {createActiveTab === 'basic' && (
            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ flex: '0 0 300px' }}>  {/* 左侧图片上传区域 */}
                <div className="form-item">
                  <label>Upload Image</label>
                  <div className="upload-area" style={{ 
                    height: '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    <div style={{ fontSize: '40px', marginBottom: '10px' }}>⬆️</div>
                    Drag and drop or click to browse (2MB max)
                  </div>
                </div>
              </div>

              <div style={{ flex: 1 }}>  {/* 右侧表单区域 */}
                <div className="form-group">
                  <div className="form-item">
                    <label className="required">Item Code</label>
                    <input type="text" placeholder="Enter item code" />
                  </div>
                  <div className="form-item">
                    <label className="required">Item Name</label>
                    <input type="text" placeholder="Enter item name" />
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label className="required">Category</label>
                    <select>
                      <option value="">Select category</option>
                      <option value="category1">Category 1</option>
                      <option value="category2">Category 2</option>
                    </select>
                  </div>
                  <div className="form-item">
                    <label className="required">Status</label>
                    <select>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="discontinue">Discontinue</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>Carrier</label>
                    <select>
                      <option value="">Select carrier</option>
                      <option value="ups">UPS</option>
                      <option value="fedex">FedEx</option>
                      <option value="usps">USPS</option>
                      <option value="dhl">DHL</option>
                    </select>
                  </div>
                  <div className="form-item">
                    <label>Delivery Service</label>
                    <select>
                      <option value="">Select delivery service</option>
                      <option value="ground">Ground</option>
                      <option value="2day">2-Day</option>
                      <option value="overnight">Overnight</option>
                      <option value="express">Express</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>Price</label>
                    <input type="number" placeholder="Enter price" step="0.01" />
                  </div>
                  <div className="form-item">
                    <label>Barcode</label>
                    <input type="text" placeholder="Enter barcode" />
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>UPC</label>
                    <input type="text" placeholder="Enter UPC" />
                  </div>
                  <div className="form-item">
                    <div className="toggle-container" style={{ marginTop: '24px' }}>
                      <label>Has Serial Number</label>
                      <label className="switch">
                        <input type="checkbox" />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <div className="toggle-container" style={{ marginTop: '24px' }}>
                      <label>Has Lot No</label>
                      <label className="switch">
                        <input type="checkbox" />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="form-item full-width">
                  <label>Description</label>
                  <textarea placeholder="Enter description"></textarea>
                </div>
              </div>
            </div>
          )}

          {createActiveTab === 'spec' && (
            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ flex: '0 0 300px' }}>  {/* 左侧图片上传区域 */}
                <div className="form-item">
                  <label>Upload Image</label>
                  <div className="upload-area" style={{ 
                    height: '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    <div style={{ fontSize: '40px', marginBottom: '10px' }}>⬆️</div>
                    Drag and drop or click to browse (2MB max)
                  </div>
                </div>
              </div>

              <div style={{ flex: 1 }}>  {/* 右侧表单区域 */}
                <div className="form-group">
                  <div className="form-item">
                    <label>UOM</label>
                    <input type="text" placeholder="Enter UOM" />
                  </div>
                  <div className="form-item">
                    <label>Individual Weight (lbs)</label>
                    <input type="number" step="0.01" placeholder="Enter weight" />
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>Case Weight</label>
                    <input type="number" step="0.1" placeholder="Enter case weight" />
                  </div>
                  <div className="form-item">
                    <label>Cartons Per Tier</label>
                    <input type="number" placeholder="Enter cartons per tier" />
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>Case Dims</label>
                    <input type="text" placeholder="Enter case dimensions" />
                  </div>
                  <div className="form-item">
                    <label>Tiers Per Pallet</label>
                    <input type="number" placeholder="Enter tiers per pallet" />
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>Volume (Cubic Inches)</label>
                    <input type="number" placeholder="Enter volume" />
                  </div>
                  <div className="form-item">
                    <label>Carton Volume (Cubic Inches)</label>
                    <input type="number" placeholder="Enter carton volume" />
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>Volume (Cubic Meters)</label>
                    <input type="number" step="0.00000001" placeholder="Enter volume in m³" />
                  </div>
                  <div className="form-item">
                    <label>Carton Volume (Cubic Meters)</label>
                    <input type="number" step="0.00000001" placeholder="Enter carton volume in m³" />
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>Volume (Cubic Feet)</label>
                    <input type="number" step="0.00000001" placeholder="Enter volume in ft³" />
                  </div>
                  <div className="form-item">
                    <label>Carton Volume (Cubic Feet)</label>
                    <input type="number" step="0.00000001" placeholder="Enter carton volume in ft³" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {createActiveTab === 'custom' && (
            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ flex: '0 0 300px' }}>  {/* 左侧图片上传区域 */}
                <div className="form-item">
                  <label>Upload Image</label>
                  <div className="upload-area" style={{ 
                    height: '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    <div style={{ fontSize: '40px', marginBottom: '10px' }}>⬆️</div>
                    Drag and drop or click to browse (2MB max)
                  </div>
                </div>
              </div>

              <div style={{ flex: 1 }}>  {/* 右侧表单区域 */}
                <div className="form-group">
                  <div className="form-item">
                    <label>Item Code</label>
                    <input type="text" value="1234" disabled />
                  </div>
                  <div className="form-item">
                    <label>Item Name</label>
                    <input type="text" value="cod" disabled />
                  </div>
                </div>
                <div className="form-group" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                  <div className="toggle-container" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <label>Inactive</label>
                      <label className="switch">
                        <input type="checkbox" />
                        <span className="slider"></span>
                      </label>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <label>Nafta Net Cost</label>
                      <label className="switch">
                        <input type="checkbox" />
                        <span className="slider"></span>
                      </label>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <label>Nafta Reconiliation</label>
                      <label className="switch">
                        <input type="checkbox" />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="form-item full-width">
                  <label>Custom Description</label>
                  <textarea placeholder="Enter custom description"></textarea>
                </div>
                <div className="form-item full-width">
                  <label>Classification Status</label>
                  <textarea placeholder="Enter classification status"></textarea>
                </div>
                <div className="form-item full-width">
                  <label>Trade Compliance</label>
                  <div style={{ 
                    background: '#151521', 
                    padding: '20px', 
                    borderRadius: '8px',
                    marginTop: '10px'
                  }}>
                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(8, 1fr)', 
                      gap: '10px',
                      color: '#6e6b7b',
                      marginBottom: '10px',
                      fontSize: '12px'
                    }}>
                      <div>HTS No</div>
                      <div>HTS No.2</div>
                      <div>HTS No.3</div>
                      <div>HTS No.4</div>
                      <div>HTS No.5</div>
                      <div>HTS No.6 (Commercial Factor)</div>
                      <div>HTS No.7 (Commercial Factor)</div>
                      <div>Country Code</div>
                    </div>
                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(8, 1fr)', 
                      gap: '10px' 
                    }}>
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="form-actions" style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '12px',
            marginTop: '20px'
          }}>
            <button className="cancel-button" onClick={() => setShowCreatePage(false)}>Cancel</button>
            <button className="save-button">Save</button>
          </div>
        </div>
      </div>
    );
  }

  if (showProductDetail && selectedProduct) {
    return (
      <div className="ocean-ams-container">
        <div className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Product Detail</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            {!isEditing ? (
              <button 
                className="add-button" 
                onClick={() => setIsEditing(true)}
              >
                Edit
              </button>
            ) : (
              <>
                <button 
                  className="cancel-button" 
                  onClick={() => {
                    setIsEditing(false);
                    // 重置修改的内容
                  }}
                >
                  Cancel
                </button>
                <button 
                  className="save-button"
                  onClick={() => {
                    setIsEditing(false);
                    // 保存修改的内容
                  }}
                >
                  Save
                </button>
              </>
            )}
          </div>
        </div>

        <div className="tabs" style={{ marginBottom: '20px', borderBottom: '1px solid #2f2f3f' }}>
          <button 
            className={`tab-button ${detailActiveTab === 'basic' ? 'active' : ''}`}
            onClick={() => setDetailActiveTab('basic')}
            style={{ minWidth: '120px' }}
          >
            Basic Info
          </button>
          <button 
            className={`tab-button ${detailActiveTab === 'spec' ? 'active' : ''}`}
            onClick={() => setDetailActiveTab('spec')}
            style={{ minWidth: '120px' }}
          >
            Spec Info
          </button>
          <button 
            className={`tab-button ${detailActiveTab === 'custom' ? 'active' : ''}`}
            onClick={() => setDetailActiveTab('custom')}
            style={{ minWidth: '120px' }}
          >
            Custom Info
          </button>
        </div>

        <div className="form-container" style={{ 
          background: '#1b1b29',
          borderRadius: '8px',
          padding: '20px',
          marginTop: '20px'
        }}>
          {detailActiveTab === 'basic' && (
            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ flex: '0 0 300px' }}>
                <div className="form-item">
                  <label>Upload Image</label>
                  <div className="upload-area" style={{ 
                    height: '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    pointerEvents: isEditing ? 'auto' : 'none',  // 根据编辑状态控制是否可点击
                    opacity: isEditing ? 1 : 0.7  // 根据编辑状态调整透明度
                  }}>
                    <div style={{ fontSize: '40px', marginBottom: '10px' }}>⬆️</div>
                  </div>
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <div className="form-group">
                  <div className="form-item">
                    <label>Item Code</label>
                    <input 
                      type="text" 
                      value={selectedProduct.itemCode} 
                      disabled  // Item Code 始终禁用
                    />
                  </div>
                  <div className="form-item">
                    <label>Item Name</label>
                    <input 
                      type="text" 
                      value={selectedProduct.itemName} 
                      disabled={!isEditing}  // 根据编辑状态控制是否可编辑
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {detailActiveTab === 'spec' && (
            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ flex: '0 0 300px' }}>
                <div className="form-item">
                  <label>Upload Image</label>
                  <div className="upload-area" style={{ 
                    height: '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    <div style={{ fontSize: '40px', marginBottom: '10px' }}>⬆️</div>
                  </div>
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <div className="form-group">
                  <div className="form-item">
                    <label>UOM</label>
                    <input type="text" value={selectedProduct.UOM} disabled />
                  </div>
                  <div className="form-item">
                    <label>Individual Weight (lbs)</label>
                    <input type="number" step="0.01" value={selectedProduct.IndividualWeight} disabled />
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>Case Weight</label>
                    <input type="number" step="0.1" value={selectedProduct.CaseWeight} disabled />
                  </div>
                  <div className="form-item">
                    <label>Cartons Per Tier</label>
                    <input type="number" value={selectedProduct.CartonsPerTier} disabled />
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>Case Dims</label>
                    <input type="text" value={selectedProduct.CaseDims} disabled />
                  </div>
                  <div className="form-item">
                    <label>Tiers Per Pallet</label>
                    <input type="number" value={selectedProduct.TiersPerPallet} disabled />
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>Volume (Cubic Inches)</label>
                    <input type="number" value={selectedProduct.VolumeCubicInches} disabled />
                  </div>
                  <div className="form-item">
                    <label>Carton Volume (Cubic Inches)</label>
                    <input type="number" value={selectedProduct.CartonVolumeCubicInches} disabled />
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>Volume (Cubic Meters)</label>
                    <input type="number" step="0.00000001" value={selectedProduct.VolumeCubicMeters} disabled />
                  </div>
                  <div className="form-item">
                    <label>Carton Volume (Cubic Meters)</label>
                    <input type="number" step="0.00000001" value={selectedProduct.CartonVolumeCubicMeters} disabled />
                  </div>
                </div>
                <div className="form-group">
                  <div className="form-item">
                    <label>Volume (Cubic Feet)</label>
                    <input type="number" step="0.00000001" value={selectedProduct.VolumeCubicFeet} disabled />
                  </div>
                  <div className="form-item">
                    <label>Carton Volume (Cubic Feet)</label>
                    <input type="number" step="0.00000001" value={selectedProduct.CartonVolumeCubicFeet} disabled />
                  </div>
                </div>
              </div>
            </div>
          )}

          {detailActiveTab === 'custom' && (
            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ flex: '0 0 300px' }}>
                <div className="form-item">
                  <label>Upload Image</label>
                  <div className="upload-area" style={{ 
                    height: '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    <div style={{ fontSize: '40px', marginBottom: '10px' }}>⬆️</div>
                  </div>
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <div className="form-group">
                  <div className="form-item">
                    <label>Item Code</label>
                    <input type="text" value={selectedProduct.itemCode} disabled />
                  </div>
                  <div className="form-item">
                    <label>Item Name</label>
                    <input type="text" value={selectedProduct.itemName} disabled />
                  </div>
                </div>
                <div className="form-group" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                  <div className="toggle-container" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <label>Inactive</label>
                      <label className="switch">
                        <input type="checkbox" checked={selectedProduct.Inactive} disabled />
                        <span className="slider"></span>
                      </label>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <label>Nafta Net Cost</label>
                      <label className="switch">
                        <input type="checkbox" checked={selectedProduct.NaftaNetCost} disabled />
                        <span className="slider"></span>
                      </label>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <label>Nafta Reconiliation</label>
                      <label className="switch">
                        <input type="checkbox" checked={selectedProduct.NaftaReconiliation} disabled />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="form-item full-width">
                  <label>Custom Description</label>
                  <textarea value={selectedProduct.CustomDescription} disabled></textarea>
                </div>
                <div className="form-item full-width">
                  <label>Classification Status</label>
                  <textarea value={selectedProduct.ClassificationStatus} disabled></textarea>
                </div>
                <div className="form-item full-width">
                  <label>Trade Compliance</label>
                  <div style={{ 
                    background: '#151521', 
                    padding: '20px', 
                    borderRadius: '8px',
                    marginTop: '10px'
                  }}>
                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(8, 1fr)', 
                      gap: '10px',
                      color: '#6e6b7b',
                      marginBottom: '10px',
                      fontSize: '12px'
                    }}>
                      <div>HTS No</div>
                      <div>HTS No.2</div>
                      <div>HTS No.3</div>
                      <div>HTS No.4</div>
                      <div>HTS No.5</div>
                      <div>HTS No.6 (Commercial Factor)</div>
                      <div>HTS No.7 (Commercial Factor)</div>
                      <div>Country Code</div>
                    </div>
                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(8, 1fr)', 
                      gap: '10px' 
                    }}>
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} value={selectedProduct.HTSNo} disabled />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} value={selectedProduct.HTSNo2} disabled />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} value={selectedProduct.HTSNo3} disabled />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} value={selectedProduct.HTSNo4} disabled />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} value={selectedProduct.HTSNo5} disabled />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} value={selectedProduct.HTSNo6} disabled />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} value={selectedProduct.HTSNo7} disabled />
                      <input type="text" style={{ width: '100%', padding: '4px 8px' }} value={selectedProduct.CountryCode} disabled />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="form-actions" style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '12px',
            marginTop: '20px'
          }}>
            <button 
              className="cancel-button" 
              onClick={() => setShowProductDetail(false)}
            >
              Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ocean-ams-container">
      <div className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Product List</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="add-button" onClick={handleAddNew}>+ Add New</button>
          <button className="add-button">Import</button>
        </div>
      </div>

      <div className="search-section">
        <h3>SEARCH BY</h3>
        <div className="search-fields" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(5, 1fr) auto', 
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
            <label>Supplier</label>
            <select>
              <option value="">All</option>
              <option value="supplier1">COOLERSBYU</option>
              <option value="supplier2">Elevate Brands</option>
              <option value="supplier3">FOUNDING SALES LLC</option>
            </select>
          </div>
          <div className="field-group">
            <label>Status</label>
            <select>
              <option value="">All</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="discontinue">Discontinue</option>
            </select>
          </div>
          <div className="action-buttons">
            <button className="search-button">🔍</button>
          </div>
        </div>
      </div>

      <div className="tabs" style={{ marginBottom: '20px' }}>
        <button 
          className={`tab-button ${activeTab === 'single' ? 'active' : ''}`}
          onClick={() => setActiveTab('single')}
        >
          Single
        </button>
        <button 
          className={`tab-button ${activeTab === 'combo' ? 'active' : ''}`}
          onClick={() => setActiveTab('combo')}
        >
          Combo
        </button>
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
          <div style={{ flex: 1 }}>Supplier</div>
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
            <div 
              style={{ 
                flex: 1, 
                cursor: 'pointer',
                color: '#7367f0'  // 添加链接颜色
              }}
              onClick={() => handleProductClick('itemCode', row)}
            >
              {row.itemCode}
            </div>
            <div 
              style={{ 
                flex: 1,
                cursor: 'pointer',
                color: '#7367f0'  // 添加链接颜色
              }}
              onClick={() => handleProductClick('itemName', row)}
            >
              {row.itemName}
            </div>
            <div style={{ flex: 1 }}>{row.category}</div>
            <div style={{ flex: 1 }}>{row.supplier}</div>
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

export default ProductList; 