<template>
  <div class="create-product-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Create Product</h2>
      <button 
        type="button" 
        @click="createProduct" 
        class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
      >
        Create Product
      </button>
    </div>

    <form @submit.prevent="createProduct" class="w-full grid grid-cols-1 gap-6">
      <div class="flex justify-start">
        <span class="text-xs not-italic font-medium leading-4 text-gray-300">PRELIMINARY PRODUCT DETAILS</span>
      </div>
      <section class="bg-[#23262F] p-4 rounded-lg">
        <div class="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Organization<span class="text-red-500">*</span></label>
            </div>
            <input type="text" v-model="productData.organization" required class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Description<span class="text-red-500">*</span></label>
            </div>
            <input type="text" v-model="productData.description" required class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Long Description<span class="text-red-500">*</span></label>
            </div>
            <input type="text" v-model="productData.longDescription" required class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Product Number<span class="text-red-500">*</span></label>
            </div>
            <input type="text" v-model="productData.productNumber" required class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Standard UOM<span class="text-red-500">*</span></label>
            </div>
            <input type="text" v-model="productData.standardUOM" required class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">HTS Number<span class="text-red-500">*</span></label>
            </div>
            <input type="text" v-model="productData.htsNumber" required class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Country Code<span class="text-red-500">*</span></label>
            </div>
            <input type="text" v-model="productData.countryCode" required class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Export or Import?<span class="text-red-500">*</span></label>
            </div>
            <select v-model="productData.exportImport" required class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white w-full border-0">
              <option value="export">Export</option>
              <option value="import">Import</option>
            </select>
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">UOM Identifier</label>
            </div>
            <input type="text" v-model="productData.uomIdentifier" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
        </div>
        <div class="flex flex-row mt-4 space-x-4">
          <label class="inline-flex items-center">
            <input type="checkbox" v-model="productData.inactive" class="form-checkbox h-5 w-5 text-blue-600">
            <span class="ml-2 text-sm text-white">Inactive</span>
          </label>
          <label class="inline-flex items-center">
            <input type="checkbox" v-model="productData.naftaNetCost" class="form-checkbox h-5 w-5 text-blue-600">
            <span class="ml-2 text-sm text-white">Nafta Net Cost</span>
          </label>
          <label class="inline-flex items-center">
            <input type="checkbox" v-model="productData.naftaReconciliation" class="form-checkbox h-5 w-5 text-blue-600">
            <span class="ml-2 text-sm text-white">Nafta Reconciliation</span>
          </label>
        </div>
      </section>

      <div class="flex justify-start">
        <span class="text-xs not-italic font-medium leading-4 text-gray-300">PRODUCT GENERAL SPEC</span>
      </div>
      <section class="bg-[#23262F] p-4 rounded-lg">
        <div class="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-5">
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">UPC</label>
            </div>
            <input type="text" v-model="productData.upc" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Unit Net Weight</label>
            </div>
            <input type="number" v-model="productData.unitNetWeight" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Weight Unit</label>
            </div>
            <input type="text" v-model="productData.weightUnit" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Unit Net Volume</label>
            </div>
            <input type="number" v-model="productData.unitNetVolume" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Volume Unit</label>
            </div>
            <input type="text" v-model="productData.volumeUnit" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
        </div>
        <div class="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-4">
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Length</label>
            </div>
            <input type="number" v-model="productData.length" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Width</label>
            </div>
            <input type="number" v-model="productData.width" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Height</label>
            </div>
            <input type="number" v-model="productData.height" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Dim Unit</label>
            </div>
            <input type="text" v-model="productData.dimUnit" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
        </div>
      </section>

      <div class="flex justify-start">
        <span class="text-xs not-italic font-medium leading-4 text-gray-300">PRODUCT UOM</span>
      </div>
      <section class="bg-[#23262F] p-4 rounded-lg">
        <div class="grid gap-4 grid-cols-1 md:grid-cols-3">
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Conversation Quantity<span class="text-red-500">*</span></label>
            </div>
            <input type="number" v-model="productData.conversationQuantity" required class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Carton Tiers</label>
            </div>
            <input type="number" v-model="productData.cartonTiers" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Pallet Tiers</label>
            </div>
            <input type="number" v-model="productData.palletTiers" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
        </div>
        <!-- Add Master Measurements and Inner Measurements fields here -->
      </section>

      <div class="flex justify-start">
        <span class="text-xs not-italic font-medium leading-4 text-gray-300">PRODUCT CLASSIFICATION</span>
      </div>
      <section class="bg-[#23262F] p-4 rounded-lg">
        <div class="grid gap-4 grid-cols-1 md:grid-cols-2">
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Customs Description</label>
            </div>
            <input type="text" v-model="productData.customsDescription" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <div class="flex flex-row items-center h-auto w-full">
              <label class="not-italic font-normal text-sm leading-5 flex items-center text-[#202020] dark:text-white">Classification Status</label>
            </div>
            <input type="text" v-model="productData.classificationStatus" class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 no-spinners h-10 text-white w-full border-0">
          </div>
        </div>
        <!-- Add more Product Classification fields here -->
      </section>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const productData = ref({
  organization: '',
  description: '',
  longDescription: '',
  productNumber: '',
  standardUOM: '',
  htsNumber: '',
  countryCode: '',
  exportImport: '',
  uomIdentifier: '',
  inactive: false,
  naftaNetCost: false,
  naftaReconciliation: false,
  upc: '',
  unitNetWeight: null,
  weightUnit: '',
  unitNetVolume: null,
  volumeUnit: '',
  length: null,
  width: null,
  height: null,
  dimUnit: '',
  conversationQuantity: null,
  cartonTiers: null,
  palletTiers: null,
  customsDescription: '',
  classificationStatus: '',
  // Add more fields as needed
});

const createProduct = () => {
  console.log('Creating product:', productData.value);
  // Here you would typically send the data to your backend
  // After successful creation, navigate back to the product list
  router.push('/ui-design/product-db');
};
</script>

<style scoped>
.form-checkbox {
  @apply rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50;
}

/* Add this to ensure dark mode text color */
:root.dark label {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity));
}

/* Add styles for the purple button */
.bg-purple-600 {
  background-color: #9333ea;
}
.hover\:bg-purple-700:hover {
  background-color: #7e22ce;
}
</style>
