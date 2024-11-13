<template>
  <div class="invoice-details-page min-h-screen bg-[#1C1C1E] text-white">
    <header class="bg-[#23262F] p-4 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-white">LiberatedBrands</h1>
        <p class="text-sm text-gray-400">user@liberatedbrands.com</p>
      </div>
      <div class="flex">
        <button @click="downloadInvoice" class="py-2 px-6 mr-2 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">
          Download PDF
        </button>
        <button @click="goBack" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">
          Back to Invoices
        </button>
      </div>
    </header>

    <main class="p-6">
      <div class="bg-purple-600 rounded-lg p-4 mb-6 flex justify-between items-center">
        <h2 class="text-2xl font-bold text-white">Invoice: {{ $route.params.id }}</h2>
        <span :class="getStatusClass(invoiceDetails.status)" class="px-3 py-1 rounded-full text-sm">
          {{ invoiceDetails.status }}
        </span>
      </div>

      <!-- Invoice Information -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">INVOICE DETAILS</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p class="text-sm text-gray-400 mb-1">Customer</p>
            <p class="text-white">{{ invoiceDetails.customer }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Date Issued</p>
            <p class="text-white">{{ invoiceDetails.dateIssued }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Due Date</p>
            <p class="text-white">{{ invoiceDetails.dueDate }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Order Reference</p>
            <p class="text-white">{{ invoiceDetails.orderRef }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Payment Terms</p>
            <p class="text-white">{{ invoiceDetails.paymentTerms }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Payment Method</p>
            <p class="text-white">{{ invoiceDetails.paymentMethod }}</p>
          </div>
        </div>
      </div>

      <!-- Line Items -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">LINE ITEMS</div>
        <table class="w-full">
          <thead>
            <tr>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">DESCRIPTION</th>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">QUANTITY</th>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">UNIT PRICE</th>
              <th class="text-left px-4 py-2 text-xs font-medium text-gray-300">AMOUNT</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in invoiceDetails.lineItems" :key="index" class="border-t border-[#333847]">
              <td class="px-4 py-2 text-white">{{ item.description }}</td>
              <td class="px-4 py-2 text-white">{{ item.quantity }}</td>
              <td class="px-4 py-2 text-white">${{ item.unitPrice.toFixed(2) }}</td>
              <td class="px-4 py-2 text-white">${{ (item.quantity * item.unitPrice).toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
        <div class="mt-4 border-t border-[#333847] pt-4">
          <div class="flex justify-end">
            <div class="w-1/3">
              <div class="flex justify-between mb-2">
                <span class="text-gray-400">Subtotal:</span>
                <span class="text-white">${{ invoiceDetails.subtotal.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between mb-2">
                <span class="text-gray-400">Tax ({{ invoiceDetails.taxRate }}%):</span>
                <span class="text-white">${{ invoiceDetails.tax.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between font-bold">
                <span class="text-gray-400">Total:</span>
                <span class="text-white">${{ invoiceDetails.total.toFixed(2) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Payment History -->
      <div class="bg-[#23262F] rounded-lg p-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">PAYMENT HISTORY</div>
        <div class="space-y-4">
          <div v-for="(payment, index) in paymentHistory" :key="index" class="flex justify-between items-center p-4 bg-[#333847] rounded-lg">
            <div>
              <p class="text-white">{{ payment.description }}</p>
              <p class="text-sm text-gray-400">Transaction ID: {{ payment.transactionId }}</p>
            </div>
            <div class="text-right">
              <p class="text-white">${{ payment.amount.toFixed(2) }}</p>
              <p class="text-sm text-gray-400">{{ payment.date }}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const invoiceDetails = ref({
  customer: 'Acme Corporation',
  dateIssued: '2024-03-20',
  dueDate: '2024-04-19',
  orderRef: 'ORD-2024-0123',
  status: 'pending',
  paymentTerms: 'Net 30',
  paymentMethod: 'Bank Transfer',
  lineItems: [
    {
      description: 'Product A',
      quantity: 5,
      unitPrice: 100.00
    },
    {
      description: 'Product B',
      quantity: 3,
      unitPrice: 150.00
    }
  ],
  subtotal: 950.00,
  taxRate: 10,
  tax: 95.00,
  total: 1045.00
});

const paymentHistory = ref([
  {
    description: 'Partial Payment',
    transactionId: 'TXN-001',
    amount: 500.00,
    date: '2024-03-25'
  },
  {
    description: 'Initial Deposit',
    transactionId: 'TXN-002',
    amount: 200.00,
    date: '2024-03-20'
  }
]);

const getStatusClass = (status: string) => {
  const classes = {
    paid: 'bg-green-500/20 text-green-500',
    pending: 'bg-yellow-500/20 text-yellow-500',
    overdue: 'bg-red-500/20 text-red-500'
  };
  return classes[status as keyof typeof classes] || '';
};

const downloadInvoice = () => {
  // Implement PDF download functionality
  console.log('Downloading invoice PDF...');
};

const goBack = () => {
  router.push('/ui-design/pom-depot/invoices');
};
</script> 