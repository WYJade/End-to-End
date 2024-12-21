<template>
  <div class="min-h-screen bg-[#1C1C1E] text-white p-6">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <div class="text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">Account Receivable</div>
      <button
        @click="$router.push('/ui-design/accounting/account-receivable')"
        class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
      >
        + Generate
      </button>
    </div>

    <!-- Search Area -->
    <div class="bg-[#23262F] p-6 rounded-lg mb-6">
      <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">SEARCH BY</div>
      <div class="grid grid-cols-1 md:grid-cols-6 gap-5">
        <!-- Invoice Number -->
        <div class="flex flex-col gap-2">
          <label class="text-sm">Invoice No.</label>
          <input 
            v-model="filters.invoiceNo"
            type="text"
            placeholder="Search by invoice no..."
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <!-- Project No. -->
        <div class="flex flex-col gap-2">
          <label class="text-sm">Project No.</label>
          <input 
            v-model="filters.projectNo"
            type="text"
            placeholder="Search by project number..."
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <!-- Shipment No. -->
        <div class="flex flex-col gap-2">
          <label class="text-sm">Shipment No.</label>
          <input 
            v-model="filters.shipmentNo"
            type="text"
            placeholder="Search by shipment number..."
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <!-- Date Issued -->
        <div class="flex flex-col gap-2">
          <label class="text-sm">Date Issued</label>
          <input 
            v-model="filters.dateIssued"
            type="date"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <!-- Due Date -->
        <div class="flex flex-col gap-2">
          <label class="text-sm">Due Date</label>
          <input 
            v-model="filters.dueDate"
            type="date"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <!-- Search Button -->
        <div class="flex items-end">
          <button 
            class="h-10 w-10 bg-[#333847] hover:bg-[#4A4D5A] rounded flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
              <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5A6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14z"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Tabs moved under search -->
      <div class="flex gap-0.5 mt-6">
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
    </div>

    <!-- Bills List -->
    <div class="bg-[#23262F] p-6 rounded-lg">
      <!-- Table Header -->
      <div class="grid grid-cols-[40px_repeat(8,_1fr)] gap-4 pb-3 border-b border-[#333847] text-[#88898B] text-sm font-medium">
        <div class="flex items-center justify-center">
          <input 
            type="checkbox"
            :checked="selectedItems.length === filteredBills.length"
            @change="handleSelectAll"
            class="w-4 h-4 cursor-pointer accent-[#9B51F5]"
          />
        </div>
        <div>INVOICE NO.</div>
        <div>PROJECT NO.</div>
        <div>SHIPMENT NO.</div>
        <div>AMOUNT</div>
        <div>CURRENCY</div>
        <div>STATUS</div>
        <div>DUE DATE</div>
        <div>DATE ISSUED</div>
      </div>

      <!-- Table Content -->
      <div v-for="(bill, index) in filteredBills" 
        :key="bill.billNo"
        class="grid grid-cols-[40px_repeat(8,_1fr)] gap-4 py-3 border-b border-[#333847] text-white"
        :class="{ 'bg-[#1B1C23]': index % 2 === 0 }"
      >
        <div class="flex items-center justify-center">
          <input 
            type="checkbox"
            :checked="selectedItems.includes(bill.billNo)"
            @change="(e) => handleSelectItem(e, bill.billNo)"
            class="w-4 h-4 cursor-pointer accent-[#9B51F5]"
          />
        </div>
        <div>{{ bill.billNo }}</div>
        <div>{{ bill.projectNo }}</div>
        <div>{{ bill.shipmentNo }}</div>
        <div>{{ bill.amount }}</div>
        <div>{{ bill.currency }}</div>
        <div>{{ bill.status }}</div>
        <div>{{ bill.dueDate }}</div>
        <div>{{ bill.createdDate }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const activeTab = ref('all');
const selectedItems = ref<string[]>([]);

const tabs = [
  { key: 'all', label: 'All', count: 25 },
  { key: 'waiting', label: 'Pending for Invoice', count: 12 },
  { key: 'invoiced', label: 'Invoiced', count: 8 },
  { key: 'pending', label: 'Pending', count: 5 }
];

const bills = ref([
  {
    billNo: 'INV20240101001',
    shipmentNo: 'SHP20240101001',
    projectNo: 'PRJ20240101001',
    billType: 'Invoice',
    amount: '1000.00',
    currency: 'USD',
    status: 'Pending for Invoice',
    dueDate: '2024-02-01',
    createdDate: '2024-01-01'
  },
  {
    billNo: 'INV20240102002',
    shipmentNo: 'SHP20240102002',
    projectNo: 'PRJ20240102002',
    billType: 'Credit Note',
    amount: '500.00',
    currency: 'USD',
    status: 'Invoiced',
    dueDate: '2024-02-02',
    createdDate: '2024-01-02'
  },
  {
    billNo: 'INV20240103003',
    shipmentNo: 'SHP20240103003',
    projectNo: 'PRJ20240103003',
    billType: 'Invoice',
    amount: '750.00',
    currency: 'USD',
    status: 'Pending',
    dueDate: '2024-02-03',
    createdDate: '2024-01-03'
  }
]);

const filters = ref({
  invoiceNo: '',
  projectNo: '',
  shipmentNo: '',
  dateIssued: '',
  dueDate: ''
});

const filteredBills = computed(() => {
  return bills.value.filter(bill => {
    if (activeTab.value === 'all') return true;
    if (activeTab.value === 'waiting') return bill.status === 'Pending for Invoice';
    if (activeTab.value === 'invoiced') return bill.status === 'Invoiced';
    if (activeTab.value === 'pending') return bill.status === 'Pending';
    return true;
  });
});

const handleSelectAll = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.checked) {
    selectedItems.value = filteredBills.value.map(bill => bill.billNo);
  } else {
    selectedItems.value = [];
  }
};

const handleSelectItem = (e: Event, billNo: string) => {
  const target = e.target as HTMLInputElement;
  if (target.checked) {
    selectedItems.value.push(billNo);
  } else {
    selectedItems.value = selectedItems.value.filter(id => id !== billNo);
  }
};
</script> 