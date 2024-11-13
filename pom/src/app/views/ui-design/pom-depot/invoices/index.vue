<template>
  <div class="invoices-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
        Invoice Management
      </h2>
      <button 
        @click="createInvoice"
        class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
      >
        Create Invoice
      </button>
    </div>

    <!-- Search Filters -->
    <div class="bg-[#23262F] p-4 rounded-lg mb-6">
      <div class="flex justify-start mb-4">
        <span class="text-xs not-italic font-medium leading-4 text-gray-300">SEARCH BY</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="flex flex-col items-start gap-1">
          <label class="block text-sm font-normal text-white mb-1">Invoice Number</label>
          <input
            v-model="filters.invoiceNumber"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            placeholder="Search by invoice number..."
          />
        </div>
        <div class="flex flex-col items-start gap-1">
          <label class="block text-sm font-normal text-white mb-1">Customer Name</label>
          <input
            v-model="filters.customerName"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            placeholder="Search by customer..."
          />
        </div>
        <div class="flex flex-col items-start gap-1">
          <label class="block text-sm font-normal text-white mb-1">Status</label>
          <select
            v-model="filters.status"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          >
            <option value="">All Statuses</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>
        <div class="flex flex-col items-start gap-1">
          <label class="block text-sm font-normal text-white mb-1">Date Range</label>
          <input
            type="date"
            v-model="filters.dateRange"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          />
        </div>
      </div>
    </div>

    <!-- Invoice List -->
    <div class="bg-[#23262F] rounded-lg overflow-hidden">
      <table class="w-full">
        <thead>
          <tr>
            <th class="text-left px-4 py-3 text-xs font-medium text-gray-300">INVOICE ID</th>
            <th class="text-left px-4 py-3 text-xs font-medium text-gray-300">CUSTOMER</th>
            <th class="text-left px-4 py-3 text-xs font-medium text-gray-300">DATE ISSUED</th>
            <th class="text-left px-4 py-3 text-xs font-medium text-gray-300">DUE DATE</th>
            <th class="text-left px-4 py-3 text-xs font-medium text-gray-300">STATUS</th>
            <th class="text-left px-4 py-3 text-xs font-medium text-gray-300">AMOUNT</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="invoice in invoices" 
            :key="invoice.id"
            @click="viewInvoice(invoice.id)"
            class="cursor-pointer hover:bg-[#333847] transition-colors duration-200"
          >
            <td class="border-t border-[#333847] px-4 py-2 text-white">{{ invoice.id }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-white">{{ invoice.customer }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-white">{{ invoice.dateIssued }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-white">{{ invoice.dueDate }}</td>
            <td class="border-t border-[#333847] px-4 py-2">
              <span :class="getStatusClass(invoice.status)" class="px-2 py-1 rounded-full text-xs">
                {{ invoice.status }}
              </span>
            </td>
            <td class="border-t border-[#333847] px-4 py-2 text-white">${{ invoice.amount.toFixed(2) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="mt-4 flex justify-between items-center">
      <p class="text-sm text-gray-400">Showing 1 to 10 of 100 invoices</p>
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
  invoiceNumber: '',
  customerName: '',
  status: '',
  dateRange: ''
});

const invoices = ref([
  {
    id: 'INV001',
    customer: 'Acme Corporation',
    dateIssued: '2024-03-20',
    dueDate: '2024-04-19',
    status: 'pending',
    amount: 5000.00
  },
  // Add more sample invoices
]);

const getStatusClass = (status: string) => {
  const classes = {
    paid: 'bg-green-500/20 text-green-500',
    pending: 'bg-yellow-500/20 text-yellow-500',
    overdue: 'bg-red-500/20 text-red-500'
  };
  return classes[status as keyof typeof classes] || '';
};

const viewInvoice = (id: string) => {
  router.push(`/ui-design/pom-depot/invoices/${id}`);
};

const createInvoice = () => {
  // Implement invoice creation logic
  console.log('Creating new invoice');
};
</script> 