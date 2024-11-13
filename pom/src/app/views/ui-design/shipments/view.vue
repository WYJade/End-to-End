<template>
  <div class="shipment-view-page min-h-screen bg-[#1C1C1E] text-white">
    <header class="bg-[#23262F] p-4 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-white">LiberatedBrands</h1>
        <p class="text-sm text-gray-400">user@liberatedbrands.com</p>
      </div>
      <div class="flex justify-between">
        <button class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">EDIT</button>
        <button class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">SHIPMENT TRACKER</button>
      </div>
    </header>

    <main class="p-6">
      <div class="bg-purple-600 rounded-lg p-4 mb-6 flex justify-between items-center">
        <h2 class="text-2xl font-bold text-white">Shipment: {{ $route.params.id }}</h2>
      </div>
      
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="flex justify-start mb-4">
          <span class="text-xs not-italic font-medium leading-4 text-gray-300">SHIPMENT DETAILS</span>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div v-for="(value, key) in shipmentDetails" :key="key">
            <p class="text-sm text-gray-400">{{ key }}</p>
            <p class="text-white">{{ value }}</p>
          </div>
        </div>
      </div>

      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="flex justify-start mb-4">
          <span class="text-xs not-italic font-medium leading-4 text-gray-300">SHIPMENT STATUS</span>
        </div>
        <div class="flex justify-between items-center">
          <div v-for="(status, index) in shipmentStatus" :key="index" class="flex flex-col items-center">
            <div :class="['w-8 h-8 rounded-full flex items-center justify-center', status.completed ? 'bg-green-500' : 'bg-[#333847]']">
              <span class="text-white">{{ index + 1 }}</span>
            </div>
            <p class="text-sm mt-2 text-white">{{ status.name }}</p>
          </div>
        </div>
      </div>

      <div class="bg-[#23262F] rounded-lg p-6">
        <div class="flex justify-start mb-4">
          <span class="text-xs not-italic font-medium leading-4 text-gray-300">SHIPMENT ITEMS</span>
        </div>
        <table class="w-full">
          <thead>
            <tr class="bg-[#333847]">
              <th class="text-left py-2 px-4 text-sm font-medium text-gray-300">Item</th>
              <th class="text-left py-2 px-4 text-sm font-medium text-gray-300">Quantity</th>
              <th class="text-left py-2 px-4 text-sm font-medium text-gray-300">Unit Price</th>
              <th class="text-left py-2 px-4 text-sm font-medium text-gray-300">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in shipmentItems" :key="item.id" class="border-t border-[#333847]">
              <td class="py-2 px-4 text-white">{{ item.name }}</td>
              <td class="py-2 px-4 text-white">{{ item.quantity }}</td>
              <td class="py-2 px-4 text-white">{{ item.unitPrice }}</td>
              <td class="py-2 px-4 text-white">{{ item.total }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

const shipmentDetails = ref({
  referenceNo: '1572800, 1573400, 1574300, 1574600, 1575000',
  vesselName: 'NYK VEGA',
  voyageFlightNo: '082E',
  mode: 'Sea Freight',
  containerMode: 'Full Container Load',
  shipmentTransitStatus: 'Booked',
  commodity: 'Mixed Goods',
  estimatedDepartureDate: '2024-05-15',
  estimatedArrivalDate: '2024-06-01',
});

const shipmentStatus = ref([
  { name: 'Booked', completed: true },
  { name: 'Departed', completed: false },
  { name: 'In Transit', completed: false },
  { name: 'Arrived', completed: false },
  { name: 'Delivered', completed: false },
]);

const shipmentItems = ref([
  { id: 1, name: 'T-Shirt', quantity: 1000, unitPrice: '$5.00', total: '$5,000.00' },
  { id: 2, name: 'Jeans', quantity: 500, unitPrice: '$20.00', total: '$10,000.00' },
  { id: 3, name: 'Sneakers', quantity: 300, unitPrice: '$30.00', total: '$9,000.00' },
]);

onMounted(() => {
  console.log('Fetching shipment details for:', route.params.id);
  // In a real application, you would fetch the shipment details here
});
</script>

<style scoped>
/* Add any additional scoped styles here if needed */
</style>
