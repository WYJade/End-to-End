<template>
  <div class="min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <div class="text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Ocean AMS</div>
      <button 
        @click="setShowCreate(true)"
        class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
      >
        <span class="mr-1">+</span>
        <span>Add</span>
      </button>
    </div>

    <div class="bg-[#23262F] p-6 rounded-lg mb-6">
      <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">SEARCH BY</div>
      <div class="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div class="flex flex-col gap-2">
          <label class="text-sm">Master Bill of Lading</label>
          <input 
            type="text"
            placeholder="Ex.123456"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">House Bill of Lading</label>
          <input 
            type="text"
            placeholder="Ex.123456"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Vessel</label>
          <input 
            type="text"
            placeholder="Ex.ABCDEF"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Voyage</label>
          <input 
            type="text"
            placeholder="Voyage"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Reference #</label>
          <div class="relative flex gap-2">
            <input 
              type="text"
              placeholder="Ex.123456789"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
            />
            <button 
              @click="setShowMoreFilters(!showMoreFilters)"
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

      <div v-if="showMoreFilters" class="grid grid-cols-1 md:grid-cols-5 gap-6 mt-6">
        <div class="flex flex-col gap-2">
          <label class="text-sm">Importer of Record</label>
          <input 
            type="text"
            placeholder="Ex.Company ABC"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>
        <div class="flex flex-col gap-2 col-span-2">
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

    <div class="bg-[#23262F] rounded-lg overflow-hidden">
      <table class="w-full border-collapse">
        <thead>
          <tr class="bg-[#333847]">
            <th class="p-4">
              <input 
                type="checkbox" 
                class="cursor-pointer"
                @change="handleSelectAll"
                :checked="selectedRows.length === tableData.length && tableData.length > 0"
              />
            </th>
            <th v-for="header in tableHeaders" 
                :key="header"
                class="p-4 text-left font-normal text-sm text-gray-400"
            >
              {{ header }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in tableData" :key="row.mbl" class="border-b border-[#333847]">
            <td class="p-4 text-center">
              <input 
                type="checkbox" 
                class="cursor-pointer"
                :checked="selectedRows.includes(row.mbl)"
                @change="() => handleSelectRow(row.mbl)"
              />
            </td>
            <td class="p-4 text-[#006ED0] dark:text-[#BC8BF8] cursor-pointer">{{ row.mbl }}</td>
            <td class="p-4 text-[#006ED0] dark:text-[#BC8BF8] cursor-pointer">{{ row.hbl }}</td>
            <td class="p-4 text-white">{{ row.ior }}</td>
            <td class="p-4 text-white">{{ row.arrivalDate }}</td>
            <td class="p-4 text-white">{{ row.units }}</td>
            <td class="p-4 text-white">{{ row.weight }}</td>
            <td class="p-4 text-white">{{ row.amsSubmitted }}</td>
            <td class="p-4 text-white">{{ row.ic }}</td>
          </tr>
        </tbody>
      </table>

      <div class="flex justify-between p-4 items-center bg-[#23262F]">
        <span class="text-sm text-gray-400">Total: {{ tableData.length }}</span>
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
const showMoreFilters = ref(false);
const showCreate = ref(false);

const tableHeaders = [
  'MBL',
  'HBL',
  'IOR',
  'Arrival Date',
  'Units',
  'Weight',
  'AMS Submitted',
  '1C'
];

const tableData = ref([
  {
    mbl: 'MBLNO123',
    hbl: 'HBLNO123',
    ior: 'IOR123',
    arrivalDate: '2024-03-20',
    units: '5',
    weight: '1000 KG',
    amsSubmitted: 'Yes',
    ic: '✓'
  },
  {
    mbl: 'MBLNO124',
    hbl: 'HBLNO124',
    ior: 'IOR124',
    arrivalDate: '2024-03-21',
    units: '3',
    weight: '800 KG',
    amsSubmitted: 'Yes',
    ic: '✓'
  },
  {
    mbl: 'MBLNO125',
    hbl: 'HBLNO125',
    ior: 'IOR125',
    arrivalDate: '2024-03-22',
    units: '4',
    weight: '900 KG',
    amsSubmitted: 'Yes',
    ic: '✓'
  },
  {
    mbl: 'MBLNO126',
    hbl: 'HBLNO126',
    ior: 'IOR126',
    arrivalDate: '2024-03-23',
    units: '6',
    weight: '1200 KG',
    amsSubmitted: 'Yes',
    ic: '✓'
  }
]);

const selectedRows = ref<string[]>([]);

const handleSelectRow = (mbl: string) => {
  const index = selectedRows.value.indexOf(mbl);
  if (index === -1) {
    selectedRows.value.push(mbl);
  } else {
    selectedRows.value.splice(index, 1);
  }
};

const handleSelectAll = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.checked) {
    selectedRows.value = tableData.value.map(row => row.mbl);
  } else {
    selectedRows.value = [];
  }
};

const setShowMoreFilters = (value: boolean) => {
  showMoreFilters.value = value;
};

const setShowCreate = (value: boolean) => {
  showCreate.value = value;
  if (value) {
    router.push('/ui-design/customs/react-migration/create-ocean-ams-rm');
  }
};
</script> 