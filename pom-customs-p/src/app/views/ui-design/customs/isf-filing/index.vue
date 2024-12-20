<template>
  <div class="create-isf-filing-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
        Create ISF Filing
      </h2>
    </div>

    <form @submit.prevent="submitForm" class="space-y-6">
      <!-- Initial Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">INITIAL INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Submission Type<span class="text-red-500">*</span></label>
            <select
              v-model="form.submissionType"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Type</option>
              <option value="1">1 - Initial</option>
              <option value="2">2 - Amendment</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Shipment Type Code<span class="text-red-500">*</span></label>
            <select
              v-model="form.shipmentTypeCode"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Type</option>
              <option value="01">01 - Standard</option>
              <option value="02">02 - Immediate Export</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Action Code<span class="text-red-500">*</span></label>
            <select
              v-model="form.actionCode"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Action</option>
              <option value="A">A - Add</option>
              <option value="D">D - Delete</option>
              <option value="R">R - Replace</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Mode of Transport<span class="text-red-500">*</span></label>
            <select
              v-model="form.mot"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Mode</option>
              <option value="10">10 - Vessel Non-Container</option>
              <option value="11">11 - Vessel Container</option>
              <option value="20">20 - Rail</option>
              <option value="30">30 - Truck</option>
              <option value="40">40 - Air</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Reference Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.referenceNumber"
              required
              placeholder="Enter Reference Number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Importer Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.importerNumber"
              required
              placeholder="XX-XXXXXXXXX"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Bill Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">BILL INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Master Bill Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.masterBillNumber"
              required
              placeholder="Enter Master Bill Number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">House Bill Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.houseBillNumber"
              required
              placeholder="Enter House Bill Number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Party Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">PARTY INFORMATION</div>
        <div class="grid grid-cols-1 gap-6">
          <!-- Seller Information -->
          <div class="border-b border-[#333847] pb-4 mb-4">
            <h4 class="text-sm font-medium mb-4">Seller Information</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="flex flex-col items-start gap-1">
                <label class="block text-sm font-normal text-white mb-1">Name<span class="text-red-500">*</span></label>
                <input
                  v-model="form.seller.name"
                  required
                  placeholder="Enter Name"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>

              <div class="flex flex-col items-start gap-1">
                <label class="block text-sm font-normal text-white mb-1">Address<span class="text-red-500">*</span></label>
                <input
                  v-model="form.seller.address"
                  required
                  placeholder="Enter Address"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>

              <div class="flex flex-col items-start gap-1">
                <label class="block text-sm font-normal text-white mb-1">Country<span class="text-red-500">*</span></label>
                <select
                  v-model="form.seller.country"
                  required
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                >
                  <option value="">Select Country</option>
                  <option value="US">United States</option>
                  <option value="CN">China</option>
                  <!-- Add more countries -->
                </select>
              </div>
            </div>
          </div>

          <!-- Similar sections for Buyer, Ship To, Stuffing Location, Consignee, and Consolidator -->
          <!-- Each section would follow the same pattern as the Seller section -->
        </div>
      </div>

      <!-- Line Items -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="flex justify-between items-center mb-4">
          <div class="text-xs not-italic font-medium leading-4 text-gray-300">LINE ITEMS</div>
          <button 
            type="button"
            @click="addLineItem"
            class="py-1 px-4 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700"
          >
            + Add Line
          </button>
        </div>
        
        <div v-for="(item, index) in form.lineItems" :key="index" class="mb-6 pb-6 border-b border-[#333847] last:border-0">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">HTS Number<span class="text-red-500">*</span></label>
              <input
                v-model="item.htsNumber"
                required
                placeholder="Enter HTS Number"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>

            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">Country of Origin<span class="text-red-500">*</span></label>
              <select
                v-model="item.countryOfOrigin"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              >
                <option value="">Select Country</option>
                <!-- Add country options -->
              </select>
            </div>

            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">Part Number</label>
              <input
                v-model="item.partNumber"
                placeholder="Enter Part Number"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>
          
          <button 
            type="button"
            @click="removeLineItem(index)"
            class="mt-4 text-red-500 text-sm hover:text-red-400"
          >
            Remove Line
          </button>
        </div>
      </div>

      <!-- Submit Buttons -->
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
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-200"
        >
          Submit
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

interface LineItem {
  htsNumber: string;
  countryOfOrigin: string;
  partNumber: string;
}

const form = ref({
  // Initial Information
  submissionType: '',
  shipmentTypeCode: '',
  actionCode: '',
  mot: '',
  referenceNumber: '',
  importerNumber: '',

  // Bill Information
  masterBillNumber: '',
  houseBillNumber: '',

  // Party Information
  seller: {
    name: '',
    address: '',
    country: '',
    // Add other seller fields
  },
  buyer: {
    name: '',
    address: '',
    country: '',
    // Add other buyer fields
  },
  // Add other party sections

  // Line Items
  lineItems: [] as LineItem[]
});

const addLineItem = () => {
  form.value.lineItems.push({
    htsNumber: '',
    countryOfOrigin: '',
    partNumber: ''
  });
};

const removeLineItem = (index: number) => {
  form.value.lineItems.splice(index, 1);
};

const submitForm = () => {
  console.log('Form submitted:', form.value);
  router.push('/ui-design/customs/isf-filing');
};

const cancel = () => {
  router.push('/ui-design/customs/isf-filing');
};
</script> 