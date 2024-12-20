<template>
  <div class="ocean-ams-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
        Ocean AMS
      </h2>
      <button 
        @click="createAMS"
        class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
      >
        + Create
      </button>
    </div>

    <!-- Search Filters -->
    <div class="bg-[#23262F] p-6 rounded-lg mb-6">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="flex flex-col">
          <label class="text-sm mb-2">Master Bill of Lading</label>
          <input 
            type="text" 
            placeholder="Ex. SCAC"
            class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>
        
        <div class="flex flex-col">
          <label class="text-sm mb-2">House Bill of Lading</label>
          <input 
            type="text"
            placeholder="Ex. 123456789"
            class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col">
          <label class="text-sm mb-2">Importer of Record</label>
          <input 
            type="text"
            placeholder="Ex. Company ABC"
            class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col">
          <label class="text-sm mb-2">Reference #</label>
          <input 
            type="text"
            placeholder="Ex. 123456789"
            class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col">
          <label class="text-sm mb-2">Vessel</label>
          <input 
            type="text"
            placeholder="Ex. ABCDEF"
            class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col">
          <label class="text-sm mb-2">Voyage</label>
          <input 
            type="text"
            class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col">
          <label class="text-sm mb-2">Begin Date</label>
          <input 
            type="date"
            class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>

        <div class="flex flex-col">
          <label class="text-sm mb-2">End Date</label>
          <input 
            type="date"
            class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
          />
        </div>
      </div>

      <div class="mt-6">
        <button class="py-2 px-8 bg-[#333847] text-white rounded-lg hover:bg-[#4A4D5A] transition-colors duration-200">
          SEARCH
        </button>
      </div>
    </div>

    <!-- Sort Options -->
    <div class="flex items-center gap-4 mb-4">
      <span class="text-sm">Sort By:</span>
      <select class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2 h-10 text-white border-0">
        <option value="departure">Departure</option>
      </select>
      <div class="flex items-center gap-2">
        <input type="radio" id="ascending" name="sort" value="ascending" checked>
        <label for="ascending" class="text-sm">Ascending</label>
        <input type="radio" id="descending" name="sort" value="descending" class="ml-4">
        <label for="descending" class="text-sm">Descending</label>
      </div>
    </div>

    <!-- Ocean AMS Filings Table -->
    <div class="bg-[#23262F] rounded-lg p-6">
      <h3 class="text-lg font-medium mb-4">Ocean AMS Filings</h3>
      <table class="w-full">
        <thead>
          <tr class="text-left text-sm text-gray-400">
            <th class="pb-4">MBL</th>
            <th class="pb-4">HBL</th>
            <th class="pb-4">IOR</th>
            <th class="pb-4">Arrival Date</th>
            <th class="pb-4">Units</th>
            <th class="pb-4">Weight</th>
            <th class="pb-4">AMS Submitted</th>
            <th class="pb-4">1C</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="8" class="text-center py-8 text-gray-400">No data available to display</td>
          </tr>
        </tbody>
      </table>
      
      <!-- Pagination -->
      <div class="flex justify-between items-center mt-4">
        <span class="text-sm text-gray-400">0 to 0 of 0</span>
        <div class="flex items-center gap-2">
          <span class="text-sm text-gray-400">Page Size:</span>
          <select class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2 h-8 text-white border-0">
            <option value="10">10</option>
          </select>
          <div class="flex items-center gap-1">
            <button class="p-1 text-gray-400 hover:text-white">&lt;&lt;</button>
            <button class="p-1 text-gray-400 hover:text-white">&lt;</button>
            <span class="text-sm text-gray-400">Page 0 of 0</span>
            <button class="p-1 text-gray-400 hover:text-white">&gt;</button>
            <button class="p-1 text-gray-400 hover:text-white">&gt;&gt;</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Shipment Cargo Details Table -->
    <div class="bg-[#23262F] rounded-lg p-6 mt-6">
      <h3 class="text-lg font-medium mb-4">Shipment Cargo Details</h3>
      <table class="w-full">
        <thead>
          <tr class="text-left text-sm text-gray-400">
            <th class="pb-4">Valid/Invalid</th>
            <th class="pb-4">Line Item</th>
            <th class="pb-4">Container Type</th>
            <th class="pb-4">Container Number</th>
            <th class="pb-4">Seal Number</th>
            <th class="pb-4">Line Item Quantity</th>
            <th class="pb-4">Quantity Unit Code</th>
            <th class="pb-4">Shipment Weight</th>
            <th class="pb-4">Weight Unit Code</th>
            <th class="pb-4">Item Description</th>
            <th class="pb-4">Marks and Numbers</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="11" class="text-center py-8 text-gray-400">No data available to display</td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div class="flex justify-between items-center mt-4">
        <span class="text-sm text-gray-400">0 to 0 of 0</span>
        <div class="flex items-center gap-2">
          <span class="text-sm text-gray-400">Page Size:</span>
          <select class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2 h-8 text-white border-0">
            <option value="10">10</option>
          </select>
          <div class="flex items-center gap-1">
            <button class="p-1 text-gray-400 hover:text-white">&lt;&lt;</button>
            <button class="p-1 text-gray-400 hover:text-white">&lt;</button>
            <span class="text-sm text-gray-400">Page 0 of 0</span>
            <button class="p-1 text-gray-400 hover:text-white">&gt;</button>
            <button class="p-1 text-gray-400 hover:text-white">&gt;&gt;</button>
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

const createAMS = () => {
  // TODO: Implement create AMS functionality
};
</script> 