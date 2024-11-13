<template>
  <div class="rate-details-page min-h-screen bg-[#1C1C1E] text-white">
    <header class="bg-[#23262F] p-4 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-white">LiberatedBrands</h1>
        <p class="text-sm text-gray-400">user@liberatedbrands.com</p>
      </div>
      <div class="flex">
        <button @click="recalculate" class="py-2 px-6 mr-2 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200">
          Recalculate
        </button>
        <button @click="goBack" class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">
          Back to Calculator
        </button>
      </div>
    </header>

    <main class="p-6">
      <div class="bg-purple-600 rounded-lg p-4 mb-6 flex justify-between items-center">
        <h2 class="text-2xl font-bold text-white">Rate Calculation: {{ $route.params.id }}</h2>
      </div>

      <!-- Shipment Details -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">SHIPMENT DETAILS</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p class="text-sm text-gray-400 mb-1">Parcel Type</p>
            <p class="text-white">{{ calculationDetails.parcelType }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Destination</p>
            <p class="text-white">{{ calculationDetails.destination }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Carrier</p>
            <p class="text-white">{{ calculationDetails.carrier }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Shipping Method</p>
            <p class="text-white">{{ calculationDetails.shippingMethod }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Weight</p>
            <p class="text-white">{{ calculationDetails.weight }} kg</p>
          </div>
          <div>
            <p class="text-sm text-gray-400 mb-1">Calculation Date</p>
            <p class="text-white">{{ calculationDetails.date }}</p>
          </div>
        </div>
      </div>

      <!-- Rate Breakdown -->
      <div class="bg-[#23262F] rounded-lg p-6 mb-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">RATE BREAKDOWN</div>
        <div class="space-y-4">
          <div class="flex justify-between items-center border-b border-[#333847] pb-4">
            <p class="text-sm text-gray-400">Base Rate</p>
            <p class="text-white">${{ calculationDetails.baseRate.toFixed(2) }}</p>
          </div>
          <div v-for="fee in calculationDetails.additionalFees" :key="fee.name" class="flex justify-between items-center border-b border-[#333847] pb-4">
            <p class="text-sm text-gray-400">{{ fee.name }}</p>
            <p class="text-white">${{ fee.amount.toFixed(2) }}</p>
          </div>
          <div class="flex justify-between items-center pt-4">
            <p class="text-lg font-bold text-white">Total</p>
            <p class="text-lg font-bold text-white">${{ calculationDetails.total.toFixed(2) }}</p>
          </div>
        </div>
      </div>

      <!-- Additional Services -->
      <div class="bg-[#23262F] rounded-lg p-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">ADDITIONAL SERVICES</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div v-for="service in calculationDetails.additionalServices" :key="service.name" class="flex items-center">
            <span class="material-icons-outlined text-green-500 mr-2">check_circle</span>
            <span class="text-white">{{ service.name }}</span>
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

const calculationDetails = ref({
  parcelType: 'Bulk Shipment',
  destination: 'New York, USA',
  carrier: 'FedEx',
  shippingMethod: 'Express',
  weight: 25.5,
  date: '2024-03-20',
  baseRate: 255.00,
  additionalFees: [
    { name: 'Remote Area Fee', amount: 15.00 },
    { name: 'Insurance', amount: 25.00 },
    { name: 'Fuel Surcharge', amount: 12.50 }
  ],
  total: 307.50,
  additionalServices: [
    { name: 'Insurance Coverage' },
    { name: 'Remote Area Delivery' },
    { name: 'Tracking Service' }
  ]
});

const recalculate = () => {
  // Implement recalculation logic
  console.log('Recalculating rates');
};

const goBack = () => {
  router.push('/ui-design/pom-depot/rate-calculator');
};
</script> 