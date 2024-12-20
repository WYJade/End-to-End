<template>
  <div class="create-form-7501-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
        Create Form 7501
      </h2>
    </div>

    <form @submit.prevent="submitForm" class="space-y-6">
      <!-- Entry Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">ENTRY INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Entry Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.entryNumber"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Entry Type<span class="text-red-500">*</span></label>
            <select
              v-model="form.entryType"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Type</option>
              <option value="01">01 - Consumption</option>
              <option value="02">02 - Consumption (Quota/Visa)</option>
              <option value="03">03 - Consumption (Antidumping/Countervailing Duty)</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Summary Date<span class="text-red-500">*</span></label>
            <input
              type="date"
              v-model="form.summaryDate"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Port Code<span class="text-red-500">*</span></label>
            <input
              v-model="form.portCode"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Entry Date<span class="text-red-500">*</span></label>
            <input
              type="date"
              v-model="form.entryDate"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Importer Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.importerNumber"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Entry Filing Type<span class="text-red-500">*</span></label>
            <select
              v-model="form.entryFilingType"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Filing Type</option>
              <option value="LC">Live Entry</option>
              <option value="SC">Summary</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Mode Location<span class="text-red-500">*</span></label>
            <input
              v-model="form.modeLocation"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Transportation Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">TRANSPORTATION INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Mode of Transport<span class="text-red-500">*</span></label>
            <select
              v-model="form.transportMode"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Mode</option>
              <option value="10">10 - Vessel, Non-Container</option>
              <option value="11">11 - Vessel, Container</option>
              <option value="20">20 - Rail</option>
              <option value="30">30 - Truck</option>
              <option value="40">40 - Air</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Vessel Name<span class="text-red-500">*</span></label>
            <input
              v-model="form.vesselName"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Voyage/Flight Number</label>
            <input
              v-model="form.voyageNumber"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Loading Port<span class="text-red-500">*</span></label>
            <input
              v-model="form.loadingPort"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Unlading Port<span class="text-red-500">*</span></label>
            <input
              v-model="form.unladingPort"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Manufacturer Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">MANUFACTURER INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Manufacturer ID<span class="text-red-500">*</span></label>
            <input
              v-model="form.manufacturerId"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Country of Origin<span class="text-red-500">*</span></label>
            <select
              v-model="form.countryOfOrigin"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Country</option>
              <!-- Add country options -->
            </select>
          </div>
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
              <label class="block text-sm font-normal text-white mb-1">Line Number<span class="text-red-500">*</span></label>
              <input
                v-model="item.lineNumber"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>

            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">HTS Number<span class="text-red-500">*</span></label>
              <input
                v-model="item.htsNumber"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>

            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">Description<span class="text-red-500">*</span></label>
              <input
                v-model="item.description"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>

            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">Quantity<span class="text-red-500">*</span></label>
              <input
                v-model="item.quantity"
                type="number"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>

            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">Value<span class="text-red-500">*</span></label>
              <input
                v-model="item.value"
                type="number"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>

            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">Duty Rate<span class="text-red-500">*</span></label>
              <input
                v-model="item.dutyRate"
                type="number"
                required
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
  lineNumber: string;
  htsNumber: string;
  description: string;
  quantity: number;
  value: number;
  dutyRate: number;
}

const form = ref({
  // Entry Information
  entryNumber: '',
  entryType: '',
  entryFilingType: '',
  summaryDate: '',
  portCode: '',
  modeLocation: '',
  entryDate: '',
  importerNumber: '',

  // Transportation Information
  transportMode: '',
  vesselName: '',
  voyageNumber: '',
  loadingPort: '',
  unladingPort: '',

  // Manufacturer Information
  manufacturerId: '',
  countryOfOrigin: '',

  // Line Items
  lineItems: [] as LineItem[]
});

const addLineItem = () => {
  form.value.lineItems.push({
    lineNumber: '',
    htsNumber: '',
    description: '',
    quantity: 0,
    value: 0,
    dutyRate: 0
  });
};

const removeLineItem = (index: number) => {
  form.value.lineItems.splice(index, 1);
};

const submitForm = () => {
  console.log('Form submitted:', form.value);
  // Add form submission logic here
  router.push('/ui-design/customs/form-7501');
};

const cancel = () => {
  router.push('/ui-design/customs/form-7501');
};
</script> 