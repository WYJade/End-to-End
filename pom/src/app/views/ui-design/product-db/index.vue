<template>
  <div class="product-db-page min-h-screen bg-[#1C1C1E] text-white">
    <header class="bg-[#23262F] p-4 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-white">LiberatedBrands</h1>
        <p class="text-sm text-gray-400">user@liberatedbrands.com</p>
      </div>
    </header>

    <main class="p-6">
      <div class="flex justify-between items-center mb-6">
        <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Products</h2>
      </div>
      
      <!-- Search Form -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <span class="text-xs not-italic font-medium leading-4 text-gray-300">SEARCH BY</span>
        <form @submit.prevent="search" class="mt-3">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div class="flex flex-col items-start gap-1 w-full h-auto">
              <label for="productNumber" class="block text-sm font-normal text-white mb-1">Product Number</label>
              <input
                id="productNumber"
                v-model="searchParams.productNumber"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
            <div class="flex flex-col items-start gap-1 w-full h-auto">
              <label for="productDescription" class="block text-sm font-normal text-white mb-1">Product Description</label>
              <input
                id="productDescription"
                v-model="searchParams.productDescription"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>
          <div class="flex justify-end">
            <button type="submit" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">
              Search
            </button>
          </div>
        </form>
      </div>

      <!-- Action Buttons -->
      <div class="flex justify-between items-center mb-4">
        <button @click="downloadCSV" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-200">Download CSV</button>
        <button @click="navigateToCreateProduct" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Create Product
        </button>
      </div>

      <!-- Products Table -->
      <div class="bg-[#23262F] rounded-lg overflow-hidden">
        <table class="w-full text-left">
          <thead>
            <tr class="bg-[#333847]">
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Product No</th>
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Description</th>
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Organization</th>
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Entry Date</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in products" :key="product.productNo" @click="viewProduct(product.productNo)" class="hover:bg-[#2A2A2A] cursor-pointer">
              <td class="border-t border-[#333847] px-4 py-2 text-sm text-blue-400">{{ product.productNo }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ product.description }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ product.organization }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ product.entryDate }}</td>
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
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const searchParams = ref({
  productNumber: '',
  productDescription: '',
});

const products = ref([
  { productNo: '196752250388', description: 'OCCY SS', organization: 'LIBERATED BRANDS LLC', entryDate: 'Oct 21, 2024 6:15 AM' },
  { productNo: '196752250005', description: 'SUNDAYS JACQUARD SS', organization: 'LIBERATED BRANDS LLC', entryDate: 'Oct 21, 2024 6:15 AM' },
  { productNo: '196752250081', description: 'SUNDAYS JACQUARD SS', organization: 'LIBERATED BRANDS LLC', entryDate: 'Oct 21, 2024 6:15 AM' },
  // Add more sample data as needed
]);

const search = () => {
  console.log('Searching with params:', searchParams.value);
  // Implement search logic here
};

const downloadCSV = () => {
  console.log('Downloading CSV');
  // Implement CSV download logic here
};

const viewProduct = (productNo: string) => {
  router.push(`/ui-design/product-db/view/${productNo}`);
};

const navigateToCreateProduct = () => {
  router.push('/ui-design/product-db/create');
};
</script>
