<template>
    <div class="min-h-screen bg-[#1C1C1E] text-white p-6">
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <div class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
          Account Payable
        </div>
  
        <!-- Action Button -->
        <div class="relative">
          <button
            @click="showActionMenu = !showActionMenu"
            class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
          >
            Action
          </button>
  
          <!-- Dropdown Menu -->
          <div v-if="showActionMenu" 
            class="absolute top-full right-0 mt-1 bg-[#23262F] border border-[#333847] rounded-lg py-2 min-w-[200px] z-10 shadow-lg"
          >
            <button
              @click="handleMarkAsInvoiced"
              class="w-full px-4 py-2 text-left text-white hover:bg-[#333847] text-sm"
            >
              Mark as Invoiced
            </button>
          </div>
        </div>
      </div>
  
      <!-- Tabs -->
      <div class="flex gap-0.5 mb-6">
        <div
          v-for="tab in tabs"
          :key="tab.key"
          @click="activeTab = tab.key"
          class="px-4 py-2 rounded-lg cursor-pointer flex items-center gap-2 transition-all duration-300"
          :class="[
            activeTab === tab.key 
              ? 'bg-[#9B51F5] text-white' 
              : 'text-[#88898B] hover:text-white'
          ]"
        >
          <span>{{ tab.label }}</span>
          <span 
            class="px-2 py-0.5 rounded-full text-xs"
            :class="[
              activeTab === tab.key 
                ? 'bg-white/20' 
                : 'bg-[#333847]'
            ]"
          >
            {{ tab.count }}
          </span>
        </div>
      </div>
  
      <!-- Search Area -->
      <div class="bg-[#23262F] p-6 rounded-lg mb-6">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">SEARCH BY</div>
        <div class="grid grid-cols-1 md:grid-cols-5 gap-6">
          <!-- Invoice Number -->
          <div class="flex flex-col gap-2">
            <label class="not-italic font-normal text-sm leading-5 flex items-center text-white">Invoice Number</label>
            <input 
              type="text"
              placeholder="Search by invoice number..."
              v-model="filters.invoiceNo"
              class="border placeholder-[#88898B] bg-white ring-0 dark:bg-[#333847] text-sm rounded-lg dark:focus:ring-[#9B51F5] dark:focus:border-[#9B51F5] focus:ring-blue-500 focus:border-blue-500 block p-2.5 h-10 dark:text-[#88898B] text-gray-900 w-full border-[#ECECEC] dark:border-0"
            />
          </div>
  
          <!-- Project No. -->
          <div class="flex flex-col gap-2">
            <label class="not-italic font-normal text-sm leading-5 flex items-center text-white">Project No.</label>
            <input 
              type="text"
              placeholder="Search by project number..."
              v-model="filters.projectNo"
              class="border placeholder-[#88898B] bg-white ring-0 dark:bg-[#333847] text-sm rounded-lg dark:focus:ring-[#9B51F5] dark:focus:border-[#9B51F5] focus:ring-blue-500 focus:border-blue-500 block p-2.5 h-10 dark:text-[#88898B] text-gray-900 w-full border-[#ECECEC] dark:border-0"
            />
          </div>
  
          <!-- PO No. -->
          <div class="flex flex-col gap-2">
            <label class="not-italic font-normal text-sm leading-5 flex items-center text-white">PO No.</label>
            <input 
              type="text"
              placeholder="Search by PO number..."
              v-model="filters.poNo"
              class="border placeholder-[#88898B] bg-white ring-0 dark:bg-[#333847] text-sm rounded-lg dark:focus:ring-[#9B51F5] dark:focus:border-[#9B51F5] focus:ring-blue-500 focus:border-blue-500 block p-2.5 h-10 dark:text-[#88898B] text-gray-900 w-full border-[#ECECEC] dark:border-0"
            />
          </div>
  
          <!-- Status -->
          <div class="flex flex-col gap-2">
            <label class="not-italic font-normal text-sm leading-5 flex items-center text-white">Status</label>
            <select 
              v-model="filters.status"
              class="border placeholder-[#88898B] bg-white ring-0 dark:bg-[#333847] text-sm rounded-lg dark:focus:ring-[#9B51F5] dark:focus:border-[#9B51F5] focus:ring-blue-500 focus:border-blue-500 block p-2.5 h-10 dark:text-[#88898B] text-gray-900 w-full border-[#ECECEC] dark:border-0"
            >
              <option value="">All Statuses</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="invoiced">Invoiced</option>
            </select>
          </div>
  
          <!-- Date Range with Search Button -->
          <div class="flex flex-col gap-2">
            <label class="not-italic font-normal text-sm leading-5 flex items-center text-white">Date Range</label>
            <div class="flex gap-2">
              <input 
                type="date"
                v-model="filters.dateRange"
                class="border placeholder-[#88898B] bg-white ring-0 dark:bg-[#333847] text-sm rounded-lg dark:focus:ring-[#9B51F5] dark:focus:border-[#9B51F5] focus:ring-blue-500 focus:border-blue-500 block p-2.5 h-10 dark:text-[#88898B] text-gray-900 w-full border-[#ECECEC] dark:border-0"
              />
              <button 
                class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#006ED0] hover:bg-blue-800 dark:bg-[#333847] w-[10px] font-helvetica"
              >
                <div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5A6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14z"></path>
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Bills List -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <!-- Table Header -->
        <div class="grid grid-cols-[40px_repeat(7,_1fr)] gap-4 pb-3 border-b border-[#333847] text-[#88898B] text-xs font-medium">
          <div class="flex items-center justify-center">
            <input 
              type="checkbox"
              :checked="selectedItems.length === bills.length"
              @change="handleSelectAll"
              class="w-4 h-4 cursor-pointer accent-[#9B51F5]"
            />
          </div>
          <div>INVOICE NO.</div>
          <div>PROJECT NO.</div>
          <div>PO NO.</div>
          <div>DATE ISSUED</div>
          <div>DUE DATE</div>
          <div>STATUS</div>
          <div>AMOUNT</div>
        </div>
  
        <!-- Table Content -->
        <div v-for="bill in bills" 
          :key="bill.invoiceNo"
          class="grid grid-cols-[40px_repeat(7,_1fr)] gap-4 py-3 border-b border-[#333847] text-white hover:bg-[#333847] transition-colors duration-200"
        >
          <div class="flex items-center justify-center">
            <input 
              type="checkbox"
              :checked="selectedItems.includes(bill.invoiceNo)"
              @change="(e) => handleSelectItem(e, bill.invoiceNo)"
              class="w-4 h-4 cursor-pointer accent-[#9B51F5]"
            />
          </div>
          <div>{{ bill.invoiceNo }}</div>
          <div>{{ bill.projectNo }}</div>
          <div>{{ bill.poNo }}</div>
          <div>{{ bill.dateIssued }}</div>
          <div>{{ bill.dueDate }}</div>
          <div>{{ bill.status }}</div>
          <div>{{ bill.amount }}</div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from 'vue';
  
  const showActionMenu = ref(false);
  const activeTab = ref('all');
  
  const tabs = [
    { key: 'all', label: 'All', count: 100 },
    { key: 'paid', label: 'Paid', count: 10 },
    { key: 'pending', label: 'Pending', count: 10 },
    { key: 'invoiced', label: 'Invoiced', count: 10 }
  ];
  
  const bills = ref([
    {
      invoiceNo: 'INVOICE20240101001',
      projectNo: 'PRJ20240101001',
      poNo: 'PO20240101001',
      dateIssued: '2024-03-20',
      dueDate: '2024-04-19',
      status: 'Pending',
      amount: '$500000'
    }
  ]);
  
  const selectedItems = ref<string[]>([]);
  const filters = ref({
    invoiceNo: '',
    projectNo: '',
    poNo: '',
    status: '',
    dateRange: ''
  });
  
  const handleSelectAll = (e: Event) => {
    const target = e.target as HTMLInputElement;
    if (target.checked) {
      selectedItems.value = bills.value.map(bill => bill.invoiceNo);
    } else {
      selectedItems.value = [];
    }
  };
  
  const handleSelectItem = (e: Event, invoiceNo: string) => {
    const target = e.target as HTMLInputElement;
    if (target.checked) {
      selectedItems.value.push(invoiceNo);
    } else {
      selectedItems.value = selectedItems.value.filter(id => id !== invoiceNo);
    }
  };
  
  const handleMarkAsInvoiced = () => {
    console.log('Mark as Invoiced clicked');
    showActionMenu.value = false;
  };
  </script> 