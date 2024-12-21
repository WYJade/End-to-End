<template>
  <div class="min-h-screen bg-[#1B1C23] text-white p-6">
    <!-- Header with Back Button and Title -->
    <div class="flex items-center gap-4 mb-6">
      <button
        @click="$router.push('/ui-design/accounting')"
        class="bg-transparent border-none text-white cursor-pointer text-2xl"
      >
        ←
      </button>

      <div class="flex flex-1 items-center justify-between">
        <div class="flex items-center gap-4">
          <h2 class="text-white text-xl font-medium leading-7 tracking-tight">
            Invoice #{{ invoice.invoiceNo }}
          </h2>
          <div class="text-[#28c76f] bg-[#28c76f1f] px-3 py-1 rounded text-sm font-normal border border-[#28c76f33]">
            Pending for Invoice
          </div>
        </div>

        <div class="flex gap-3">
          <button
            class="bg-[#9B51F5] text-white border-none rounded-lg px-4 py-2 flex items-center gap-2 cursor-pointer text-sm hover:bg-[#8347d1]"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
            </svg>
            Edit
          </button>
          <button
            class="bg-[#9B51F5] text-white border-none rounded-lg px-4 py-2 cursor-pointer text-sm hover:bg-[#8347d1]"
          >
            Download PDF
          </button>
        </div>
      </div>
    </div>

    <!-- Invoice Details Card -->
    <div class="bg-[#23262F] p-6 rounded-lg border border-[#333847] mb-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Invoice Details -->
        <div class="space-y-4">
          <div>
            <div class="text-[#a2a3b7] text-xs font-medium uppercase mb-2">INVOICE DETAILS</div>
            <div class="text-white">{{ invoice.orderReference }}</div>
          </div>
          <div>
            <div class="text-[#a2a3b7] text-xs font-medium uppercase mb-2">DUE DATE</div>
            <div class="text-white">{{ invoice.dueDate }}</div>
          </div>
        </div>

        <!-- Project Details -->
        <div class="space-y-4">
          <div>
            <div class="text-[#a2a3b7] text-xs font-medium uppercase mb-2">PROJECT NO.</div>
            <div class="text-white">PRJ-2024-001</div>
          </div>
          <div>
            <div class="text-[#a2a3b7] text-xs font-medium uppercase mb-2">DATE ISSUED</div>
            <div class="text-white">{{ invoice.dateIssued }}</div>
          </div>
        </div>

        <!-- Additional Details -->
        <div class="space-y-4">
          <div>
            <div class="text-[#a2a3b7] text-xs font-medium uppercase mb-2">SHIPMENT NO.</div>
            <div class="text-white">SHP-2024-001</div>
          </div>
          <div>
            <div class="text-[#a2a3b7] text-xs font-medium uppercase mb-2">PAYMENT TERMS</div>
            <div class="text-white">{{ invoice.paymentTerms }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Cost Tables -->
    <div class="space-y-6">
      <!-- Product Costs -->
      <div class="bg-[#23262F] p-6 rounded-lg border border-[#333847]">
        <div class="text-[#a2a3b7] text-xs font-medium uppercase mb-4">PRODUCT COSTS</div>
        <table class="w-full">
          <thead>
            <tr class="border-b border-[#333847]">
              <th class="text-left py-3 text-[#88898B] font-medium w-[40%]">DESCRIPTION</th>
              <th class="text-left py-3 text-[#88898B] font-medium">QUANTITY</th>
              <th class="text-left py-3 text-[#88898B] font-medium">UNIT PRICE</th>
              <th class="text-left py-3 text-[#88898B] font-medium">AMOUNT</th>
              <th class="text-left py-3 text-[#88898B] font-medium">NOTE</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in lineItems" :key="index" class="border-b border-[#333847]">
              <td class="py-4">{{ item.description }}</td>
              <td class="py-4">{{ item.quantity }}</td>
              <td class="py-4">${{ item.unitPrice.toFixed(2) }}</td>
              <td class="py-4">${{ item.amount.toFixed(2) }}</td>
              <td class="py-4"></td>
            </tr>
            <tr class="bg-[#1B1C23]">
              <td class="py-4 font-bold">Product Cost Subtotal:</td>
              <td></td>
              <td></td>
              <td class="py-4 font-bold">${{ productCostSubtotal.toFixed(2) }}</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Shipment Costs -->
      <div class="bg-[#23262F] p-6 rounded-lg border border-[#333847]">
        <div class="text-[#a2a3b7] text-xs font-medium uppercase mb-4">SHIPMENT COSTS</div>
        <table class="w-full">
          <thead>
            <tr class="border-b border-[#333847]">
              <th class="text-left py-3 text-[#88898B] font-medium w-[40%]">DESCRIPTION</th>
              <th class="text-left py-3 text-[#88898B] font-medium">QUANTITY</th>
              <th class="text-left py-3 text-[#88898B] font-medium">UNIT PRICE</th>
              <th class="text-left py-3 text-[#88898B] font-medium">AMOUNT</th>
              <th class="text-left py-3 text-[#88898B] font-medium">NOTE</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(cost, index) in shipmentCosts" :key="index" class="border-b border-[#333847]">
              <td class="py-4">{{ cost.description }}</td>
              <td class="py-4">{{ cost.quantity }}</td>
              <td class="py-4">${{ cost.unitPrice.toFixed(2) }}</td>
              <td class="py-4">${{ cost.amount.toFixed(2) }}</td>
              <td class="py-4"></td>
            </tr>
            <tr class="bg-[#1B1C23]">
              <td class="py-4 font-bold">Shipment Cost Subtotal:</td>
              <td></td>
              <td></td>
              <td class="py-4 font-bold">${{ shipmentCostSubtotal.toFixed(2) }}</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Customs Costs -->
      <div class="bg-[#23262F] p-6 rounded-lg border border-[#333847]">
        <div class="text-[#a2a3b7] text-xs font-medium uppercase mb-4">CUSTOMS COSTS</div>
        <table class="w-full">
          <thead>
            <tr class="border-b border-[#333847]">
              <th class="text-left py-3 text-[#88898B] font-medium w-[40%]">DESCRIPTION</th>
              <th class="text-left py-3 text-[#88898B] font-medium">QUANTITY</th>
              <th class="text-left py-3 text-[#88898B] font-medium">UNIT PRICE</th>
              <th class="text-left py-3 text-[#88898B] font-medium">AMOUNT</th>
              <th class="text-left py-3 text-[#88898B] font-medium">NOTE</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(cost, index) in customsCosts" :key="index" class="border-b border-[#333847]">
              <td class="py-4">{{ cost.description }}</td>
              <td class="py-4">{{ cost.quantity }}</td>
              <td class="py-4">${{ cost.unitPrice.toFixed(2) }}</td>
              <td class="py-4">${{ cost.amount.toFixed(2) }}</td>
              <td class="py-4"></td>
            </tr>
            <tr class="bg-[#1B1C23]">
              <td class="py-4 font-bold">Customs Cost Subtotal:</td>
              <td></td>
              <td></td>
              <td class="py-4 font-bold">${{ customsCostSubtotal.toFixed(2) }}</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Totals Section -->
      <div class="bg-[#23262F] p-6 rounded-lg border border-[#333847]">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Payment Method -->
          <div>
            <div class="text-[#88898B] text-xs font-medium uppercase mb-4">PAYMENT METHOD</div>
            <div class="text-white">{{ invoice.paymentMethod }}</div>
          </div>

          <!-- Totals -->
          <div class="space-y-3">
            <div class="flex justify-between text-white">
              <span>Subtotal:</span>
              <span>${{ subtotal.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-white">
              <span>Tax (5%):</span>
              <span>${{ tax.toFixed(2) }}</span>
            </div>
            <div class="h-px bg-[#333847] my-2"></div>
            <div class="flex justify-between text-white font-bold">
              <span>Total:</span>
              <span>${{ total.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex justify-end gap-4">
        <button
          @click="$router.push('/ui-design/accounting')"
          class="bg-[#1B1C23] text-white border border-[#333847] rounded-lg px-6 py-2 cursor-pointer text-sm hover:bg-[#2c2d35]"
        >
          Cancel
        </button>
        <button
          @click="handleSubmit"
          class="bg-[#9B51F5] text-white border-none rounded-lg px-6 py-2 cursor-pointer text-sm hover:bg-[#8347d1]"
        >
          Submit
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

// Mock data
const invoice = ref({
  invoiceNo: 'INV001',
  orderReference: 'ORD-2024-0123',
  dateIssued: '2024-02-20',
  dueDate: '2024-04-19',
  paymentTerms: 'Net 30',
  paymentMethod: 'Bank Transfer'
});

const lineItems = ref([
  {
    description: 'Product A',
    quantity: 5,
    unitPrice: 10000,
    amount: 50000
  },
  {
    description: 'Product B',
    quantity: 3,
    unitPrice: 15000,
    amount: 45000
  }
]);

const shipmentCosts = ref([
  {
    description: 'Basic freight',
    quantity: 1,
    unitPrice: 1000,
    amount: 1000
  },
  {
    description: 'Additional handling surcharge - dimension',
    quantity: 1,
    unitPrice: 100,
    amount: 100
  },
  // ... other shipment costs
]);

const customsCosts = ref([
  {
    description: 'Customs Declaration Fee (for export)',
    quantity: 1,
    unitPrice: 300,
    amount: 300
  },
  {
    description: 'Documentation Fee',
    quantity: 1,
    unitPrice: 180,
    amount: 180
  },
  // ... other customs costs
]);

// Computed values
const productCostSubtotal = computed(() => {
  return lineItems.value.reduce((sum, item) => sum + item.amount, 0);
});

const shipmentCostSubtotal = computed(() => {
  return shipmentCosts.value.reduce((sum, cost) => sum + cost.amount, 0);
});

const customsCostSubtotal = computed(() => {
  return customsCosts.value.reduce((sum, cost) => sum + cost.amount, 0);
});

const subtotal = computed(() => {
  return productCostSubtotal.value + shipmentCostSubtotal.value + customsCostSubtotal.value;
});

const tax = computed(() => subtotal.value * 0.05);
const total = computed(() => subtotal.value + tax.value);

const handleSubmit = () => {
  // Handle submit logic here
  router.push('/ui-design/accounting');
};
</script> 