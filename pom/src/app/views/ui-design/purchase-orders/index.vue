<template>
  <div class="purchase-orders-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Purchase Orders</h2>
      <button @click="downloadCSV" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-200">
        Download CSV
      </button>
    </div>

    <div class="bg-[#23262F] p-4 rounded-lg mb-6">
      <div class="flex justify-start mb-4">
        <span class="text-xs not-italic font-medium leading-4 text-gray-300">SEARCH BY</span>
      </div>
      <form @submit.prevent="search" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div class="flex flex-col items-start gap-1 w-full h-auto">
          <label for="carrier" class="block text-sm font-normal text-white mb-1">Carrier</label>
          <input
            id="carrier"
            v-model="searchParams.carrier"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          />
        </div>
        <div class="flex flex-col items-start gap-1 w-full h-auto">
          <label for="customerName" class="block text-sm font-normal text-white mb-1">Customer Name</label>
          <input
            id="customerName"
            v-model="searchParams.customerName"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          />
        </div>
        <div class="flex flex-col items-start gap-1 w-full h-auto">
          <label for="containerNo" class="block text-sm font-normal text-white mb-1">Container No</label>
          <input
            id="containerNo"
            v-model="searchParams.containerNo"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          />
        </div>
        <div class="flex flex-col items-start gap-1 w-full h-auto">
          <label for="masterBillOfLading" class="block text-sm font-normal text-white mb-1">Master Bill of Lading</label>
          <input
            id="masterBillOfLading"
            v-model="searchParams.masterBillOfLading"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          />
        </div>
        <div class="flex flex-col items-start gap-1 w-full h-auto">
          <label for="orderNo" class="block text-sm font-normal text-white mb-1">Order No</label>
          <input
            id="orderNo"
            v-model="searchParams.orderNo"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          />
        </div>
        <div class="flex items-end">
          <button type="submit" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">
            Search
          </button>
        </div>
      </form>
    </div>

    <div class="bg-[#23262F] rounded-lg overflow-hidden">
      <table class="w-full text-left">
        <thead>
          <tr class="bg-[#333847]">
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Order No</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Carrier</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Customer Name</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Order Item Count</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Entry Date</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order.orderNo" @click="viewOrder(order.orderNo)" class="hover:bg-[#2A2A2A] cursor-pointer">
            <td class="border-t border-[#333847] px-4 py-2 text-sm text-blue-400">{{ order.orderNo }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ order.carrier }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ order.customerName }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ order.orderItemCount }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ order.entryDate }}</td>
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
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const searchParams = ref({
  carrier: '',
  customerName: '',
  containerNo: '',
  masterBillOfLading: '',
  orderNo: '',
});

const orders = ref([
  { orderNo: '1069206', carrier: 'OIA', customerName: '', orderItemCount: 10, entryDate: 'Oct 19, 2024 5:29 AM' },
  { orderNo: '1067306', carrier: 'OIA', customerName: '', orderItemCount: 10, entryDate: 'Oct 19, 2024 5:29 AM' },
  { orderNo: '0937606', carrier: 'DHL', customerName: 'AMAZON.COM LLC', orderItemCount: 0, entryDate: 'Oct 17, 2024 5:37 AM' },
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

const viewOrder = (orderNo: string) => {
  router.push(`/ui-design/purchase-orders/${orderNo}`);
};
</script>

<style scoped>
/* Add any additional scoped styles here if needed */
</style>
