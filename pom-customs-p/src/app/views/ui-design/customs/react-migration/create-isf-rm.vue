<template>
  <div class="min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <div class="flex items-center gap-3">
        <button 
          @click="goBack"
          class="bg-transparent border-none text-white cursor-pointer text-xl flex items-center p-1"
        >
          ←
        </button>
        <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Create ISF Filing</h2>
      </div>
    </div>

    <div class="space-y-6">
      <!-- Initial Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">INITIAL INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="field in initialFields" :key="field.label" class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">{{ field.label }}</label>
            <template v-if="field.type === 'select'">
              <select
                v-model="form[field.key]"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              >
                <option value="">Select {{ field.label }}</option>
                <option v-for="option in field.options" :key="option.value" :value="option.value">
                  {{ option.label }}
                </option>
              </select>
            </template>
            <template v-else>
              <input 
                v-model="form[field.key]"
                type="text"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </template>
          </div>
        </div>
      </div>

      <!-- Shipment Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">SHIPMENT INFORMATION</div>
        <div 
          class="carrier-title"
          :class="{ show: showTitle }"
        >
          承运人信息
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="field in shipmentFields" :key="field.label" class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">{{ field.label }}</label>
            <input 
              v-model="form[field.key]"
              :type="field.type || 'text'"
              :placeholder="field.placeholder"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              @click="field.key === 'carrierText' ? toggleTitle($event) : null"
            />
          </div>
        </div>
      </div>

      <!-- Port Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">PORT INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="field in portFields" :key="field.label" class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">{{ field.label }}</label>
            <div class="flex w-full gap-2">
              <input 
                v-model="form[field.key]"
                type="text"
                :placeholder="field.placeholder"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex justify-end space-x-4">
        <button 
          @click="goBack"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200"
        >
          Cancel
        </button>
        <button 
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-200"
        >
          Submit
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const showTitle = ref(false);

const form = ref({
  importerOrgId: '',
  brokerOrgId: '',
  entryType: '',
  shipmentType: '',
  fileNo: '',
  customsResponseNo: '',
  status: '',
  consigneeOrgId: '',
  modeOfTransport: '',
  billScac: '',
  masterScac: '',
  masterBillNo: '',
  houseBillNo: '',
  carrierText: '',
  carrierCode: '',
  vesselName: '',
  voyageNo: '',
  etd: '',
  eta: '',
  atd: '',
  ata: '',
  portOfLoadingText: '',
  portOfLadingCode: '',
  portOfDischargeText: '',
  portOfDischargeCode: ''
});

const initialFields = [
  { label: 'Importer Organization ID', key: 'importerOrgId' },
  { label: 'Broker Organization ID', key: 'brokerOrgId' },
  { 
    label: 'Entry Type', 
    key: 'entryType',
    type: 'select',
    options: [
      { value: '1', label: '1 - Initial' },
      { value: '2', label: '2 - Amendment' }
    ]
  },
  { 
    label: 'Shipment Type', 
    key: 'shipmentType',
    type: 'select',
    options: [
      { value: '01', label: '01 - Standard' },
      { value: '02', label: '02 - Immediate Export' }
    ]
  },
  { label: 'File No.', key: 'fileNo' },
  { label: 'Customs Response No.', key: 'customsResponseNo' },
  { 
    label: 'Status', 
    key: 'status',
    type: 'select',
    options: [
      { value: 'A', label: 'A - Add' },
      { value: 'D', label: 'D - Delete' },
      { value: 'R', label: 'R - Replace' }
    ]
  },
  { label: 'Consignee Organization ID', key: 'consigneeOrgId' },
  { 
    label: 'Mode of Transport', 
    key: 'modeOfTransport',
    type: 'select',
    options: [
      { value: '10', label: '10 - Vessel Non-Container' },
      { value: '11', label: '11 - Vessel Container' },
      { value: '20', label: '20 - Rail' },
      { value: '30', label: '30 - Truck' },
      { value: '40', label: '40 - Air' }
    ]
  }
];

const shipmentFields = [
  { label: 'Bill SCAC', key: 'billScac' },
  { label: 'Master SCAC', key: 'masterScac' },
  { label: 'Master Bill No.', key: 'masterBillNo' },
  { label: 'House Bill No.', key: 'houseBillNo' },
  { label: 'Carrier Text', key: 'carrierText' },
  { label: 'Carrier Code', key: 'carrierCode' },
  { label: 'Vessel Name', key: 'vesselName' },
  { label: 'Voyage No.', key: 'voyageNo' },
  { label: 'ETD', key: 'etd', type: 'text', placeholder: 'YYYY/MM/DD' },
  { label: 'ETA', key: 'eta', type: 'text', placeholder: 'YYYY/MM/DD' },
  { label: 'ATD', key: 'atd', type: 'text', placeholder: 'YYYY/MM/DD' },
  { label: 'ATA', key: 'ata', type: 'text', placeholder: 'YYYY/MM/DD' }
];

const portFields = [
  { label: 'Port of Loading Text', key: 'portOfLoadingText', placeholder: 'Port Name' },
  { label: 'Port of Lading Code', key: 'portOfLadingCode', placeholder: 'Port Code' },
  { label: 'Port of Discharge Text', key: 'portOfDischargeText', placeholder: 'Port Name' },
  { label: 'Port of Discharge Code', key: 'portOfDischargeCode', placeholder: 'Port Code' }
];

const toggleTitle = (event: Event) => {
  event.stopPropagation();
  showTitle.value = !showTitle.value;
};

const goBack = () => {
  router.back();
};
</script>

<style scoped>
.carrier-title {
  display: none;
}

.carrier-title.show {
  display: block;
}
</style> 