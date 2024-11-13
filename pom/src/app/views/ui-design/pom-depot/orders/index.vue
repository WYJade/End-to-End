<template>
  <div class="orders-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Order Management</h2>
      <button 
        @click="createOrder"
        class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
      >
        Create Order
      </button>
    </div>

    <!-- Search Filters -->
    <div class="bg-[#23262F] p-4 rounded-lg mb-6">
      <div class="flex justify-start mb-4">
        <span class="text-xs not-italic font-medium leading-4 text-gray-300">SEARCH BY</span>
      </div>
      <form @submit.prevent="search" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="flex flex-col items-start gap-1 w-full h-auto">
          <label for="orderNumber" class="block text-sm font-normal text-white mb-1">Order Number</label>
          <input
            id="orderNumber"
            v-model="searchParams.orderNumber"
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
          <label for="status" class="block text-sm font-normal text-white mb-1">Status</label>
          <select
            id="status"
            v-model="searchParams.status"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
          </select>
        </div>
        <div class="flex flex-col items-start gap-1 w-full h-auto">
          <label for="carrier" class="block text-sm font-normal text-white mb-1">Carrier</label>
          <select
            id="carrier"
            v-model="searchParams.carrier"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          >
            <option value="">All Carriers</option>
            <option value="fedex">FedEx</option>
            <option value="ups">UPS</option>
            <option value="dhl">DHL</option>
          </select>
        </div>
        <div class="flex items-end">
          <button type="submit" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">
            Search
          </button>
        </div>
      </form>
    </div>

    <!-- Orders Table -->
    <div class="bg-[#23262F] rounded-lg overflow-hidden">
      <table class="w-full text-left">
        <thead>
          <tr class="bg-[#333847]">
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Order No</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Customer</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Type</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Status</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Carrier</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Created Date</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="order in orders" 
            :key="order.orderNo" 
            @click="viewOrder(order.orderNo)"
            class="hover:bg-[#2A2A2A] cursor-pointer"
          >
            <td class="border-t border-[#333847] px-4 py-2 text-sm text-blue-400">{{ order.orderNo }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ order.customer }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ order.type }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">
              <span 
                :class="getStatusClass(order.status)"
                class="px-2 py-1 rounded-full text-xs"
              >
                {{ order.status }}
              </span>
            </td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ order.carrier }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ order.createdDate }}</td>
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
  orderNumber: '',
  customerName: '',
  status: '',
  carrier: '',
});

const orders = ref([
  {
    orderNo: 'ORD-001',
    customer: 'Acme Corp',
    type: 'B2B',
    status: 'pending',
    carrier: 'FedEx',
    createdDate: '2024-03-20'
  },
  {
    orderNo: 'ORD-002',
    customer: 'John Doe',
    type: 'B2C',
    status: 'processing',
    carrier: 'UPS',
    createdDate: '2024-03-19'
  },
  // Add more sample orders as needed
]);

const getStatusClass = (status: string) => {
  const classes = {
    pending: 'bg-yellow-500/20 text-yellow-500',
    processing: 'bg-blue-500/20 text-blue-500',
    shipped: 'bg-purple-500/20 text-purple-500',
    delivered: 'bg-green-500/20 text-green-500'
  };
  return classes[status as keyof typeof classes] || '';
};

const search = () => {
  console.log('Searching with params:', searchParams.value);
  // Implement search logic here
};

const createOrder = () => {
  router.push('/ui-design/pom-depot/orders/create');
};

const viewOrder = (orderNo: string) => {
  router.push(`/ui-design/pom-depot/orders/${orderNo}`);
};
</script> 