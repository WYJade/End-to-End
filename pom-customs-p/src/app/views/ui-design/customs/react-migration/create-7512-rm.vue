<template>
  <div class="create-7512-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <div class="flex items-center gap-3">
        <button 
          @click="onBack"
          class="bg-transparent border-none text-white cursor-pointer text-xl flex items-center p-1"
        >
          ←
        </button>
        <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
          Create Form 7512
        </h2>
      </div>
    </div>

    <form @submit.prevent="submitForm" class="space-y-6">
      <!-- Transportation Type -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">TRANSPORTATION TYPE</div>
        <div class="grid grid-cols-3 gap-6">
          <div class="flex items-center gap-4">
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="radio" v-model="form.transportType" value="IT" class="sr-only peer" required>
              <div class="w-11 h-6 bg-[#333847] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              <span class="ml-3 text-sm font-medium text-white">Immediate Transport (IT)</span>
            </label>
          </div>

          <div class="flex items-center gap-4">
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="radio" v-model="form.transportType" value="TE" class="sr-only peer">
              <div class="w-11 h-6 bg-[#333847] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              <span class="ml-3 text-sm font-medium text-white">Transportation and Exportation (TE)</span>
            </label>
          </div>

          <div class="flex items-center gap-4">
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="radio" v-model="form.transportType" value="IE" class="sr-only peer">
              <div class="w-11 h-6 bg-[#333847] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              <span class="ml-3 text-sm font-medium text-white">Immediate Export (IE)</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Entities Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">ENTITIES INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">From (Port of Origin)<span class="text-red-500">*</span></label>
            <input
              v-model="form.portOfOrigin"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">To (Port of Destination)<span class="text-red-500">*</span></label>
            <input
              v-model="form.portOfDestination"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Bonded Carrier<span class="text-red-500">*</span></label>
            <input
              v-model="form.bondedCarrier"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Entry Number</label>
            <input
              v-model="form.entryNumber"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Vessel/Carrier</label>
            <input
              v-model="form.vessel"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Foreign Port of Lading</label>
            <input
              v-model="form.foreignPortOfLading"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">CBP Port Director</label>
            <input
              v-model="form.cbpPortDirector"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Consignee</label>
            <input
              v-model="form.consignee"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- New Transportation Details Section -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">TRANSPORTATION DETAILS</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Mode of Transportation</label>
            <select
              v-model="form.transportationMode"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select mode</option>
              <option value="vessel">Vessel</option>
              <option value="rail">Rail</option>
              <option value="truck">Truck</option>
              <option value="air">Air</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Estimated Departure Date</label>
            <input
              v-model="form.departureDate"
              type="date"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Expected Transit Time (Days)</label>
            <input
              v-model="form.transitTime"
              type="number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Merchandise Description -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="flex justify-between items-center mb-4">
          <div class="text-xs not-italic font-medium leading-4 text-gray-300">MERCHANDISE</div>
          <button
            type="button"
            @click="addMerchandise"
            class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
          >
            + Add Merchandise
          </button>
        </div>

        <div v-for="(item, index) in form.merchandise" :key="index" class="mb-6 pb-6 border-b border-[#333847] last:border-0">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">Description<span class="text-red-500">*</span></label>
              <textarea
                v-model="item.description"
                required
                rows="3"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 text-white border-0"
              ></textarea>
            </div>

            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">Quantity<span class="text-red-500">*</span></label>
              <input
                v-model="item.quantity"
                type="number"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>

            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">Weight (lbs)<span class="text-red-500">*</span></label>
              <input
                v-model="item.weight"
                type="number"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>

            <div class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">Value ($)<span class="text-red-500">*</span></label>
              <input
                v-model="item.value"
                type="number"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>
          
          <button 
            type="button"
            @click="removeMerchandise(index)"
            class="mt-4 text-red-500 text-sm hover:text-red-400"
          >
            Remove
          </button>
        </div>
      </div>

      <!-- Authorization -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">AUTHORIZATION</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Importer Authorization<span class="text-red-500">*</span></label>
            <input
              v-model="form.importerAuth"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Bond Carrier Authorization<span class="text-red-500">*</span></label>
            <input
              v-model="form.bondCarrierAuth"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Transportation Details Section -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Seal Numbers</label>
            <input
              v-model="form.sealNumbers"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Car Numbers</label>
            <input
              v-model="form.carNumbers"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">G.O. No.</label>
            <input
              v-model="form.goNumber"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Date of Filing</label>
            <input
              v-model="form.dateOfFiling"
              type="date"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Conveyance</label>
            <input
              v-model="form.conveyance"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Inspector</label>
            <input
              v-model="form.inspector"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Submit Buttons -->
      <div class="flex justify-end space-x-4">
        <button
          type="button"
          @click="onBack"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-200"
        >
          Submit
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

interface MerchandiseItem {
  description: string;
  quantity: number;
  weight: number;
  value: number;
}

interface FormData {
  transportType: string;
  portOfOrigin: string;
  portOfDestination: string;
  bondedCarrier: string;
  merchandise: MerchandiseItem[];
  importerAuth: string;
  bondCarrierAuth: string;
  entryNumber: string;
  vessel: string;
  foreignPortOfLading: string;
  transportationMode: string;
  departureDate: string;
  transitTime: number;
  cbpPortDirector: string;
  consignee: string;
  sealNumbers: string;
  carNumbers: string;
  goNumber: string;
  dateOfFiling: string;
  conveyance: string;
  inspector: string;
}

const form = ref<FormData>({
  transportType: '',
  portOfOrigin: '',
  portOfDestination: '',
  bondedCarrier: '',
  merchandise: [{
    description: '',
    quantity: 0,
    weight: 0,
    value: 0
  }],
  importerAuth: '',
  bondCarrierAuth: '',
  entryNumber: '',
  vessel: '',
  foreignPortOfLading: '',
  transportationMode: '',
  departureDate: '',
  transitTime: 0,
  cbpPortDirector: '',
  consignee: '',
  sealNumbers: '',
  carNumbers: '',
  goNumber: '',
  dateOfFiling: '',
  conveyance: '',
  inspector: ''
});

const addMerchandise = () => {
  form.value.merchandise.push({
    description: '',
    quantity: 0,
    weight: 0,
    value: 0
  });
};

const removeMerchandise = (index: number) => {
  form.value.merchandise.splice(index, 1);
};

const submitForm = () => {
  console.log('Form submitted:', form.value);
  // Add form submission logic here
  router.push('/ui-design/customs/react-migration');
};

const onBack = () => {
  router.back();
};
</script> 