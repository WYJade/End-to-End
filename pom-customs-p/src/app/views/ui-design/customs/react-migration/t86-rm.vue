<template>
  <div class="min-h-screen bg-[#1C1C1E] text-white p-6">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
        T86
      </h2>
      <div class="flex gap-3">
        <button
          @click="handleCancel"
          :disabled="selectedRows.length === 0"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-[#ea5455] border border-[#ea5455] hover:opacity-80 transition-colors duration-200"
          :class="{'opacity-50 cursor-not-allowed': selectedRows.length === 0}"
        >
          <span>Cancel</span>
        </button>
        <button 
          @click="() => showImport = true"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-[#7367f0] border border-[#7367f0] hover:opacity-80 transition-colors duration-200"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          <span>Import</span>
        </button>
        <button 
          @click="() => router.push('/ui-design/customs/react-migration/create-t86-rm')"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
        >
          + Create
        </button>
      </div>
    </div>

    <!-- Search Filters -->
    <div class="bg-[#23262F] p-6 rounded-lg mb-6">
      <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">SEARCH BY</div>
      <div class="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div class="flex flex-col gap-2">
          <label class="text-sm">Project No</label>
          <input 
            type="text" 
            placeholder="Enter project number"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Status</label>
          <div class="relative">
            <button 
              class="w-full h-10 border-0 bg-[#333847] text-[#88898B] text-sm rounded-lg px-4 py-2.5 flex items-center justify-between"
            >
              <span>Select status</span>
              <svg class="w-4 h-4" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
          </div>
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Consignee Name</label>
          <input 
            type="text" 
            placeholder="Enter consignee name"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Consignee Country</label>
          <input 
            type="text" 
            placeholder="Enter country"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm">Customs clearance NO</label>
          <div class="flex gap-2">
            <input 
              type="text" 
              placeholder="Enter clearance number"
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

      <!-- Additional filters -->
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
                :checked="selectedRows.length === data.length && data.length > 0"
              >
            </th>
            <th v-for="col in columns" :key="col.prop" 
                class="p-4 text-left font-normal text-sm text-gray-400">
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in data" :key="row.id" class="border-b border-[#333847]">
            <td class="p-4 text-center">
              <input 
                type="checkbox" 
                class="cursor-pointer"
                :checked="selectedRows.includes(row.id)"
                @change="() => handleSelectRow(row.id)"
              >
            </td>
            <td class="p-4 text-[#006ED0] dark:text-[#BC8BF8] cursor-pointer">
              {{ row.trackingNo }}
            </td>
            <td class="p-4 text-[#006ED0] dark:text-[#BC8BF8] cursor-pointer">
              {{ row.projectNo }}
            </td>
            <td class="p-4 text-white">{{ row.clearanceNo }}</td>
            <td class="p-4 text-white">{{ row.status }}</td>
            <td class="p-4 text-white">{{ row.consigneeName }}</td>
            <td class="p-4 text-white">{{ row.shippingRate }}</td>
            <td class="p-4 text-white">{{ row.shipperName }}</td>
            <td class="p-4 text-white">{{ row.consigneeZipcode }}</td>
            <td class="p-4 text-white">{{ row.consigneeCountry }}</td>
            <td class="p-4 text-white">{{ row.createdTime }}</td>
            <td class="p-4 text-white">{{ row.updatedTime }}</td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div class="flex justify-between p-4 items-center bg-[#23262F]">
        <span class="text-sm text-gray-400">Total: {{ data.length }}</span>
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

    <!-- Import Dialog -->
    <div v-if="showImport" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-[#23262F] rounded-lg p-6 w-[400px]">
        <div class="flex justify-between items-center mb-5">
          <h3 class="text-white text-lg">Import T86 Data</h3>
          <button @click="() => showImport = false" class="text-white text-2xl">&times;</button>
        </div>
        
        <button
          @click="() => window.open('/path/to/template.xlsx', '_blank')"
          class="w-full mb-5 bg-transparent border border-[#7367f0] text-[#7367f0] px-4 py-2 rounded flex items-center justify-center gap-2"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Download Template
        </button>
        
        <div 
          class="border border-dashed border-[rgba(255,255,255,0.1)] rounded p-5 text-center mb-5 cursor-pointer"
          @click="() => document.getElementById('fileInput').click()"
        >
          <input
            id="fileInput"
            type="file"
            accept=".xlsx,.xls"
            class="hidden"
            @change="handleFileUpload"
          />
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mb-2 mx-auto">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          <div class="text-[rgba(255,255,255,0.5)] text-sm">
            {{ selectedFile ? selectedFile.name : 'Click to upload or drag and drop' }}
          </div>
          <div class="text-[rgba(255,255,255,0.3)] text-xs mt-1">
            Support: .xlsx, .xls
          </div>
        </div>
        
        <button
          @click="handleImportSubmit"
          :disabled="!selectedFile"
          class="w-full bg-[#7367f0] text-white px-4 py-2 rounded"
          :class="{'opacity-50 cursor-not-allowed': !selectedFile}"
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
import type { ColumnProps } from '@components/global/u-table/interface';

const router = useRouter();
const tableRef = ref();

// Define table columns
const columns: ColumnProps[] = [
  {
    label: 'Tracking NO',
    prop: 'trackingNo'
  },
  {
    label: 'Project No',
    prop: 'projectNo'
  },
  {
    label: 'Customs clearance NO',
    prop: 'clearanceNo'
  },
  {
    label: 'Status',
    prop: 'status'
  },
  {
    label: 'Consignee Name',
    prop: 'consigneeName'
  },
  {
    label: 'Shipping Rate',
    prop: 'shippingRate'
  },
  {
    label: 'Shipper Name', 
    prop: 'shipperName'
  },
  {
    label: 'Consignee Zipcode',
    prop: 'consigneeZipcode'
  },
  {
    label: 'Consignee Country',
    prop: 'consigneeCountry'
  },
  {
    label: 'Created Time',
    prop: 'createdTime'
  },
  {
    label: 'Updated Time',
    prop: 'updatedTime'
  }
];

// Table data and selection handling remains the same
const data = ref([
  {
    id: '123',
    trackingNo: 'TR123456789',
    projectNo: 'PR123456789',
    clearanceNo: 'CLR20240321001',
    status: 'Pending',
    consigneeName: 'John Doe',
    shippingRate: '$100.00',
    shipperName: 'ABC Company',
    consigneeZipcode: '12345',
    consigneeCountry: 'USA',
    createdTime: '2024-03-20',
    updatedTime: '2024-03-21'
  },
  {
    id: '124',
    trackingNo: 'TR987654321',
    projectNo: 'PR987654321',
    clearanceNo: 'CLR20240321002',
    status: 'Completed',
    consigneeName: 'Jane Smith',
    shippingRate: '$150.00',
    shipperName: 'XYZ Corp',
    consigneeZipcode: '67890',
    consigneeCountry: 'Canada',
    createdTime: '2024-03-19',
    updatedTime: '2024-03-20'
  },
  {
    id: '125',
    trackingNo: 'TR456789123',
    projectNo: 'PR456789123',
    clearanceNo: 'CLR20240321003',
    status: 'In Progress',
    consigneeName: 'Bob Johnson',
    shippingRate: '$200.00',
    shipperName: 'Global Shipping Ltd',
    consigneeZipcode: '54321',
    consigneeCountry: 'UK',
    createdTime: '2024-03-18',
    updatedTime: '2024-03-19'
  }
]);

const selectedRows = ref<string[]>([]);

const selectionChangeHandle = (rows: any[]) => {
  selectedRows.value = rows.map(row => row.id);
};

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
    selectedRows.value = data.value.map(row => row.id);
  } else {
    selectedRows.value = [];
  }
};

const showMoreFilters = ref(false);
const showImport = ref(false);
const selectedFile = ref(null);

const handleCancel = () => {
  if (selectedRows.value.length === 0) return;
  
  // Remove selected rows
  data.value = data.value.filter(row => !selectedRows.value.includes(row.id));
  selectedRows.value = [];
};

const handleFileUpload = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files) {
    selectedFile.value = target.files[0];
  }
};

const handleImportSubmit = () => {
  if (selectedFile.value) {
    console.log('Uploading file:', selectedFile.value);
  }
  showImport.value = false;
};
</script> 