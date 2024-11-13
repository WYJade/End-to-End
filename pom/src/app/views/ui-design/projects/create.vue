<template>
  <div class="create-project-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Create Project</h2>
      <div class="relative">
        <button @click="toggleCart" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">
          <el-icon class="mr-2"><ShoppingCartFull /></el-icon>
          Cart
        </button>
        <div v-if="showCart" class="absolute right-0 mt-2 w-64 bg-[#23262F] rounded-lg shadow-xl p-4">
          <p class="text-sm mb-2">Total Unit Price: ${{ totalPrice.toFixed(2) }}</p>
          <p class="text-sm mb-4">Total Quantity: {{ totalQuantity }}</p>
          <button @click="createProject" class="w-full py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">Create Project</button>
        </div>
      </div>
    </div>

    <div class="flex flex-col lg:flex-row space-y-6 lg:space-y-0 lg:space-x-6">
      <div class="w-full lg:w-1/2 bg-[#23262F] rounded-lg p-6">
        <div class="flex justify-start mb-4">
          <span class="text-xs not-italic font-medium leading-4 text-gray-300">SEARCH PRODUCTS</span>
        </div>
        <div class="mb-4">
          <label for="productNumber" class="block text-sm font-normal text-white mb-1">Product Number</label>
          <input type="text" id="productNumber" v-model="productNumber" class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0">
        </div>
        <div class="mb-4">
          <label for="description" class="block text-sm font-normal text-white mb-1">Description</label>
          <input type="text" id="description" v-model="description" class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0">
        </div>
        <div class="flex justify-end">
          <button @click="search" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">Search</button>
        </div>
      </div>

      <div class="w-full lg:w-1/2 bg-[#23262F] rounded-lg p-6">
        <div class="flex justify-start mb-4">
          <span class="text-xs not-italic font-medium leading-4 text-gray-300">PROJECT DETAILS</span>
        </div>
        <div class="mb-4">
          <label for="projectName" class="block text-sm font-normal text-white mb-1">Project Name<span class="text-red-500">*</span></label>
          <input type="text" id="projectName" v-model="projectName" class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0">
        </div>
        <div class="mb-4">
          <label for="projectDescription" class="block text-sm font-normal text-white mb-1">Project Description</label>
          <textarea id="projectDescription" v-model="projectDescription" rows="4" class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 text-white border-0"></textarea>
        </div>
      </div>
    </div>

    <div class="mt-6">
      <div class="flex justify-start mb-4">
        <span class="text-xs not-italic font-medium leading-4 text-gray-300">SEARCH RESULTS</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <!-- Sample product card, repeat this for each search result -->
        <div class="bg-[#23262F] rounded-lg p-4">
          <div class="w-full h-32 bg-[#333847] rounded-md mb-2"></div>
          <p class="text-sm font-medium text-white">196752250388</p>
          <p class="text-xs text-gray-400">OCCY SS</p>
          <p class="text-xs text-gray-400">Wholesale: $34.95</p>
          <p class="text-xs text-gray-400">Unit: $9.49</p>
          <button class="mt-2 w-full bg-green-500 text-white px-2 py-1 rounded-md text-sm hover:bg-green-600 transition-colors duration-200">+</button>
        </div>
        <!-- Repeat for more products -->
      </div>
      <div class="mt-4 flex justify-between items-center">
        <p class="text-sm text-gray-400">1 to 20 of 1000</p>
        <div class="flex">
          <button class="bg-[#333847] text-white px-3 py-1 rounded-md mr-2 hover:bg-[#4A4D5A] transition-colors duration-200">&lt;&lt;</button>
          <button class="bg-[#333847] text-white px-3 py-1 rounded-md mr-2 hover:bg-[#4A4D5A] transition-colors duration-200">&lt;</button>
          <span class="text-white mr-2">Page 1 of 50</span>
          <button class="bg-[#333847] text-white px-3 py-1 rounded-md mr-2 hover:bg-[#4A4D5A] transition-colors duration-200">&gt;</button>
          <button class="bg-[#333847] text-white px-3 py-1 rounded-md hover:bg-[#4A4D5A] transition-colors duration-200">&gt;&gt;</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { ShoppingCartFull } from '@element-plus/icons-vue'

const router = useRouter();
const productNumber = ref('');
const description = ref('');
const projectName = ref('');
const projectDescription = ref('');

const showCart = ref(false);
const totalPrice = ref(0);
const totalQuantity = ref(0);

const toggleCart = () => {
  showCart.value = !showCart.value;
};

const search = () => {
  // Implement search functionality
  console.log('Searching for:', { productNumber: productNumber.value, description: description.value });
};

const createProject = () => {
  // Implement project creation
  console.log('Creating project:', { name: projectName.value, description: projectDescription.value });
  router.push('/ui-design/projects');
};

// You would update these values when items are added to the cart
// For now, they're just placeholders
totalPrice.value = 100.00;
totalQuantity.value = 10;
</script>

<style scoped>
/* Add any additional scoped styles here if needed */
</style>
