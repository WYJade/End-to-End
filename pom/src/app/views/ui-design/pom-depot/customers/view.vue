<template>
  <div class="customer-details-page min-h-screen bg-[#1C1C1E] text-white">
    <header class="bg-[#23262F] p-4 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-white">LiberatedBrands</h1>
        <p class="text-sm text-gray-400">user@liberatedbrands.com</p>
      </div>
      <div class="flex">
        <button @click="editCustomer" class="py-2 px-6 mr-2 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">
          Edit Customer
        </button>
        <button @click="goBack" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">
          Back to Customers
        </button>
      </div>
    </header>

    <main class="p-6">
      <div class="bg-purple-600 rounded-lg p-4 mb-6 flex justify-between items-center">
        <h2 class="text-2xl font-bold text-white">Customer: {{ customerDetails.name }}</h2>
        <span :class="getStatusClass(customerDetails.status)" class="px-3 py-1 rounded-full text-sm">
          {{ customerDetails.status }}
        </span>
      </div>

      <!-- Customer Information -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">CUSTOMER DETAILS</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p class="text-sm text-gray-400 mb-1">Customer ID</p>
            <p class="text-white">{{ customerDetails.id }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Email</p>
            <p class="text-white">{{ customerDetails.email }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Phone</p>
            <p class="text-white">{{ customerDetails.phone }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Address</p>
            <p class="text-white">{{ customerDetails.address }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Account Created</p>
            <p class="text-white">{{ customerDetails.createdDate }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Last Order</p>
            <p class="text-white">{{ customerDetails.lastOrderDate }}</p>
          </div>
        </div>
      </div>

      <!-- Customer Notes -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="flex justify-between items-center mb-4">
          <div class="text-xs not-italic font-medium leading-4 text-gray-300">CUSTOMER NOTES</div>
          <button @click="addNote" class="text-sm text-purple-500 hover:text-purple-400">+ Add Note</button>
        </div>
        <div class="space-y-4">
          <div v-for="note in customerNotes" :key="note.id" class="bg-[#333847] p-4 rounded-lg">
            <div class="flex justify-between items-start mb-2">
              <p class="text-white">{{ note.content }}</p>
              <span class="text-xs text-gray-400">{{ note.date }}</span>
            </div>
            <p class="text-sm text-gray-400">Added by: {{ note.author }}</p>
          </div>
        </div>
      </div>

      <!-- Order History -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">ORDER HISTORY</div>
        <table class="w-full">
          <thead>
            <tr>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">ORDER ID</th>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">DATE</th>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">STATUS</th>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">AMOUNT</th>
            </tr>
          </thead>
          <tbody>
            <tr 
              v-for="order in orderHistory" 
              :key="order.id"
              @click="viewOrder(order.id)"
              class="cursor-pointer hover:bg-[#333847] transition-colors duration-200"
            >
              <td class="border-t border-[#333847] px-4 py-2 text-white">{{ order.id }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-white">{{ order.date }}</td>
              <td class="border-t border-[#333847] px-4 py-2">
                <span :class="getOrderStatusClass(order.status)" class="px-2 py-1 rounded-full text-xs">
                  {{ order.status }}
                </span>
              </td>
              <td class="border-t border-[#333847] px-4 py-2 text-white">${{ order.amount.toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Invoice History -->
      <div class="bg-[#23262F] rounded-lg p-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">INVOICE HISTORY</div>
        <table class="w-full">
          <thead>
            <tr>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">INVOICE ID</th>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">DATE ISSUED</th>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">DUE DATE</th>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">STATUS</th>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">AMOUNT</th>
            </tr>
          </thead>
          <tbody>
            <tr 
              v-for="invoice in invoiceHistory" 
              :key="invoice.id"
              @click="viewInvoice(invoice.id)"
              class="cursor-pointer hover:bg-[#333847] transition-colors duration-200"
            >
              <td class="border-t border-[#333847] px-4 py-2 text-white">{{ invoice.id }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-white">{{ invoice.dateIssued }}</td>
              <td class="border-t border-[#333847] px-4 py-2 text-white">{{ invoice.dueDate }}</td>
              <td class="border-t border-[#333847] px-4 py-2">
                <span :class="getInvoiceStatusClass(invoice.status)" class="px-2 py-1 rounded-full text-xs">
                  {{ invoice.status }}
                </span>
              </td>
              <td class="border-t border-[#333847] px-4 py-2 text-white">${{ invoice.amount.toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const customerDetails = ref({
  id: 'CUST001',
  name: 'Acme Corporation',
  email: 'contact@acme.com',
  phone: '+1 (555) 123-4567',
  address: '123 Business Ave, Suite 100, New York, NY 10001',
  status: 'active',
  createdDate: '2023-01-15',
  lastOrderDate: '2024-03-20'
});

const customerNotes = ref([
  {
    id: 1,
    content: 'High-priority client - Requires same-day response',
    date: '2024-03-15',
    author: 'John Smith'
  },
  // Add more notes
]);

const orderHistory = ref([
  {
    id: 'ORD001',
    date: '2024-03-20',
    status: 'completed',
    amount: 5000.00
  },
  // Add more orders
]);

const invoiceHistory = ref([
  {
    id: 'INV001',
    dateIssued: '2024-03-20',
    dueDate: '2024-04-19',
    status: 'paid',
    amount: 5000.00
  },
  // Add more invoices
]);

const getStatusClass = (status: string) => {
  const classes = {
    active: 'bg-green-500/20 text-green-500',
    pending: 'bg-yellow-500/20 text-yellow-500',
    inactive: 'bg-red-500/20 text-red-500'
  };
  return classes[status as keyof typeof classes] || '';
};

const getOrderStatusClass = (status: string) => {
  const classes = {
    completed: 'bg-green-500/20 text-green-500',
    processing: 'bg-blue-500/20 text-blue-500',
    cancelled: 'bg-red-500/20 text-red-500'
  };
  return classes[status as keyof typeof classes] || '';
};

const getInvoiceStatusClass = (status: string) => {
  const classes = {
    paid: 'bg-green-500/20 text-green-500',
    pending: 'bg-yellow-500/20 text-yellow-500',
    overdue: 'bg-red-500/20 text-red-500'
  };
  return classes[status as keyof typeof classes] || '';
};

const editCustomer = () => {
  // Implement edit functionality
  console.log('Edit customer');
};

const addNote = () => {
  // Implement note adding functionality
  console.log('Add note');
};

const viewOrder = (orderId: string) => {
  router.push(`/ui-design/pom-depot/orders/${orderId}`);
};

const viewInvoice = (invoiceId: string) => {
  router.push(`/ui-design/pom-depot/invoices/${invoiceId}`);
};

const goBack = () => {
  router.push('/ui-design/pom-depot/customers');
};
</script> 