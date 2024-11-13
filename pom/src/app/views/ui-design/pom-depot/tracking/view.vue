<template>
  <div class="tracking-details-page min-h-screen bg-[#1C1C1E] text-white">
    <header class="bg-[#23262F] p-4 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-white">LiberatedBrands</h1>
        <p class="text-sm text-gray-400">user@liberatedbrands.com</p>
      </div>
      <div class="flex">
        <button @click="goBack" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">
          Back to Tracking
        </button>
      </div>
    </header>

    <main class="p-6">
      <div class="bg-purple-600 rounded-lg p-4 mb-6 flex justify-between items-center">
        <h2 class="text-2xl font-bold text-white">Tracking Number: {{ $route.params.id }}</h2>
        <span :class="['px-3 py-1 rounded-full text-sm', getStatusClass(shipmentDetails.status)]">
          {{ shipmentDetails.status }}
        </span>
      </div>

      <!-- Shipment Details -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">SHIPMENT DETAILS</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p class="text-sm text-gray-400 mb-1">Carrier</p>
            <p class="text-white">{{ shipmentDetails.carrier }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Service Type</p>
            <p class="text-white">{{ shipmentDetails.serviceType }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Expected Delivery</p>
            <p class="text-white">{{ shipmentDetails.expectedDelivery }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Origin</p>
            <p class="text-white">{{ shipmentDetails.origin }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Destination</p>
            <p class="text-white">{{ shipmentDetails.destination }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Order Reference</p>
            <p class="text-white">{{ shipmentDetails.orderRef }}</p>
          </div>
        </div>
      </div>

      <!-- Tracking Timeline -->
      <div class="bg-[#23262F] rounded-lg p-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">TRACKING HISTORY</div>
        <div class="space-y-6">
          <div v-for="(event, index) in trackingHistory" :key="index" class="flex">
            <div class="flex-none w-4">
              <div class="w-4 h-4 rounded-full bg-purple-600"></div>
              <div v-if="index !== trackingHistory.length - 1" class="w-0.5 h-full bg-[#333847] ml-2"></div>
            </div>
            <div class="ml-4">
              <p class="text-white font-medium">{{ event.status }}</p>
              <p class="text-sm text-gray-400">{{ event.location }}</p>
              <p class="text-xs text-gray-500">{{ event.timestamp }}</p>
              <p v-if="event.details" class="text-sm text-gray-300 mt-1">{{ event.details }}</p>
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

const shipmentDetails = ref({
  carrier: 'FedEx',
  serviceType: 'Express',
  status: 'In Transit',
  expectedDelivery: 'Mar 25, 2024',
  origin: 'Los Angeles, CA',
  destination: 'New York, NY',
  orderRef: 'ORD-2024-0123'
});

const trackingHistory = ref([
  {
    status: 'Package in transit',
    location: 'Chicago, IL',
    timestamp: 'Mar 24, 2024 15:30',
    details: 'Package arrived at sorting facility'
  },
  {
    status: 'Package departed',
    location: 'Denver, CO',
    timestamp: 'Mar 24, 2024 08:45',
    details: 'Package has left the facility'
  },
  {
    status: 'Package processed',
    location: 'Los Angeles, CA',
    timestamp: 'Mar 23, 2024 14:20',
    details: 'Package has been processed for delivery'
  },
  {
    status: 'Package received',
    location: 'Los Angeles, CA',
    timestamp: 'Mar 23, 2024 09:00',
    details: 'Shipment picked up by carrier'
  }
]);

const getStatusClass = (status: string) => {
  const classes = {
    'In Transit': 'bg-blue-500/20 text-blue-500',
    'Delivered': 'bg-green-500/20 text-green-500',
    'Delayed': 'bg-red-500/20 text-red-500',
    'Out for Delivery': 'bg-purple-500/20 text-purple-500'
  };
  return classes[status as keyof typeof classes] || '';
};

const goBack = () => {
  router.push('/ui-design/pom-depot/tracking');
};
</script> 