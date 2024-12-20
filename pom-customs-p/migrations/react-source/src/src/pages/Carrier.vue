<template>
  <div class="carrier-page">
    <h1 class="carrier-title">承运人信息</h1>
    <div class="carrier-container">
      <div class="carrier-list">
        <div class="carrier-item">承运人 1</div>
        <div class="carrier-item">承运人 2</div>
        <div class="carrier-item">承运人 3</div>
      </div>
      <div class="carrier-detail">
        <h2>承运人详情</h2>
        <!-- 详情内容 -->
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Carrier',
  mounted() {
    console.log('Carrier component mounted');
  }
}
</script>

<style scoped>
.carrier-page {
  padding: 24px;
  background: #000000;
  min-height: 100vh;
  color: #ffffff;
}

.carrier-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 24px;
}
</style> 