<template>
  <div class="view-order-page min-h-screen bg-[#1C1C1E] text-white">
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
        <h2 class="text-2xl font-bold text-white">Order: {{ $route.params.id }}</h2>
      </div>
      
      <!-- Order Progress -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="flex mb-4">
          <div class="w-1/4 bg-blue-600 text-white p-4 rounded-l-lg">
            Order Received
          </div>
          <div class="w-1/4 bg-[#333847] text-gray-300 p-4">
            Processing
          </div>
          <div class="w-1/4 bg-[#333847] text-gray-300 p-4">
            Shipped
          </div>
          <div class="w-1/4 bg-[#333847] text-gray-300 p-4 rounded-r-lg">
            Delivered
          </div>
        </div>
        <div class="grid grid-cols-4 gap-4">
          <div>
            <p class="text-sm text-gray-400">Customer</p>
            <p>{{ orderDetails.customer }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400">Order Due Date</p>
            <p>{{ orderDetails.dueDate }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400">Order Value</p>
            <p>${{ orderDetails.value }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400">Order Type</p>
            <p>{{ orderDetails.type }}</p>
          </div>
        </div>
      </div>

      <!-- Order Details -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-2">ORDER DETAILS</div>
        <div class="grid grid-cols-2 gap-6">
          <div>
            <div class="mb-4">
              <p class="text-sm text-gray-400">Order Status</p>
              <p>{{ orderDetails.status }}</p>
            </div>
            <div class="mb-4">
              <p class="text-sm text-gray-400">Carrier</p>
              <p>{{ orderDetails.carrier }}</p>
            </div>
            <div class="mb-4">
              <p class="text-sm text-gray-400">Shipping Method</p>
              <p>{{ orderDetails.shippingMethod }}</p>
            </div>
          </div>
          <div>
            <div class="mb-4">
              <p class="text-sm text-gray-400">Tracking Number</p>
              <p>{{ orderDetails.trackingNumber }}</p>
            </div>
            <div class="mb-4">
              <p class="text-sm text-gray-400">Notes</p>
              <p class="text-sm">{{ orderDetails.notes }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Timeline -->
      <div class="bg-[#23262F] rounded-lg p-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">ORDER TIMELINE</div>
        <div class="space-y-4">
          <div v-for="(event, index) in orderTimeline" :key="index" class="flex items-start">
            <div class="w-2 h-2 mt-2 rounded-full bg-blue-600 mr-4"></div>
            <div>
              <p class="text-sm">{{ event.description }}</p>
              <p class="text-xs text-gray-400">{{ event.timestamp }}</p>
            </div>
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

const orderDetails = ref({
  customer: 'Acme Corp',
  dueDate: 'Mar 25, 2024',
  value: '4,579.76',
  type: 'B2B',
  status: 'Processing',
  carrier: 'FedEx',
  shippingMethod: 'Ground',
  trackingNumber: 'FDX123456789',
  notes: 'Priority handling requested. Delivery instructions: Please deliver to loading dock.',
});

const orderTimeline = ref([
  {
    description: 'Order delivered to customer',
    timestamp: 'Mar 24, 2024 2:15 PM'
  },
  {
    description: 'Order out for delivery',
    timestamp: 'Mar 24, 2024 8:30 AM'
  },
  {
    description: 'Order arrived at local facility',
    timestamp: 'Mar 23, 2024 11:45 PM'
  },
  {
    description: 'Order departed shipping facility',
    timestamp: 'Mar 22, 2024 3:20 PM'
  },
  {
    description: 'Order processed',
    timestamp: 'Mar 21, 2024 10:15 AM'
  },
  {
    description: 'Order received',
    timestamp: 'Mar 20, 2024 9:00 AM'
  }
]);

onMounted(() => {
  // Fetch order details using route.params.id
  console.log('Order ID:', route.params.id);
  // Implement API call to fetch order details
});
</script> 