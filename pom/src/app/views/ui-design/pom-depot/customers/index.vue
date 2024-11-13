<template>
  <div class="customers-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
        Customer Management
      </h2>
      <button 
        @click="createCustomer"
        class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
      >
        Add Customer
      </button>
    </div>

    <!-- Search Filters -->
    <div class="bg-[#23262F] p-4 rounded-lg mb-6">
      <div class="flex justify-start mb-4">
        <span class="text-xs not-italic font-medium leading-4 text-gray-300">SEARCH BY</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="flex flex-col items-start gap-1">
          <label class="block text-sm font-normal text-white mb-1">Customer Name</label>
          <input
            v-model="filters.customerName"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            placeholder="Search by name..."
          />
        </div>
        <div class="flex flex-col items-start gap-1">
          <label class="block text-sm font-normal text-white mb-1">Account Status</label>
          <select
            v-model="filters.status"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          >
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div class="flex flex-col items-start gap-1">
          <label class="block text-sm font-normal text-white mb-1">Sort By</label>
          <select
            v-model="filters.sortBy"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          >
            <option value="name">Name</option>
            <option value="recent">Recent Activity</option>
            <option value="orders">Order Count</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Customer List -->
    <div class="bg-[#23262F] rounded-lg overflow-hidden">
      <table class="w-full">
        <thead>
          <tr>
            <th class="text-left px-4 py-3 text-xs font-medium text-gray-300">CUSTOMER NAME</th>
            <th class="text-left px-4 py-3 text-xs font-medium text-gray-300">CONTACT</th>
            <th class="text-left px-4 py-3 text-xs font-medium text-gray-300">STATUS</th>
            <th class="text-left px-4 py-3 text-xs font-medium text-gray-300">ORDERS</th>
            <th class="text-left px-4 py-3 text-xs font-medium text-gray-300">LAST ORDER</th>
            <th class="text-left px-4 py-3 text-xs font-medium text-gray-300">TOTAL SPENT</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="customer in customers" 
            :key="customer.id"
            @click="viewCustomer(customer.id)"
            class="cursor-pointer hover:bg-[#333847] transition-colors duration-200"
          >
            <td class="border-t border-[#333847] px-4 py-2">
              <div>
                <p class="text-white">{{ customer.name }}</p>
                <p class="text-sm text-gray-400">ID: {{ customer.id }}</p>
              </div>
            </td>
            <td class="border-t border-[#333847] px-4 py-2">
              <div>
                <p class="text-white">{{ customer.email }}</p>
                <p class="text-sm text-gray-400">{{ customer.phone }}</p>
              </div>
            </td>
            <td class="border-t border-[#333847] px-4 py-2">
              <span :class="getStatusClass(customer.status)" class="px-2 py-1 rounded-full text-xs">
                {{ customer.status }}
              </span>
            </td>
            <td class="border-t border-[#333847] px-4 py-2 text-white">{{ customer.orderCount }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-white">{{ customer.lastOrder }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-white">${{ customer.totalSpent.toFixed(2) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="mt-4 flex justify-between items-center">
      <p class="text-sm text-gray-400">Showing 1 to 10 of 100 customers</p>
      <div class="flex gap-2">
        <button class="py-2 px-4 rounded-lg bg-[#333847] text-white hover:bg-[#4A4D5A] transition-colors duration-200">&lt;</button>
        <button class="py-2 px-4 rounded-lg bg-[#333847] text-white hover:bg-[#4A4D5A] transition-colors duration-200">&gt;</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const filters = ref({
  customerName: '',
  status: '',
  sortBy: 'name'
});

const customers = ref([
  {
    id: 'CUST001',
    name: 'Acme Corporation',
    email: 'contact@acme.com',
    phone: '+1 (555) 123-4567',
    status: 'active',
    orderCount: 45,
    lastOrder: '2024-03-20',
    totalSpent: 125000.00
  },
  // Add more sample customers
]);

const getStatusClass = (status: string) => {
  const classes = {
    active: 'bg-green-500/20 text-green-500',
    pending: 'bg-yellow-500/20 text-yellow-500',
    inactive: 'bg-red-500/20 text-red-500'
  };
  return classes[status as keyof typeof classes] || '';
};

const viewCustomer = (id: string) => {
  router.push(`/ui-design/pom-depot/customers/${id}`);
};

const createCustomer = () => {
  // Implement customer creation logic
  console.log('Creating new customer');
};
</script> 