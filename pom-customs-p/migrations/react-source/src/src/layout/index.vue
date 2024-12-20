<template>
  <div class="app-wrapper">
    <div class="sidebar">
      <!-- 侧边栏内容 -->
    </div>
    <div class="main-container">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: 'Layout'
}
</script>

<style lang="scss" scoped>
.app-wrapper {
  display: flex;
  height: 100vh;
  background: #000000;
}

.sidebar {
  width: 200px;
  background: #1b1b29;
}

.main-container {
  flex: 1;
  overflow: auto;
}
</style> 