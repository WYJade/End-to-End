<template>
  <div class="create-order-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Create New Order</h2>
    </div>

    <form @submit.prevent="submitOrder" class="space-y-6">
      <!-- Customer Details -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">CUSTOMER DETAILS</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Customer Name</label>
            <input
              v-model="orderForm.customerName"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              required
            />
          </div>
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Contact Email</label>
            <input
              v-model="orderForm.contactEmail"
              type="email"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              required
            />
          </div>
        </div>
      </div>

      <!-- Shipment Details -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">SHIPMENT DETAILS</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Shipment Type</label>
            <select
              v-model="orderForm.shipmentType"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              required
            >
              <option value="bulk">Bulk</option>
              <option value="small_parcel">Small Parcel</option>
            </select>
          </div>
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Carrier</label>
            <select
              v-model="orderForm.carrier"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              required
            >
              <option value="fedex">FedEx</option>
              <option value="ups">UPS</option>
              <option value="dhl">DHL</option>
            </select>
          </div>
        </div>

        <div v-if="orderForm.shipmentType === 'small_parcel'" class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Length (cm)</label>
            <input
              v-model="orderForm.dimensions.length"
              type="number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Width (cm)</label>
            <input
              v-model="orderForm.dimensions.width"
              type="number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Height (cm)</label>
            <input
              v-model="orderForm.dimensions.height"
              type="number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Additional Details -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">ADDITIONAL DETAILS</div>
        <div class="flex flex-col items-start gap-1">
          <label class="block text-sm font-normal text-white mb-1">Notes</label>
          <textarea
            v-model="orderForm.notes"
            rows="4"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 text-white border-0"
          ></textarea>
        </div>
      </div>

      <!-- Submit Button -->
      <div class="flex justify-end space-x-4">
        <button
          type="button"
          @click="cancel"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
        >
          Create Order
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const orderForm = ref({
  customerName: '',
  contactEmail: '',
  shipmentType: '',
  carrier: '',
  dimensions: {
    length: '',
    width: '',
    height: ''
  },
  notes: ''
});

const submitOrder = () => {
  console.log('Form submitted:', orderForm.value);
  // Implement order creation logic here
  router.push('/ui-design/pom-depot/orders');
};

const cancel = () => {
  router.push('/ui-design/pom-depot/orders');
};
</script> 