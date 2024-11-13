<template>
  <div class="product-view-page min-h-screen bg-[#1C1C1E] text-white">
    <header class="bg-[#23262F] p-4 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-white">LiberatedBrands</h1>
        <p class="text-sm text-gray-400">user@liberatedbrands.com</p>
      </div>
      <div class="flex">
        <button @click="editProduct" class="py-2 px-6 mr-2 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">
          Edit Product
        </button>
        <button @click="goBack" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">
          Back to List
        </button>
      </div>
    </header>

    <main class="p-6">
      <div class="bg-purple-600 rounded-lg p-4 mb-6 flex justify-between items-center">
        <h2 class="text-2xl font-bold text-white">Product: {{ $route.params.id }}</h2>
      </div>

      <!-- Product Details -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">PRODUCT DETAILS</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p class="text-sm text-gray-400 mb-1">SKU</p>
            <p class="text-white">{{ productDetails.sku }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Product Name</p>
            <p class="text-white">{{ productDetails.name }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Category</p>
            <p class="text-white">{{ productDetails.category }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Stock Level</p>
            <span 
              :class="getStockStatusClass(productDetails.stockLevel, productDetails.threshold)"
              class="px-2 py-1 rounded-full text-xs"
            >
              {{ getStockStatus(productDetails.stockLevel, productDetails.threshold) }}
              ({{ productDetails.stockLevel }} units)
            </span>
          </div>
        </div>
      </div>

      <!-- Dimensions & Weight -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">LOGISTICS DETAILS</div>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <p class="text-sm text-gray-400 mb-1">Length (cm)</p>
            <p class="text-white">{{ productDetails.dimensions.length }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Width (cm)</p>
            <p class="text-white">{{ productDetails.dimensions.width }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Height (cm)</p>
            <p class="text-white">{{ productDetails.dimensions.height }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Weight (kg)</p>
            <p class="text-white">{{ productDetails.weight }}</p>
          </div>
        </div>
      </div>

      <!-- Stock Management -->
      <div class="bg-[#23262F] rounded-lg p-6">
        <div class="flex justify-between items-center mb-4">
          <div class="text-xs not-italic font-medium leading-4 text-gray-300">STOCK MANAGEMENT</div>
          <button @click="updateStock" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">
            Update Stock
          </button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p class="text-sm text-gray-400 mb-1">Current Stock Level</p>
            <p class="text-white text-xl">{{ productDetails.stockLevel }} units</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Reorder Alert Threshold</p>
            <p class="text-white text-xl">{{ productDetails.threshold }} units</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const productDetails = ref({
  sku: 'SKU001',
  name: 'Premium T-Shirt',
  category: 'Apparel',
  stockLevel: 150,
  threshold: 50,
  dimensions: {
    length: 30,
    width: 20,
    height: 2
  },
  weight: 0.2
});

const getStockStatus = (level: number, threshold: number) => {
  if (level <= threshold) return 'Low Stock';
  if (level > threshold * 3) return 'High Stock';
  return 'Normal';
};

const getStockStatusClass = (level: number, threshold: number) => {
  const status = getStockStatus(level, threshold);
  const classes = {
    'Low Stock': 'bg-red-500/20 text-red-500',
    'Normal': 'bg-green-500/20 text-green-500',
    'High Stock': 'bg-blue-500/20 text-blue-500'
  };
  return classes[status as keyof typeof classes];
};

const editProduct = () => {
  // Implement edit product logic
  console.log('Edit product');
};

const updateStock = () => {
  // Implement stock update logic
  console.log('Update stock');
};

const goBack = () => {
  router.push('/ui-design/pom-depot/inventory');
};
</script> 