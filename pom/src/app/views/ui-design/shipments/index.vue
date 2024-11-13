<template>
  <div class="shipments-page min-h-screen bg-[#1C1C1E] text-white">
    <header class="bg-[#23262F] p-4 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-white">LiberatedBrands</h1>
        <p class="text-sm text-gray-400">user@liberatedbrands.com</p>
      </div>
    </header>

    <main class="p-6">
      <div class="flex justify-between items-center mb-6">
        <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Shipments</h2>
      </div>
      
      <div class="bg-[#23262F] p-4 rounded-lg mb-6">
        <div class="flex justify-start mb-4">
          <span class="text-xs not-italic font-medium leading-4 text-gray-300">SEARCH BY</span>
        </div>
        <form @submit.prevent="search" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <label for="shipmentNumber" class="block text-sm font-normal text-white mb-1">Shipment Number</label>
            <input
              id="shipmentNumber"
              v-model="searchParams.shipmentNumber"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <label for="poNumber" class="block text-sm font-normal text-white mb-1">PO Number</label>
            <input
              id="poNumber"
              v-model="searchParams.poNumber"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <label for="houseBillNumber" class="block text-sm font-normal text-white mb-1">House Bill Number</label>
            <input
              id="houseBillNumber"
              v-model="searchParams.houseBillNumber"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
          <div class="flex flex-col items-start gap-1 w-full h-auto">
            <label for="containerNumber" class="block text-sm font-normal text-white mb-1">Container Number</label>
            <input
              id="containerNumber"
              v-model="searchParams.containerNumber"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </form>

        <div class="flex justify-between mt-4">
          <button @click="clearSearch" type="button" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">Clear</button>
          <button type="submit" @click="search" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">Search</button>
        </div>
      </div>

      <div class="flex justify-end mb-4">
        <button @click="downloadCSV" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-200">Download CSV</button>
      </div>

      <div class="bg-[#23262F] rounded-lg overflow-hidden">
        <table class="w-full text-left">
          <thead>
            <tr class="bg-[#333847]">
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Shipment No</th>
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Reference No</th>
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Commodity</th>
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Vessel Name</th>
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Voyage/Flight No</th>
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Mode</th>
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Container Mode</th>
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Shipment Transit Status</th>
              <th class="px-4 py-2 text-sm font-medium text-gray-300">Entry</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="shipment in shipments" :key="shipment.shipmentNo" @click="viewShipment(shipment.shipmentNo)" class="hover:bg-[#2A2A2A] cursor-pointer">
              <td class="border-t border-[#333847] px-4 py-2 text-sm text-blue-400">{{ shipment.shipmentNo }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ shipment.referenceNo }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ shipment.commodity }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ shipment.vesselName }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ shipment.voyageFlightNo }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ shipment.mode }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ shipment.containerMode }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ shipment.shipmentTransitStatus }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ shipment.entry }}</td>
            </tr>
          </tbody>
        </table>
      </div>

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
  shipmentNumber: '',
  poNumber: '',
  houseBillNumber: '',
  containerNumber: '',
});

const shipments = ref([
  { shipmentNo: 'SLAXS2404784', referenceNo: '1572800, 1573400, 1574300, 1574600, 1575000', commodity: '', vesselName: 'NYK VEGA', voyageFlightNo: '082E', mode: 'Sea Freight', containerMode: 'Full Container Load', shipmentTransitStatus: 'Booked', entry: '0' },
  { shipmentNo: 'SLAXS2404783', referenceNo: '', commodity: '', vesselName: 'HYUNDAI SHANGHAI', voyageFlightNo: '0145E', mode: 'Sea Freight', containerMode: 'Less than Container Load', shipmentTransitStatus: 'Booked', entry: '0' },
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

const viewShipment = (shipmentNo: string) => {
  router.push(`/ui-design/shipments/${shipmentNo}`);
};

const clearSearch = () => {
  searchParams.value = {
    shipmentNumber: '',
    poNumber: '',
    houseBillNumber: '',
    containerNumber: '',
  };
  console.log('Clearing search');
};
</script>

<style scoped>
/* Add any additional scoped styles here if needed */
</style>
