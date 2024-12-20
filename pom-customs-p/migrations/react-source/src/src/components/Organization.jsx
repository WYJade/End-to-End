import React, { useState } from 'react';

function Organization() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleSave = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="organization-page">
      <div className="page-header">
        <h2>Organization</h2>
        <button className="add-button" onClick={showModal}>
          +Add New Merchant
        </button>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>New Merchant</h3>
              <button className="close-button" onClick={handleCancel}>×</button>
            </div>
            <div className="modal-content">
              <div className="form-group">
                <div className="form-item">
                  <label className="required">Merchant Name</label>
                  <input type="text" />
                </div>
                <div className="form-item status">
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
                <div className="form-item status">
                  <label className="required">Currency</label>
                  <select defaultValue="USD">
                    <option value="USD">USD - US Dollar ($)</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <div className="form-item">
                  <label>Email</label>
                  <input type="email" />
                </div>
                <div className="form-item status">
                  <label>Phone</label>
                  <input type="tel" />
                </div>
              </div>
              <div className="form-item">
                <label>Address</label>
                <input type="text" />
              </div>
              <div className="form-item">
                <label>Upload Logo</label>
                <div className="upload-area">
                  Drag and drop or click to browse (2MB max)
                </div>
              </div>
              <div className="form-item">
                <label>Note</label>
                <textarea rows={4} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-button" onClick={handleCancel}>Cancel</button>
              <button className="save-button" onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Organization; 