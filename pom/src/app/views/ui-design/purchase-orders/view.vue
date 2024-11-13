<template>
  <div class="view-purchase-order-page min-h-screen bg-[#1C1C1E] text-white">
    <header class="bg-[#23262F] p-4 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-white">LiberatedBrands</h1>
        <p class="text-sm text-gray-400">user@liberatedbrands.com</p>
      </div>
      <div class="flex">
        <button class="py-2 px-6 mr-2 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">EDIT</button>
        <button class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">ORDER FULFILLER</button>
      </div>
    </header>

    <main class="p-6">
      <div class="bg-purple-600 rounded-lg p-4 mb-6 flex justify-between items-center">
        <h2 class="text-2xl font-bold text-white">Purchase Order: {{ $route.params.id }}</h2>
      </div>
      
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-2">DETAILS</div>
        <div class="w-full h-1 bg-blue-600 rounded-full"></div>
      </div>

      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="flex mb-4">
          <div class="w-1/4 bg-blue-600 text-white p-4 rounded-l-lg">
            Purchase Order Received
          </div>
          <div class="w-1/4 bg-[#333847] text-gray-300 p-4">
            Purchase Order Approved
          </div>
          <div class="w-1/4 bg-[#333847] text-gray-300 p-4">
            Order in Progress
          </div>
          <div class="w-1/4 bg-[#333847] text-gray-300 p-4 rounded-r-lg">
            Order Completed
          </div>
        </div>
        <div class="grid grid-cols-4 gap-4">
          <div>
            <p class="text-sm text-gray-400">Shipper Contract</p>
            <p>DONGYANG YILONG GARMENTS CO LTD</p>
          </div>
          <div>
            <p class="text-sm text-gray-400">Order Due Date</p>
            <p>Nov 04, 2024</p>
          </div>
          <div>
            <p class="text-sm text-gray-400">Order Value</p>
            <p>$4,579.76</p>
          </div>
          <div>
            <p class="text-sm text-gray-400">Buyer Contract</p>
            <p>JOSH_ADRIAN</p>
          </div>
        </div>
      </div>

      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <h3 class="text-xl font-semibold mb-4">PO Financial</h3>
        <div class="flex mb-4">
          <div class="w-1/5 bg-blue-600 text-white p-2 text-center">PO Financial</div>
          <div class="w-1/5 bg-[#333847] text-gray-300 p-2 text-center">PO Negotiation</div>
          <div class="w-1/5 bg-[#333847] text-gray-300 p-2 text-center">PO Pre-Departure</div>
          <div class="w-1/5 bg-[#333847] text-gray-300 p-2 text-center">PO Post-Arrival</div>
          <div class="w-1/5 bg-[#333847] text-gray-300 p-2 text-center">PO Delivery</div>
        </div>
        <div class="grid grid-cols-5 gap-4">
          <div v-for="(status, index) in poFinancialStatus" :key="index" class="flex items-center">
            <input 
              type="checkbox" 
              :id="status" 
              :value="status" 
              v-model="checkedStatus" 
              class="form-checkbox h-5 w-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
            >
            <label :for="status" class="ml-2 text-sm">{{ status }}</label>
          </div>
        </div>
      </div>

      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <h3 class="text-xl font-semibold mb-4">Order Details</h3>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <h4 class="font-semibold mb-2">Purchase Order</h4>
            <div v-for="(value, key) in orderDetails.purchaseOrder" :key="key" class="mb-2">
              <p class="text-sm text-gray-400">{{ key }}</p>
              <p>{{ value }}</p>
            </div>
          </div>
          <div>
            <h4 class="font-semibold mb-2">Item Pictures</h4>
            <p>{{ orderDetails.itemPictures }}</p>
          </div>
        </div>
      </div>

      <div class="bg-[#23262F] rounded-lg p-6">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-semibold">Order Items Details</h3>
          <button class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-200">Download CSV</button>
        </div>
        <table class="w-full">
          <thead>
            <tr class="text-left text-gray-400">
              <th class="py-2">Sequence No</th>
              <th class="py-2">Line No</th>
              <th class="py-2">Description</th>
              <th class="py-2">Product Identifier</th>
              <th class="py-2">Style No</th>
              <th class="py-2">Quantity</th>
              <th class="py-2">Unit Price</th>
              <th class="py-2">Assist</th>
              <th class="py-2">Deduction</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in orderItems" :key="item.sequenceNo" class="border-t border-[#333847]">
              <td class="py-2">{{ item.sequenceNo }}</td>
              <td class="py-2">{{ item.lineNo }}</td>
              <td class="py-2 text-blue-400">{{ item.description }}</td>
              <td class="py-2">{{ item.productIdentifier }}</td>
              <td class="py-2">{{ item.styleNo }}</td>
              <td class="py-2">{{ item.quantity }}</td>
              <td class="py-2">{{ item.unitPrice }}</td>
              <td class="py-2">{{ item.assist }}</td>
              <td class="py-2">{{ item.deduction }}</td>
            </tr>
          </tbody>
        </table>
        <div class="mt-4 flex justify-between items-center">
          <p class="text-sm text-gray-400">1 to 10 of 10</p>
          <div class="flex">
            <button class="bg-[#333847] text-white px-3 py-1 rounded-md mr-2 hover:bg-[#4A4D5A] transition-colors duration-200">&lt;&lt;</button>
            <button class="bg-[#333847] text-white px-3 py-1 rounded-md mr-2 hover:bg-[#4A4D5A] transition-colors duration-200">&lt;</button>
            <span class="text-white mr-2">Page 1 of 1</span>
            <button class="bg-[#333847] text-white px-3 py-1 rounded-md mr-2 hover:bg-[#4A4D5A] transition-colors duration-200">&gt;</button>
            <button class="bg-[#333847] text-white px-3 py-1 rounded-md hover:bg-[#4A4D5A] transition-colors duration-200">&gt;&gt;</button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

const poFinancialStatus = [
  'Invoice Sent', 'Invoice Received', 'Payment Processing', 'Payment Received', 'PO Acknowledged',
  'PO Negotiation', 'PO Confirmed', 'PO Ready to Ship', 'Booking to Carrier', 'Booking Confirmed',
  'PO Loaded', 'PO Ready to Depart', 'Confirm On Board', 'PO Arrived Port', 'PO Customs Clear',
  'PO Dispatched', 'PO Picked Up', 'PO Arrived Hub', 'PO Delivered', 'PO Received', 'PO Inventoried'
];

const checkedStatus = ref([]);

const orderDetails = ref({
  purchaseOrder: {
    orderStatus: 'Active Order',
    requiredDeliveryDate: 'Nov 04, 2024',
    carrier: 'OIA',
    shippingMethod: 'SEA',
    progress: '0/10 Lines Booked',
    totalRequested: '$4,579.76',
    notesFromBuyer: 'H BBG HO24 MENS BUY# 3 DTC - AB 5/13 DISTRO FROM PO# 1069200 - AB 5/23 (distro due to greige delay) Updated Price (roller screen upcharge) - AB 6/14 Handover Date Approved - AB 9/25',
    masterBillOfLading: 'ONEYSH4YSF094800',
    containerNo: 'DRYU6011896'
  },
  itemPictures: 'No product images available',
});

const orderItems = ref([
  { sequenceNo: 1, lineNo: '0020', description: 'SUNDAYS PRO', productIdentifier: '196329954772', styleNo: 'ABYES00455', quantity: 27, unitPrice: '$8.74', assist: '$0.00', deduction: '$0.00' },
  { sequenceNo: 2, lineNo: '0020', description: 'SUNDAYS PRO', productIdentifier: '196329954789', styleNo: 'ABYES00455', quantity: 25, unitPrice: '$8.74', assist: '$0.00', deduction: '$0.00' },
  { sequenceNo: 3, lineNo: '0020', description: 'SUNDAYS PRO', productIdentifier: '196329954796', styleNo: 'ABYES00455', quantity: 48, unitPrice: '$8.74', assist: '$0.00', deduction: '$0.00' },
  { sequenceNo: 4, lineNo: '0020', description: 'SUNDAYS PRO', productIdentifier: '196329954802', styleNo: 'ABYES00455', quantity: 42, unitPrice: '$8.74', assist: '$0.00', deduction: '$0.00' },
  { sequenceNo: 5, lineNo: '0020', description: 'SUNDAYS PRO', productIdentifier: '196329954819', styleNo: 'ABYES00455', quantity: 85, unitPrice: '$8.74', assist: '$0.00', deduction: '$0.00' },
  { sequenceNo: 6, lineNo: '0020', description: 'SUNDAYS PRO', productIdentifier: '196329954826', styleNo: 'ABYES00455', quantity: 62, unitPrice: '$8.74', assist: '$0.00', deduction: '$0.00' },
  { sequenceNo: 7, lineNo: '0020', description: 'SUNDAYS PRO', productIdentifier: '196329954833', styleNo: 'ABYES00455', quantity: 89, unitPrice: '$8.74', assist: '$0.00', deduction: '$0.00' },
  { sequenceNo: 8, lineNo: '0020', description: 'SUNDAYS PRO', productIdentifier: '196329954840', styleNo: 'ABYES00455', quantity: 82, unitPrice: '$8.74', assist: '$0.00', deduction: '$0.00' },
  { sequenceNo: 9, lineNo: '0020', description: 'SUNDAYS PRO', productIdentifier: '196329954857', styleNo: 'ABYES00455', quantity: 40, unitPrice: '$8.74', assist: '$0.00', deduction: '$0.00' },
  { sequenceNo: 10, lineNo: '0020', description: 'SUNDAYS PRO', productIdentifier: '196329954864', styleNo: 'ABYES00455', quantity: 24, unitPrice: '$8.74', assist: '$0.00', deduction: '$0.00' },
]);

onMounted(() => {
  console.log('Fetching order details for:', route.params.id);
  // In a real application, you would fetch the order details here
});
</script>

<style scoped>
.form-checkbox {
  appearance: none;
  -webkit-appearance: none;
  border: 2px solid #4a5568;
  border-radius: 0.25rem;
  width: 1.25rem;
  height: 1.25rem;
  display: inline-block;
  position: relative;
  cursor: pointer;
  background-color: transparent;
}

.form-checkbox:checked {
  background-color: #9F7AEA;
  border-color: #9F7AEA;
}

.form-checkbox:checked::after {
  content: '';
  position: absolute;
  left: 4px;
  top: 1px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.form-checkbox:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(159, 122, 234, 0.5);
}
</style>
