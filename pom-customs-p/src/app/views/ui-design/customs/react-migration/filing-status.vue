<template>
  <div class="min-h-screen bg-[#1C1C1E] text-white p-6">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <div class="text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Filing Status</div>
      <div class="flex gap-3">
        <button 
          @click="handleExport"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-[#7367f0] border border-[#7367f0] hover:opacity-80 transition-colors duration-200"
        >
          <svg class="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Export
        </button>
      </div>
    </div>

    <!-- Search Section -->
    <div class="bg-[#23262F] p-6 rounded-lg mb-6">
      <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">SEARCH BY</div>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="flex flex-col gap-2">
          <label class="text-sm">Form Type</label>
          <select
            v-model="searchForm.formType"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          >
            <option value="">All Forms</option>
            <option value="3461">Form 3461 (Entry/Immediate Delivery)</option>
            <option value="7512">Form 7512 (Transportation Entry)</option>
            <option value="ISF">ISF (Importer Security Filing)</option>
            <option value="T86">Form T86 (Clearance)</option>
            <option value="AMS">Ocean AMS</option>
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
          <label class="text-sm">Bill of Lading Number</label>
          <input 
            v-model="searchForm.bolNumber"
            type="text"
            placeholder="Enter BOL number"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Container Number</label>
          <input 
            v-model="searchForm.containerNumber"
            type="text"
            placeholder="Enter container number"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Filing Status</label>
          <div class="relative flex gap-2">
            <select
              v-model="searchForm.status"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="submitted">Submitted</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
              <option value="completed">Completed</option>
            </select>
            <button 
              @click="showMoreFilters = !showMoreFilters"
              class="h-10 w-10 bg-[#333847] hover:bg-[#4A4D5A] rounded flex items-center justify-center"
            >
              ☰
            </button>
            <button 
              @click="handleSearch"
              class="h-10 w-10 bg-[#333847] hover:bg-[#4A4D5A] rounded flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5A6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div v-if="showMoreFilters" class="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
        <div class="flex flex-col gap-2">
          <label class="text-sm">Importer/Exporter Name</label>
          <input 
            v-model="searchForm.importerName"
            type="text"
            placeholder="Enter name"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Supplier Name</label>
          <input 
            v-model="searchForm.supplierName"
            type="text"
            placeholder="Enter supplier name"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Purchase Order Number</label>
          <input 
            v-model="searchForm.poNumber"
            type="text"
            placeholder="Enter PO number"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Shipment Date Range</label>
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

    <!-- Results Table -->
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
          <tr v-for="row in tableData" :key="row.entryNumber" class="border-b border-[#333847]">
            <td class="p-4 text-center">
              <input 
                type="checkbox" 
                class="cursor-pointer"
                :checked="selectedRows.includes(row.entryNumber)"
                @change="() => handleSelectRow(row.entryNumber)"
              />
            </td>
            <td class="p-4 text-white">{{ row.formType }}</td>
            <td class="p-4 text-[#006ED0] dark:text-[#BC8BF8] cursor-pointer">{{ row.entryNumber }}</td>
            <td class="p-4 text-white">{{ row.bolNumber }}</td>
            <td class="p-4 text-white">{{ row.containerNumber }}</td>
            <td class="p-4 text-white">{{ row.importerName }}</td>
            <td class="p-4 text-white">{{ row.supplierName }}</td>
            <td class="p-4 text-white">{{ row.poNumber }}</td>
            <td class="p-4 text-white">{{ row.shipmentDate }}</td>
            <td class="p-4">
              <span :class="getStatusClass(row.status)" class="px-2 py-1 rounded text-xs">
                {{ row.status }}
              </span>
            </td>
            <td class="p-4 text-white">${{ row.estimatedDuties }}</td>
            <td class="p-4 text-white">{{ row.lastTransmitted }}</td>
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

const showMoreFilters = ref(false);
const selectedRows = ref<string[]>([]);

const searchForm = ref({
  formType: '',
  entryNumber: '',
  bolNumber: '',
  containerNumber: '',
  status: '',
  importerName: '',
  supplierName: '',
  poNumber: '',
  dateFrom: '',
  dateTo: ''
});

const tableHeaders = [
  'Form Type',
  'Entry Number',
  'BOL Number',
  'Container Number',
  'Importer/Exporter',
  'Supplier',
  'PO Number',
  'Shipment Date',
  'Status',
  'Est. Duties',
  'Last Transmitted'
];

const tableData = ref([
  {
    formType: 'Form 3461',
    entryNumber: 'E123456789',
    bolNumber: 'BOL987654',
    containerNumber: 'CONT123456',
    importerName: 'Global Imports Inc.',
    supplierName: 'Asia Manufacturing Co.',
    poNumber: 'PO2024001',
    shipmentDate: '2024-03-15',
    status: 'Submitted',
    estimatedDuties: '1,250.00',
    lastTransmitted: '2024-03-21 14:30'
  },
  {
    formType: 'Form 7512',
    entryNumber: 'E987654321',
    bolNumber: 'BOL123456',
    containerNumber: 'CONT987654',
    importerName: 'American Traders LLC',
    supplierName: 'European Exports Ltd.',
    poNumber: 'PO2024002',
    shipmentDate: '2024-03-18',
    status: 'Accepted',
    estimatedDuties: '2,750.00',
    lastTransmitted: '2024-03-21 15:45'
  },
  {
    formType: 'ISF',
    entryNumber: 'E456789123',
    bolNumber: 'BOL456789',
    containerNumber: 'CONT456789',
    importerName: 'Pacific Trading Co.',
    supplierName: 'South American Producers',
    poNumber: 'PO2024003',
    shipmentDate: '2024-03-20',
    status: 'Pending',
    estimatedDuties: '950.00',
    lastTransmitted: '2024-03-21 16:15'
  }
]);

const handleSelectRow = (entryNumber: string) => {
  const index = selectedRows.value.indexOf(entryNumber);
  if (index === -1) {
    selectedRows.value.push(entryNumber);
  } else {
    selectedRows.value.splice(index, 1);
  }
};

const handleSelectAll = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.checked) {
    selectedRows.value = tableData.value.map(row => row.entryNumber);
  } else {
    selectedRows.value = [];
  }
};

const handleSearch = () => {
  console.log('Searching with filters:', searchForm.value);
  // Implement search logic here
};

const handleExport = () => {
  console.log('Exporting selected rows:', selectedRows.value);
  // Implement export logic here
};

const getStatusClass = (status: string) => {
  const classes = {
    'Pending': 'bg-yellow-500/20 text-yellow-500',
    'Submitted': 'bg-blue-500/20 text-blue-500',
    'Accepted': 'bg-green-500/20 text-green-500',
    'Rejected': 'bg-red-500/20 text-red-500',
    'Completed': 'bg-purple-500/20 text-purple-500'
  };
  return classes[status as keyof typeof classes] || 'bg-gray-500/20 text-gray-500';
};
</script> 