<template>
  <div class="tracking-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
        Tracking & Reporting
      </h2>
      <div class="flex gap-2">
        <button 
          @click="exportReport"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200"
        >
          Export Report
        </button>
      </div>
    </div>

    <!-- Date Range and Filters -->
    <div class="bg-[#23262F] p-4 rounded-lg mb-6">
      <div class="flex justify-start mb-4">
        <span class="text-xs not-italic font-medium leading-4 text-gray-300">FILTERS</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="flex flex-col items-start gap-1">
          <label class="block text-sm font-normal text-white mb-1">Date Range</label>
          <input
            type="date"
            v-model="filters.startDate"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          />
        </div>
        <div class="flex flex-col items-start gap-1">
          <label class="block text-sm font-normal text-white mb-1">To</label>
          <input
            type="date"
            v-model="filters.endDate"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          />
        </div>
        <div class="flex flex-col items-start gap-1">
          <label class="block text-sm font-normal text-white mb-1">Carrier</label>
          <select
            v-model="filters.carrier"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          >
            <option value="">All Carriers</option>
            <option value="fedex">FedEx</option>
            <option value="dhl">DHL</option>
            <option value="ups">UPS</option>
          </select>
        </div>
        <div class="flex flex-col items-start gap-1">
          <label class="block text-sm font-normal text-white mb-1">Status</label>
          <select
            v-model="filters.status"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          >
            <option value="">All Statuses</option>
            <option value="in_transit">In Transit</option>
            <option value="delivered">Delivered</option>
            <option value="delayed">Delayed</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Metrics Dashboard -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div class="bg-[#23262F] p-6 rounded-lg">
        <h3 class="text-xs font-medium text-gray-300 mb-4">ORDER VOLUME</h3>
        <div class="h-64">
          <!-- Chart component would go here -->
          <div class="w-full h-full bg-[#333847] rounded-lg"></div>
        </div>
      </div>
      <div class="bg-[#23262F] p-6 rounded-lg">
        <h3 class="text-xs font-medium text-gray-300 mb-4">PARCEL TYPES</h3>
        <div class="h-64">
          <!-- Chart component would go here -->
          <div class="w-full h-full bg-[#333847] rounded-lg"></div>
        </div>
      </div>
      <div class="bg-[#23262F] p-6 rounded-lg">
        <h3 class="text-xs font-medium text-gray-300 mb-4">DELIVERY PERFORMANCE</h3>
        <div class="h-64">
          <!-- Chart component would go here -->
          <div class="w-full h-full bg-[#333847] rounded-lg"></div>
        </div>
      </div>
    </div>

    <!-- Active Shipments -->
    <div class="bg-[#23262F] rounded-lg p-6 mb-6">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-xs font-medium text-gray-300">ACTIVE SHIPMENTS</h3>
      </div>
      <table class="w-full">
        <thead>
          <tr class="text-left text-sm text-gray-400">
            <th class="pb-4">Tracking Number</th>
            <th class="pb-4">Carrier</th>
            <th class="pb-4">Status</th>
            <th class="pb-4">Origin</th>
            <th class="pb-4">Destination</th>
            <th class="pb-4">Est. Delivery</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="shipment in activeShipments" 
            :key="shipment.trackingNumber"
            @click="viewTracking(shipment.trackingNumber)"
            class="cursor-pointer hover:bg-[#333847] transition-colors duration-200"
          >
            <td class="py-4">{{ shipment.trackingNumber }}</td>
            <td class="py-4">{{ shipment.carrier }}</td>
            <td class="py-4">
              <span :class="getStatusClass(shipment.status)" class="px-2 py-1 rounded-full text-xs">
                {{ shipment.status }}
              </span>
            </td>
            <td class="py-4">{{ shipment.origin }}</td>
            <td class="py-4">{{ shipment.destination }}</td>
            <td class="py-4">{{ shipment.estimatedDelivery }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Recent Activity -->
    <div class="bg-[#23262F] rounded-lg p-6">
      <h3 class="text-xs font-medium text-gray-300 mb-4">RECENT ACTIVITY</h3>
      <div class="space-y-4">
        <div 
          v-for="activity in recentActivity" 
          :key="activity.id"
          @click="viewTracking(activity.trackingNumber)"
          class="flex items-start cursor-pointer hover:bg-[#333847] p-2 rounded-lg transition-colors duration-200"
        >
          <div class="w-2 h-2 mt-2 rounded-full bg-blue-600 mr-4"></div>
          <div>
            <p class="text-sm text-white">{{ activity.description }}</p>
            <p class="text-xs text-gray-400">{{ activity.timestamp }}</p>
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

const filters = ref({
  startDate: '',
  endDate: '',
  carrier: '',
  status: ''
});

const activeShipments = ref([
  {
    trackingNumber: 'FDX123456789',
    carrier: 'FedEx',
    status: 'in_transit',
    origin: 'Los Angeles, CA',
    destination: 'New York, NY',
    estimatedDelivery: '2024-03-25'
  },
  // Add more sample shipments
]);

const recentActivity = ref([
  {
    id: 1,
    trackingNumber: 'FDX123456789',
    description: 'Package arrived at sorting facility',
    timestamp: '10 minutes ago'
  },
  // Add more sample activities
]);

const getStatusClass = (status: string) => {
  const classes = {
    in_transit: 'bg-blue-500/20 text-blue-500',
    delivered: 'bg-green-500/20 text-green-500',
    delayed: 'bg-red-500/20 text-red-500'
  };
  return classes[status as keyof typeof classes] || '';
};

const viewTracking = (trackingNumber: string) => {
  router.push(`/ui-design/pom-depot/tracking/${trackingNumber}`);
};

const exportReport = () => {
  // Implement export functionality
  console.log('Exporting report...');
};
</script> 