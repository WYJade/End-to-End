<template>
  <div class="inventory-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
        Inventory Management
      </h2>
      <div class="flex gap-2">
        <button 
          @click="handleBulkAction"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200"
        >
          Bulk Update
        </button>
        <button 
          @click="createProduct"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
        >
          Add Product
        </button>
      </div>
    </div>

    <!-- Search Filters -->
    <div class="bg-[#23262F] p-4 rounded-lg mb-6">
      <div class="flex justify-start mb-4">
        <span class="text-xs not-italic font-medium leading-4 text-gray-300">SEARCH BY</span>
      </div>
      <form @submit.prevent="search" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="flex flex-col items-start gap-1 w-full h-auto">
          <label for="sku" class="block text-sm font-normal text-white mb-1">SKU</label>
          <input
            id="sku"
            v-model="searchParams.sku"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          />
        </div>
        <div class="flex flex-col items-start gap-1 w-full h-auto">
          <label for="productName" class="block text-sm font-normal text-white mb-1">Product Name</label>
          <input
            id="productName"
            v-model="searchParams.productName"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          />
        </div>
        <div class="flex flex-col items-start gap-1 w-full h-auto">
          <label for="category" class="block text-sm font-normal text-white mb-1">Category</label>
          <select
            id="category"
            v-model="searchParams.category"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          >
            <option value="">All Categories</option>
            <option value="apparel">Apparel</option>
            <option value="accessories">Accessories</option>
            <option value="footwear">Footwear</option>
          </select>
        </div>
        <div class="flex flex-col items-start gap-1 w-full h-auto">
          <label for="stockLevel" class="block text-sm font-normal text-white mb-1">Stock Level</label>
          <select
            id="stockLevel"
            v-model="searchParams.stockLevel"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          >
            <option value="">All Levels</option>
            <option value="low">Low Stock</option>
            <option value="normal">Normal</option>
            <option value="high">High Stock</option>
          </select>
        </div>
        <div class="flex items-end">
          <button type="submit" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">
            Search
          </button>
        </div>
      </form>
    </div>

    <!-- Products Table -->
    <div class="bg-[#23262F] rounded-lg overflow-hidden">
      <table class="w-full text-left">
        <thead>
          <tr class="bg-[#333847]">
            <th class="px-4 py-2 text-sm font-medium text-gray-300">
              <input type="checkbox" v-model="selectAll" @change="toggleSelectAll" class="rounded border-gray-300 text-purple-600 focus:ring-purple-500">
            </th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">SKU</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Product Name</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Category</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Stock Level</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Dimensions (cm)</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Weight (kg)</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="product in products" 
            :key="product.sku"
            @click="viewProduct(product.sku)"
            class="hover:bg-[#2A2A2A] cursor-pointer"
          >
            <td class="border-t border-[#333847] px-4 py-2 text-sm" @click.stop>
              <input 
                type="checkbox" 
                v-model="selectedProducts" 
                :value="product.sku"
                class="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              >
            </td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm text-blue-400">{{ product.sku }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ product.name }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ product.category }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ product.stockLevel }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">
              {{ `${product.dimensions.length}x${product.dimensions.width}x${product.dimensions.height}` }}
            </td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ product.weight }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">
              <span 
                :class="getStockStatusClass(product.stockLevel, product.threshold)"
                class="px-2 py-1 rounded-full text-xs"
              >
                {{ getStockStatus(product.stockLevel, product.threshold) }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="mt-4 flex justify-between items-center">
      <p class="text-sm text-gray-400">1 to 50 of 1,000</p>
      <div class="flex">
        <button class="bg-[#333847] text-white px-3 py-1 rounded-md mr-2 hover:bg-[#4A4D5A] transition-colors duration-200">&lt;&lt;</button>
        <button class="bg-[#333847] text-white px-3 py-1 rounded-md mr-2 hover:bg-[#4A4D5A] transition-colors duration-200">&lt;</button>
        <span class="text-white mr-2">Page 1 of 20</span>
        <button class="bg-[#333847] text-white px-3 py-1 rounded-md mr-2 hover:bg-[#4A4D5A] transition-colors duration-200">&gt;</button>
        <button class="bg-[#333847] text-white px-3 py-1 rounded-md hover:bg-[#4A4D5A] transition-colors duration-200">&gt;&gt;</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const searchParams = ref({
  sku: '',
  productName: '',
  category: '',
  stockLevel: '',
});

const selectAll = ref(false);
const selectedProducts = ref<string[]>([]);

const products = ref([
  {
    sku: 'SKU001',
    name: 'Premium T-Shirt',
    category: 'Apparel',
    stockLevel: 150,
    threshold: 50,
    dimensions: { length: 30, width: 20, height: 2 },
    weight: 0.2,
  },
  {
    sku: 'SKU002',
    name: 'Classic Jeans',
    category: 'Apparel',
    stockLevel: 45,
    threshold: 50,
    dimensions: { length: 40, width: 30, height: 5 },
    weight: 0.8,
  },
  // Add more sample products as needed
]);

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

const search = () => {
  console.log('Searching with params:', searchParams.value);
  // Implement search logic here
};

const toggleSelectAll = () => {
  if (selectAll.value) {
    selectedProducts.value = products.value.map(p => p.sku);
  } else {
    selectedProducts.value = [];
  }
};

const handleBulkAction = () => {
  console.log('Selected products:', selectedProducts.value);
  // Implement bulk action logic here
};

const createProduct = () => {
  // Navigate to create product page
  console.log('Navigate to create product page');
};

const viewProduct = (sku: string) => {
  router.push(`/ui-design/pom-depot/inventory/${sku}`);
};
</script> 