<template>
  <div class="min-h-screen bg-[#1C1C1E] text-white p-6">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <div class="text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">ISF Filing</div>
      <button 
        @click="handleCreate"
        class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
      >
        + Create
      </button>
    </div>

    <!-- Search Section -->
    <div class="bg-[#23262F] p-6 rounded-lg mb-6">
      <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">SEARCH BY</div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="field in searchFields" :key="field.label" class="flex flex-col gap-2">
          <label class="text-sm">{{ field.label }}</label>
          <input 
            v-model="field.value"
            type="text"
            :placeholder="field.placeholder"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Bill SCAC</label>
          <div class="relative flex gap-2">
            <input 
              type="text"
              placeholder="Ex.123456789"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
            />
            <button 
              @click="showMoreFilters = !showMoreFilters"
              class="h-10 w-10 bg-[#333847] hover:bg-[#4A4D5A] rounded flex items-center justify-center"
            >
              ☰
            </button>
            <button 
              class="h-10 w-10 bg-[#333847] hover:bg-[#4A4D5A] rounded flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5A6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div v-if="showMoreFilters" class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div class="flex flex-col gap-2">
          <label class="text-sm">Importer of Record</label>
          <input 
            type="text"
            placeholder="Ex.Company ABC"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm">Date Range</label>
          <div class="flex items-center gap-2">
            <input 
              type="text"
              placeholder="YYYY/MM/DD"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
            />
            <span>-</span>
            <input 
              type="text"
              placeholder="YYYY/MM/DD"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Table Section -->
    <div class="bg-[#23262F] rounded-lg overflow-hidden">
      <table class="w-full border-collapse">
        <thead>
          <tr class="bg-[#333847]">
            <th class="p-4">
              <input type="checkbox" class="cursor-pointer">
            </th>
            <th v-for="header in tableHeaders" :key="header" 
                class="p-4 text-left font-normal text-sm text-gray-400">
              {{ header }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in tableData" :key="row.fileNo" class="border-b border-[#333847]">
            <td class="p-4 text-center">
              <input type="checkbox" class="cursor-pointer">
            </td>
            <td v-for="(value, key) in row" :key="key" 
                class="p-4 text-white">
              {{ value }}
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div class="flex justify-between p-4 items-center bg-[#23262F]">
        <span class="text-sm text-gray-400">Total: 53</span>
        <div class="flex items-center gap-2">
          <button class="p-1 text-gray-400 hover:text-white transition-colors duration-200">←</button>
          <button class="py-1 px-3 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors duration-200">1</button>
          <button v-for="n in 5" :key="n"
                  class="py-1 px-3 text-gray-400 hover:text-white transition-colors duration-200">
            {{ n + 1 }}
          </button>
          <button class="p-1 text-gray-400 hover:text-white transition-colors duration-200">→</button>
          <div class="flex items-center gap-2 ml-2">
            <select class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2 h-8 text-white border-0">
              <option value="10">10 / Page</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const showCreate = ref(false);
const showMoreFilters = ref(false);

const searchFields = ref([
  { label: 'File No.', placeholder: 'Ex.123456', value: '' },
  { label: 'Customs Response No.', placeholder: 'Ex.123456', value: '' },
  { label: 'Ocean Bill No.', placeholder: 'Ex.ABCDEF', value: '' },
  { label: 'Master Bill No.', placeholder: 'Voyage', value: '' }
]);

const tableHeaders = [
  'File No',
  'Master Bill No',
  'Shipment Type',
  'Mode of Transport',
  'Vessel Name',
  'Voyage No'
];

const tableData = [
  {
    fileNo: 'MBLNO123',
    masterBillNo: 'HBLNO123',
    shipmentType: 'FCL',
    modeOfTransport: 'Ocean',
    vesselName: 'VESSEL123',
    voyageNo: 'VOY123'
  }
];

const handleCreate = () => {
  router.push('/ui-design/customs/react-migration/create-isf-rm');
};
</script> 