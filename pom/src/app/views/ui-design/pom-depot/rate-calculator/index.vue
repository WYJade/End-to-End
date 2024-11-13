<template>
  <div class="rate-calculator-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
        Rate & Fee Calculator
      </h2>
    </div>

    <!-- Calculator Form -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">RATE CALCULATOR</div>
        <form @submit.prevent="calculateRate" class="space-y-4">
          <div class="flex flex-col items-start gap-1 w-full">
            <label class="block text-sm font-normal text-white mb-1">Parcel Type</label>
            <select
              v-model="calculatorForm.parcelType"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="small">Small Parcel</option>
              <option value="bulk">Bulk Shipment</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1 w-full">
            <label class="block text-sm font-normal text-white mb-1">Carrier</label>
            <select
              v-model="calculatorForm.carrier"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="fedex">FedEx</option>
              <option value="china-overseas">China Overseas</option>
              <option value="ups">UPS</option>
              <option value="dhl">DHL</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1 w-full">
            <label class="block text-sm font-normal text-white mb-1">Shipping Method</label>
            <select
              v-model="calculatorForm.shippingMethod"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="ground">Ground</option>
              <option value="express">Express</option>
              <option value="priority">Priority</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1 w-full">
            <label class="block text-sm font-normal text-white mb-1">Destination</label>
            <input
              v-model="calculatorForm.destination"
              type="text"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              placeholder="Enter destination"
            />
          </div>

          <div class="flex flex-col items-start gap-1 w-full">
            <label class="block text-sm font-normal text-white mb-1">Weight (kg)</label>
            <input
              v-model="calculatorForm.weight"
              type="number"
              step="0.1"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="space-y-2">
            <div class="text-sm font-normal text-white mb-2">Additional Services</div>
            <label class="flex items-center space-x-2">
              <input type="checkbox" v-model="calculatorForm.additionalServices.remoteArea" class="rounded border-gray-300 text-purple-600 focus:ring-purple-500">
              <span class="text-sm text-white">Remote Area Delivery</span>
            </label>
            <label class="flex items-center space-x-2">
              <input type="checkbox" v-model="calculatorForm.additionalServices.oversized" class="rounded border-gray-300 text-purple-600 focus:ring-purple-500">
              <span class="text-sm text-white">Oversized Package</span>
            </label>
            <label class="flex items-center space-x-2">
              <input type="checkbox" v-model="calculatorForm.additionalServices.insurance" class="rounded border-gray-300 text-purple-600 focus:ring-purple-500">
              <span class="text-sm text-white">Shipping Insurance</span>
            </label>
          </div>

          <button type="submit" class="w-full py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200">
            Calculate Rate
          </button>
        </form>
      </div>

      <!-- Rate Breakdown -->
      <div v-if="currentRate" class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">RATE BREAKDOWN</div>
        <div class="space-y-4">
          <div class="flex justify-between items-center border-b border-[#333847] pb-2">
            <span class="text-sm text-gray-400">Base Rate</span>
            <span class="text-white">${{ currentRate.baseRate.toFixed(2) }}</span>
          </div>
          <div v-if="currentRate.additionalFees.length > 0" class="space-y-2">
            <div v-for="(fee, index) in currentRate.additionalFees" :key="index" class="flex justify-between items-center">
              <span class="text-sm text-gray-400">{{ fee.name }}</span>
              <span class="text-white">${{ fee.amount.toFixed(2) }}</span>
            </div>
          </div>
          <div class="flex justify-between items-center border-t border-[#333847] pt-2">
            <span class="text-sm font-medium text-white">Total</span>
            <span class="text-lg font-medium text-white">${{ currentRate.total.toFixed(2) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Calculations -->
    <div class="mt-6 bg-[#23262F] rounded-lg overflow-hidden">
      <div class="p-4">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">RECENT CALCULATIONS</div>
      </div>
      <table class="w-full text-left">
        <thead>
          <tr class="bg-[#333847]">
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Date</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Parcel Type</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Destination</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Carrier</th>
            <th class="px-4 py-2 text-sm font-medium text-gray-300">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="calc in recentCalculations" 
            :key="calc.id"
            @click="viewCalculation(calc.id)"
            class="hover:bg-[#2A2A2A] cursor-pointer"
          >
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ calc.date }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ calc.parcelType }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ calc.destination }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm">{{ calc.carrier }}</td>
            <td class="border-t border-[#333847] px-4 py-2 text-sm text-blue-400">${{ calc.total.toFixed(2) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const calculatorForm = ref({
  parcelType: 'small',
  carrier: '',
  shippingMethod: '',
  destination: '',
  weight: 0,
  additionalServices: {
    remoteArea: false,
    oversized: false,
    insurance: false
  }
});

const currentRate = ref<{
  baseRate: number;
  additionalFees: Array<{ name: string; amount: number }>;
  total: number;
} | null>(null);

const recentCalculations = ref([
  {
    id: '1',
    date: '2024-03-20',
    parcelType: 'Small Parcel',
    destination: 'New York, USA',
    carrier: 'FedEx',
    total: 45.99
  },
  {
    id: '2',
    date: '2024-03-19',
    parcelType: 'Bulk Shipment',
    destination: 'London, UK',
    carrier: 'DHL',
    total: 235.50
  }
]);

const calculateRate = () => {
  // Simulate rate calculation
  const baseRate = calculatorForm.value.weight * 10;
  const additionalFees = [];
  
  if (calculatorForm.value.additionalServices.remoteArea) {
    additionalFees.push({ name: 'Remote Area Fee', amount: 15 });
  }
  if (calculatorForm.value.additionalServices.oversized) {
    additionalFees.push({ name: 'Oversized Package Fee', amount: 25 });
  }
  if (calculatorForm.value.additionalServices.insurance) {
    additionalFees.push({ name: 'Insurance', amount: 10 });
  }

  const total = baseRate + additionalFees.reduce((sum, fee) => sum + fee.amount, 0);

  currentRate.value = {
    baseRate,
    additionalFees,
    total
  };

  // Add to recent calculations
  const newCalculation = {
    id: Date.now().toString(),
    date: new Date().toISOString().split('T')[0],
    parcelType: calculatorForm.value.parcelType === 'small' ? 'Small Parcel' : 'Bulk Shipment',
    destination: calculatorForm.value.destination,
    carrier: calculatorForm.value.carrier,
    total
  };

  recentCalculations.value.unshift(newCalculation);
};

const viewCalculation = (id: string) => {
  router.push(`/ui-design/pom-depot/rate-calculator/${id}`);
};
</script> 