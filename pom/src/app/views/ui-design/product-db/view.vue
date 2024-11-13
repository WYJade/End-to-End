<template>
  <div class="product-view-page min-h-screen bg-[#1C1C1E] text-white">
    <header class="bg-[#23262F] p-4 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-white">LiberatedBrands</h1>
        <p class="text-sm text-gray-400">user@liberatedbrands.com</p>
      </div>
    </header>

    <main class="p-6">
      <div class="flex justify-between items-center mb-6">
        <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Product Details</h2>
        <div class="flex">
          <button @click="editProduct" class="py-2 px-6 mr-2 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">Edit Product</button>
          <button @click="goBack" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">Back to List</button>
        </div>
      </div>

      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="flex">
          <div class="w-1/4 pr-4">
            <div class="bg-[#333847] rounded-lg p-4 text-center">
              <p class="text-sm mb-2 text-gray-400">Drag 'n' drop an image here, or click to select an image</p>
              <input type="file" @change="handleImageUpload" class="hidden" ref="fileInput">
              <button @click="triggerFileInput" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">Upload Image</button>
            </div>
          </div>
          <div class="w-3/4">
            <h2 class="text-xl font-semibold mb-4 text-white">General Spec Information</h2>
            <div class="grid grid-cols-2 gap-4">
              <div v-for="(value, key) in productDetails" :key="key" class="flex justify-between">
                <span class="text-gray-400">{{ key }}:</span>
                <span class="text-white">{{ value }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-semibold text-white">Logistics Details</h3>
          <div>
            <button class="py-2 px-6 mr-2 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">Edit UOM</button>
            <button class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-200">Download CSV</button>
          </div>
        </div>
        <table class="w-full text-left">
          <thead>
            <tr class="bg-[#333847]">
              <th v-for="header in logisticsHeaders" :key="header" class="px-4 py-2 text-sm font-medium text-gray-300">{{ header }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td v-for="value in logisticsDetails" :key="value" class="border-t border-[#333847] px-4 py-2 text-sm">{{ value }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="bg-[#23262F] rounded-lg p-6">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-semibold text-white">Trade Compliance</h3>
          <div>
            <button class="py-2 px-6 mr-2 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">Edit Classification</button>
            <button class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-200">Download CSV</button>
          </div>
        </div>
        <table class="w-full text-left">
          <thead>
            <tr class="bg-[#333847]">
              <th v-for="header in tradeComplianceHeaders" :key="header" class="px-4 py-2 text-sm font-medium text-gray-300">{{ header }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td v-for="value in tradeComplianceDetails" :key="value" class="border-t border-[#333847] px-4 py-2 text-sm">{{ value }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>

    <EditProductModal
      :is-open="isEditModalOpen"
      :initial-data="productDetails"
      @close="closeEditModal"
      @submit="handleEditSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import EditProductModal from './EditProductModal.vue';

const route = useRoute();
const router = useRouter();
const isEditModalOpen = ref(false);

const productDetails = ref({
  'Product Number': '196752250388',
  'Description': 'OCCY SS',
  'UOM': 'EA',
  'UPC Number': '196752250388',
  'Individual Weight (lbs)': '0.5',
  'Inactive': 'No',
  'Case Weight': '15',
  'Category': '1004',
  'Individual Dims': '15, 12, 0.25 IN',
  'Cartons Per Tier': '6',
  'Case Dims': '22, 16, 13',
  'Tiers Per Pallet': '5',
  'Volume (Cubic Inches)': '45',
  'Carton Volume (Cubic Inches)': '4576',
  'Volume (Cubic Meters)': '0.000737418',
  'Carton Volume (Cubic Meters)': '0.074987205',
  'Volume (Cubic Feet)': '0.026041667',
  'Carton Volume (Cubic Feet)': '2.65',
});

const logisticsHeaders = [
  'UOM Identifier', 'Quantity', 'Master Length', 'Master Width', 'Master Height',
  'Master Qty', 'Inner Length', 'Inner Width', 'Inner Height', 'Inner Qty',
  'Inner Unit Net Weight'
];

const logisticsDetails = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

const tradeComplianceHeaders = [
  'HTS No', 'HTS No 2', 'HTS Unit 1', 'HTS Unit 2', 'HTS Unit 3',
  'HTS Unit 1 Conversion Factor', 'HTS Unit 2 Conversion Factor',
  'HTS Unit 3 Conversion Factor', 'Country Code', 'Export/Import'
];

const tradeComplianceDetails = ['6205.20.2067', '', '', '', '', '', '', '', 'IN', 'I'];

const editProduct = () => {
  isEditModalOpen.value = true;
};

const closeEditModal = () => {
  isEditModalOpen.value = false;
};

const handleEditSubmit = (updatedData: any) => {
  console.log('Updated product data:', updatedData);
  // Here you would typically send the updated data to your backend
  // and then update the local state
  productDetails.value = { ...updatedData };
  closeEditModal();
};

const handleImageUpload = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    const file = target.files[0];
    console.log('File uploaded:', file.name);
    // Implement image upload logic here
  }
};
const triggerFileInput = () => {
  const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
  fileInput?.click();
};

const goBack = () => {
  router.push('/ui-design/product-db');
};

onMounted(() => {
  console.log('Fetching product details for:', route.params.id);
  // In a real application, you would fetch the product details here
  // and update the productDetails ref
});
</script>
