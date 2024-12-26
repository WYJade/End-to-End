<template>
  <div class="min-h-screen bg-[#1C1C1E] text-white p-6">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <div class="text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Form 7512</div>
      <button 
        @click="() => router.push('/ui-design/customs/react-migration/create-7512-rm')"
        class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
      >
        <span class="mr-1">+</span>
        <span>Create</span>
      </button>
    </div>

    <!-- Search Section -->
    <div class="bg-[#23262F] p-6 rounded-lg mb-6">
      <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">SEARCH BY</div>
      <div class="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div class="flex flex-col gap-2">
          <label class="text-sm">Transport Type</label>
          <select
            v-model="searchForm.transportType"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          >
            <option value="">Select type</option>
            <option value="IT">Immediate Transport (IT)</option>
            <option value="TE">Transportation and Exportation (TE)</option>
            <option value="IE">Immediate Export (IE)</option>
          </select>
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Entry Number</label>
          <input 
            v-model="searchForm.entryNumber"
            type="text"
            placeholder="Enter entry number"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Port of Origin</label>
          <input 
            v-model="searchForm.portOfOrigin"
            type="text"
            placeholder="Enter port"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Port of Destination</label>
          <input 
            v-model="searchForm.portOfDestination"
            type="text"
            placeholder="Enter port"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Bonded Carrier</label>
          <div class="relative flex gap-2">
            <input 
              v-model="searchForm.bondedCarrier"
              type="text"
              placeholder="Enter carrier"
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

      <div v-if="showMoreFilters" class="grid grid-cols-1 md:grid-cols-5 gap-6 mt-6">
        <div class="flex flex-col gap-2">
          <label class="text-sm">Vessel/Carrier</label>
          <input 
            v-model="searchForm.vessel"
            type="text"
            placeholder="Enter vessel name"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>
        <div class="flex flex-col gap-2 col-span-2">
          <label class="text-sm">Date Range</label>
          <div class="flex items-center gap-2">
            <input 
              v-model="searchForm.dateFrom"
              type="date"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
            />
            <span>-</span>
            <input 
              v-model="searchForm.dateTo"
              type="date"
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
          <tr v-for="row in tableData" :key="row.id" class="border-b border-[#333847]">
            <td class="p-4 text-center">
              <input 
                type="checkbox" 
                class="cursor-pointer"
                :checked="selectedRows.includes(row.id)"
                @change="() => handleSelectRow(row.id)"
              />
            </td>
            <td class="p-4 text-[#006ED0] dark:text-[#BC8BF8] cursor-pointer">{{ row.entryNumber }}</td>
            <td class="p-4 text-white">{{ row.transportType }}</td>
            <td class="p-4 text-white">{{ row.portOfOrigin }}</td>
            <td class="p-4 text-white">{{ row.portOfDestination }}</td>
            <td class="p-4 text-white">{{ row.bondedCarrier }}</td>
            <td class="p-4 text-white">{{ row.vessel }}</td>
            <td class="p-4 text-white">{{ row.dateOfFiling }}</td>
            <td class="p-4 text-white">{{ row.status }}</td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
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

const searchForm = ref({
  transportType: '',
  entryNumber: '',
  portOfOrigin: '',
  portOfDestination: '',
  bondedCarrier: '',
  vessel: '',
  dateFrom: '',
  dateTo: ''
});

const tableHeaders = [
  'Entry Number',
  'Transport Type',
  'Port of Origin',
  'Port of Destination',
  'Bonded Carrier',
  'Vessel/Carrier',
  'Date of Filing',
  'Status'
];

const tableData = ref([
  {
    id: '1',
    entryNumber: 'EN123456',
    transportType: 'IT',
    portOfOrigin: 'Los Angeles',
    portOfDestination: 'New York',
    bondedCarrier: 'ABC Carriers',
    vessel: 'VESSEL001',
    dateOfFiling: '2024-03-21',
    status: 'Pending'
  },
  {
    id: '2',
    entryNumber: 'EN789012',
    transportType: 'TE',
    portOfOrigin: 'Miami',
    portOfDestination: 'Chicago',
    bondedCarrier: 'XYZ Transport',
    vessel: 'VESSEL002',
    dateOfFiling: '2024-03-20',
    status: 'Completed'
  }
]);

const selectedRows = ref<string[]>([]);

const handleSelectRow = (id: string) => {
  const index = selectedRows.value.indexOf(id);
  if (index === -1) {
    selectedRows.value.push(id);
  } else {
    selectedRows.value.splice(index, 1);
  }
};

const handleSelectAll = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.checked) {
    selectedRows.value = tableData.value.map(row => row.id);
  } else {
    selectedRows.value = [];
  }
};
</script> 