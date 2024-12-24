<template>
  <div class="create-3461-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <div class="flex items-center gap-3">
        <button 
          @click="onBack"
          class="bg-transparent border-none text-white cursor-pointer text-xl flex items-center p-1"
        >
          ←
        </button>
        <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
          Create Form 3461 Entry/Immediate Delivery
        </h2>
      </div>
    </div>

    <form @submit.prevent="submitForm" class="space-y-6">
      <!-- Entry Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">ENTRY INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Port of Entry<span class="text-red-500">*</span></label>
            <input
              v-model="form.portOfEntry"
              required
              placeholder="Enter Port Code"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Entry Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.entryNumber"
              required
              placeholder="XXX-XXXXXXX-X"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Entry Type<span class="text-red-500">*</span></label>
            <input
              v-model="form.entryType"
              required
              placeholder="Enter Entry Type"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Entry Date<span class="text-red-500">*</span></label>
            <input
              v-model="form.entryDate"
              type="date"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Port Code<span class="text-red-500">*</span></label>
            <input
              v-model="form.portCode"
              required
              placeholder="XXXX"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Importer Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.importerNumber"
              required
              placeholder="Enter Importer Number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Importer/Consignee Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">IMPORTER/CONSIGNEE INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Importer Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.importerNumber"
              required
              placeholder="Enter Importer Number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Importer/Consignee Name<span class="text-red-500">*</span></label>
            <input
              v-model="form.importerName"
              required
              placeholder="Enter Importer/Consignee Name"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Port/Location Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">PORT/LOCATION INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Port of Entry<span class="text-red-500">*</span></label>
            <input
              v-model="form.portOfEntry"
              required
              placeholder="Enter Port Code"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Port of Unlading</label>
            <input
              v-model="form.portOfUnlading"
              placeholder="Enter Port of Unlading"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Arrival Date</label>
            <input
              type="date"
              v-model="form.arrivalDate"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Broker/Filer Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">BROKER/FILER INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Broker/Filer Number</label>
            <input
              v-model="form.brokerNumber"
              placeholder="XXX-XXXXXX"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Bond Type</label>
            <select
              v-model="form.bondType"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Bond Type</option>
              <option value="single">Single Transaction Bond</option>
              <option value="continuous">Continuous Bond</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Ultimate Consignee Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">ULTIMATE CONSIGNEE INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Consignee Number</label>
            <input
              v-model="form.consigneeNumber"
              placeholder="XX-XXXXXXX"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Importer Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.importerNumber"
              required
              placeholder="XX-XXXXXXX"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Transportation Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">TRANSPORTATION INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-2">
            <label class="block text-sm font-normal text-white">Mode of Transportation</label>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
              <label class="flex items-center">
                <input
                  type="checkbox"
                  v-model="form.transportMode"
                  value="1"
                  class="w-4 h-4 text-[#9B51F5] bg-[#333847] border-0 rounded focus:ring-[#9B51F5]"
                />
                <span class="ml-2 text-sm text-white">1 - Vessel</span>
              </label>
              <label class="flex items-center">
                <input
                  type="checkbox"
                  v-model="form.transportMode"
                  value="2"
                  class="w-4 h-4 text-[#9B51F5] bg-[#333847] border-0 rounded focus:ring-[#9B51F5]"
                />
                <span class="ml-2 text-sm text-white">2 - Rail</span>
              </label>
              <label class="flex items-center">
                <input
                  type="checkbox"
                  v-model="form.transportMode"
                  value="3"
                  class="w-4 h-4 text-[#9B51F5] bg-[#333847] border-0 rounded focus:ring-[#9B51F5]"
                />
                <span class="ml-2 text-sm text-white">3 - Truck</span>
              </label>
              <label class="flex items-center">
                <input
                  type="checkbox"
                  v-model="form.transportMode"
                  value="4"
                  class="w-4 h-4 text-[#9B51F5] bg-[#333847] border-0 rounded focus:ring-[#9B51F5]"
                />
                <span class="ml-2 text-sm text-white">4 - Air</span>
              </label>
              <label class="flex items-center">
                <input
                  type="checkbox"
                  v-model="form.transportMode"
                  value="5"
                  class="w-4 h-4 text-[#9B51F5] bg-[#333847] border-0 rounded focus:ring-[#9B51F5]"
                />
                <span class="ml-2 text-sm text-white">5 - Mail</span>
              </label>
              <label class="flex items-center">
                <input
                  type="checkbox"
                  v-model="form.transportMode"
                  value="6"
                  class="w-4 h-4 text-[#9B51F5] bg-[#333847] border-0 rounded focus:ring-[#9B51F5]"
                />
                <span class="ml-2 text-sm text-white">6 - Passenger</span>
              </label>
              <label class="flex items-center">
                <input
                  type="checkbox"
                  v-model="form.transportMode"
                  value="7"
                  class="w-4 h-4 text-[#9B51F5] bg-[#333847] border-0 rounded focus:ring-[#9B51F5]"
                />
                <span class="ml-2 text-sm text-white">7 - Fixed Transport</span>
              </label>
            </div>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Vessel Name</label>
            <input
              v-model="form.vesselName"
              placeholder="Enter Vessel Name"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Voyage/Flight Number</label>
            <input
              v-model="form.voyageNumber"
              placeholder="Enter Voyage/Flight Number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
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
            class="bg-[#9B51F5] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#8347CC]"
          >
            Add Line Item
          </button>
        </div>
        
        <div v-for="(item, index) in form.lineItems" :key="index" class="mb-6 border-b border-gray-700 pb-6">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">Description<span class="text-red-500">*</span></label>
              <input
                v-model="item.description"
                required
                placeholder="Enter Description"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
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
              <label class="block text-sm font-normal text-white mb-1">Quantity<span class="text-red-500">*</span></label>
              <input
                v-model="item.quantity"
                required
                type="number"
                min="0"
                placeholder="Enter Quantity"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">Value (USD)<span class="text-red-500">*</span></label>
              <input
                v-model="item.value"
                required
                type="number"
                min="0"
                step="0.01"
                placeholder="Enter Value"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>
          <button
            type="button"
            @click="removeLineItem(index)"
            class="mt-2 text-red-500 text-sm hover:text-red-400"
          >
            Remove Line Item
          </button>
        </div>
      </div>

      <!-- Header Reference Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">HEADER REFERENCE INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">17. Reference Number</label>
            <input
              v-model="form.referenceNumber"
              placeholder="Enter Reference Number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">18. Self-Filing Certification</label>
            <div class="flex gap-4">
              <label class="flex items-center">
                <input
                  type="radio"
                  v-model="form.selfFilingCert"
                  value="yes"
                  class="w-4 h-4 text-[#9B51F5] bg-[#333847] border-0 focus:ring-[#9B51F5]"
                />
                <span class="ml-2 text-sm text-white">Yes</span>
              </label>
              <label class="flex items-center">
                <input
                  type="radio"
                  v-model="form.selfFilingCert"
                  value="no"
                  class="w-4 h-4 text-[#9B51F5] bg-[#333847] border-0 focus:ring-[#9B51F5]"
                />
                <span class="ml-2 text-sm text-white">No</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div class="flex justify-end gap-4">
        <button
          type="button"
          @click="onBack"
          class="px-4 py-2 text-sm font-medium text-white bg-gray-600 rounded-lg hover:bg-gray-700"
        >
          Cancel
        </button>
        <button
          type="submit"
          class="px-4 py-2 text-sm font-medium text-white bg-[#9B51F5] rounded-lg hover:bg-[#8347CC]"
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

const form = ref({
  entryNumber: '',
  entryType: '',
  entryDate: '',
  portCode: '',
  brokerNumber: '',
  bondType: '',
  consigneeNumber: '',
  importerNumber: '',
  transportMode: [],
  vesselName: '',
  voyageNumber: '',
  lineItems: [{
    description: '',
    htsNumber: '',
    quantity: 0,
    value: 0,
    countryOfOrigin: '',
    manifestQuantity: 0
  }],
  portOfEntry: '',
  referenceNumber: '',
  selfFilingCert: ''
});

const addLineItem = () => {
  form.value.lineItems.push({
    description: '',
    htsNumber: '',
    quantity: 0,
    value: 0,
    countryOfOrigin: '',
    manifestQuantity: 0
  });
};

const removeLineItem = (index: number) => {
  form.value.lineItems.splice(index, 1);
};

const submitForm = () => {
  console.log('Form submitted:', form.value);
  // Add form submission logic here
  router.push('/ui-design/customs/react-migration');
};

const onBack = () => {
  router.back();
};
</script> 