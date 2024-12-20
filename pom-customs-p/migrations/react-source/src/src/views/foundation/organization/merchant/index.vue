<template>
  <div class="merchant-page">
    <div class="page-header">
      <h2>Merchants (26)</h2>
      <div class="header-actions">
        <div class="toggle-container">
          <span>Hide Disabled Merchant</span>
          <label class="switch">
            <input type="checkbox">
            <span class="slider"></span>
          </label>
        </div>
        <button class="sort-button">
          <span class="icon">⇅</span> Sort
        </button>
        <button class="new-merchant-button">
          + New Merchant
        </button>
      </div>
    </div>
    
    <div class="search-bar">
      <input type="text" placeholder="Search By merchant name" />
    </div>

    <div class="merchant-grid">
      <div class="merchant-card" v-for="merchant in merchants" :key="merchant.id">
        <div class="store-icon">🏪</div>
        <div class="merchant-info">
          <h3>{{ merchant.name }}</h3>
          <div class="status-badge enabled">{{ merchant.status }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MerchantList',
  data() {
    return {
      merchants: [
        { id: 1, name: '1', status: 'Enabled' },
        { id: 2, name: 'Bruwi Coffee', status: 'Enabled' },
        { id: 3, name: 'BT Swan', status: 'Enabled' },
        { id: 4, name: 'CLEAN MAPLE', status: 'Enabled' },
        { id: 5, name: 'CMPG', status: 'Enabled' },
        { id: 6, name: 'COOLERSBYU', status: 'Enabled' },
        { id: 7, name: 'Elevate Brands - Encha', status: 'Enabled' },
        { id: 8, name: 'FOUNDING SALES LLC', status: 'Enabled' },
        { id: 9, name: 'Goodsport Nutrition', status: 'Enabled' },
        { id: 10, name: 'IBA PLANT-POWERED ENERGY DRINK', status: 'Enabled' },
      ]
    }
  }
}
</script>

<style scoped>
.merchant-page {
  padding: 20px;
  color: #fff;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header-actions {
  display: flex;
  gap: 16px;
  align-items: center;
}

.toggle-container {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search-bar input {
  width: 100%;
  padding: 8px 12px;
  background: #1b1b29;
  border: 1px solid #2f2f3f;
  border-radius: 4px;
  color: #fff;
  margin-bottom: 20px;
}

.sort-button {
  background: transparent;
  border: 1px solid #2f2f3f;
  color: #fff;
  padding: 6px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.new-merchant-button {
  background: #7367f0;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.merchant-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.merchant-card {
  background: #1b1b29;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.store-icon {
  font-size: 32px;
  background: #2f2f3f;
  padding: 20px;
  border-radius: 8px;
}

.merchant-info {
  text-align: center;
}

.merchant-info h3 {
  margin: 0 0 8px 0;
}

.status-badge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.status-badge.enabled {
  background: #28c76f33;
  color: #28c76f;
}

/* 开关样式 */
.switch {
  position: relative;
  display: inline-block;
  width: 40px;
  height: 20px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #2f2f3f;
  transition: .4s;
  border-radius: 20px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 16px;
  width: 16px;
  left: 2px;
  bottom: 2px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: #28c76f;
}

input:checked + .slider:before {
  transform: translateX(20px);
}
</style> 