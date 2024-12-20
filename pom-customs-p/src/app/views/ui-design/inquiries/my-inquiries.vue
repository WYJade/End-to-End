<template>
  <div class="min-h-screen bg-[#1B1C23] text-white p-6">
    <!-- Left Panel - Main Inquiries -->
    <div class="grid grid-cols-1 lg:grid-cols-[1fr,350px] gap-6">
      <div class="bg-[#23262F] rounded-lg p-6">
        <div class="mb-6">
          <h1 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
            Welcome to the list of inquiries
          </h1>
        </div>

        <div v-if="!hasInquiries" class="text-center py-8">
          <p class="text-[#88898B] mb-4">
            Here will be a list of inquiries created by you to which our freight forwarders will be able to submit offers.
          </p>
          <p class="text-[#88898B] mb-6">
            You don't have any inquiries yet, to create your first inquiry, click the green button below.
          </p>
          <button 
            @click="navigateToNewInquiry"
            class="py-2 px-6 flex items-center justify-center gap-2 mx-auto rounded-lg font-medium leading-5 text-sm text-white bg-[#9B51F5] hover:bg-[#8B41E5] transition-colors duration-200"
          >
            <i class="fas fa-plus"></i> Create your first inquiry
          </button>
        </div>

        <div v-else class="inquiries-list">
          <!-- Future inquiry list items will go here -->
        </div>
      </div>

      <!-- Right Panel - Archived Inquiries -->
      <div class="bg-[#23262F] rounded-lg p-6">
        <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] text-lg mb-4">
          Welcome to the archived inquiry list
        </h2>
        
        <p class="text-[#88898B] text-sm mb-6">
          Here you will find inquiries that have been archived by you or for which you have already selected an offer
        </p>

        <!-- Filter Section -->
        <div class="space-y-4 mb-6">
          <div class="flex flex-col gap-1">
            <label class="block text-sm font-normal text-white mb-1">Filter inquiries:</label>
            <input 
              type="text" 
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              placeholder="e.g. 'SH230213R238'" 
              v-model="filterQuery"
            >
          </div>

          <div class="flex flex-col gap-1">
            <label class="block text-sm font-normal text-white mb-1">Items per page:</label>
            <select 
              v-model="itemsPerPage"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="20">20</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>
        </div>

        <!-- Pagination -->
        <div class="flex flex-col items-center gap-2">
          <div class="text-[#88898B] text-sm">
            Displayed {{ displayedRange }} of {{ totalItems }}
          </div>
          <div class="flex gap-2">
            <button 
              class="p-2 bg-[#333847] hover:bg-[#4A4D5A] rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="currentPage === 1"
            >
              <i class="fas fa-angle-double-left"></i>
            </button>
            <button 
              class="p-2 bg-[#333847] hover:bg-[#4A4D5A] rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="currentPage === 1"
            >
              <i class="fas fa-angle-left"></i>
            </button>
            <button 
              class="p-2 bg-[#333847] hover:bg-[#4A4D5A] rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="isLastPage"
            >
              <i class="fas fa-angle-right"></i>
            </button>
            <button 
              class="p-2 bg-[#333847] hover:bg-[#4A4D5A] rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="isLastPage"
            >
              <i class="fas fa-angle-double-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';
import { useRouter } from 'vue-router';

export default defineComponent({
  name: 'MyInquiries',
  setup() {
    const router = useRouter();
    const hasInquiries = ref(false);
    const filterQuery = ref('');
    const itemsPerPage = ref(20);
    const currentPage = ref(1);
    const totalItems = ref(0);

    const navigateToNewInquiry = () => {
      router.push('/ui-design/inquiry/new');
    };

    const displayedRange = computed(() => {
      if (totalItems.value === 0) return '0 - 0';
      const start = (currentPage.value - 1) * itemsPerPage.value + 1;
      const end = Math.min(start + itemsPerPage.value - 1, totalItems.value);
      return `${start} - ${end}`;
    });

    const isLastPage = computed(() => {
      return currentPage.value * itemsPerPage.value >= totalItems.value;
    });

    return {
      hasInquiries,
      navigateToNewInquiry,
      filterQuery,
      itemsPerPage,
      currentPage,
      totalItems,
      displayedRange,
      isLastPage,
    };
  },
});
</script>

<style scoped>
/* Remove any existing styles as we're using Tailwind classes */
</style> 