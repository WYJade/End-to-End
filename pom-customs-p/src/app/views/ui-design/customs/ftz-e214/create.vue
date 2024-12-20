<template>
  <div class="create-ftz-e214-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
        Create FTZ e214
      </h2>
    </div>

    <form @submit.prevent="submitForm" class="space-y-6">
      <!-- Zone Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">ZONE INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">FTZ Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.ftzNumber"
              required
              pattern="[0-9]{1,3}"
              maxlength="3"
              placeholder="Enter FTZ Number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Site ID<span class="text-red-500">*</span></label>
            <input
              v-model="form.siteId"
              required
              pattern="[0-9A-Z]{1,3}"
              maxlength="3"
              placeholder="Enter Site ID"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Port of Entry<span class="text-red-500">*</span></label>
            <input
              v-model="form.portOfEntry"
              required
              pattern="[0-9]{4}"
              maxlength="4"
              placeholder="Enter Port Code"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Header Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">HEADER INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Action Code<span class="text-red-500">*</span></label>
            <select
              v-model="form.actionCode"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Action</option>
              <option value="A">A - Add</option>
              <option value="D">D - Delete</option>
              <option value="R">R - Replace</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Transaction Type<span class="text-red-500">*</span></label>
            <select
              v-model="form.transactionType"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Type</option>
              <option value="01">01 - Admission</option>
              <option value="02">02 - Foreign Trade Zone Transfer</option>
              <option value="03">03 - Concurrence</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Admission Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.admissionNumber"
              required
              pattern="[0-9]{9}"
              maxlength="9"
              placeholder="Enter Admission Number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Estimated Entry Date<span class="text-red-500">*</span></label>
            <input
              v-model="form.estimatedEntryDate"
              type="date"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Applicant Reference Number</label>
            <input
              v-model="form.applicantRefNumber"
              placeholder="Enter Reference Number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">In-Bond Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.inBondNumber"
              required
              pattern="[0-9]{10}"
              maxlength="10"
              placeholder="Enter In-Bond Number"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Party Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">PARTY INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Operator ID<span class="text-red-500">*</span></label>
            <input
              v-model="form.operatorId"
              required
              pattern="[A-Z0-9]{6}"
              maxlength="6"
              placeholder="Enter Operator ID"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Operator Name<span class="text-red-500">*</span></label>
            <input
              v-model="form.operatorName"
              required
              placeholder="Enter Operator Name"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Operator Address<span class="text-red-500">*</span></label>
            <textarea
              v-model="form.operatorAddress"
              required
              rows="3"
              placeholder="Enter Operator Address"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 text-white border-0"
            ></textarea>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Importer ID<span class="text-red-500">*</span></label>
            <input
              v-model="form.importerId"
              required
              pattern="[A-Z0-9]{6}"
              maxlength="6"
              placeholder="Enter Importer ID"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Importer Name<span class="text-red-500">*</span></label>
            <input
              v-model="form.importerName"
              required
              placeholder="Enter Importer Name"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Importer Address<span class="text-red-500">*</span></label>
            <textarea
              v-model="form.importerAddress"
              required
              rows="3"
              placeholder="Enter Importer Address"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 text-white border-0"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- Transportation Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">TRANSPORTATION INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Arrival Date<span class="text-red-500">*</span></label>
            <input
              v-model="form.arrivalDate"
              type="date"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Export Date<span class="text-red-500">*</span></label>
            <input
              v-model="form.exportDate"
              type="date"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Conveyance ID<span class="text-red-500">*</span></label>
            <input
              v-model="form.conveyanceId"
              required
              placeholder="Enter Conveyance ID"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">SCAC Code<span class="text-red-500">*</span></label>
            <input
              v-model="form.scacCode"
              required
              pattern="[A-Z0-9]{4}"
              maxlength="4"
              placeholder="Enter SCAC Code"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Vessel Name<span class="text-red-500">*</span></label>
            <input
              v-model="form.vesselName"
              required
              placeholder="Enter Vessel Name"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Voyage/Flight/Trip<span class="text-red-500">*</span></label>
            <input
              v-model="form.voyageFlightTrip"
              required
              placeholder="Enter Voyage/Flight/Trip"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Loading Port Code<span class="text-red-500">*</span></label>
            <input
              v-model="form.loadingPortCode"
              required
              pattern="[0-9]{4}"
              maxlength="4"
              placeholder="Enter Loading Port Code"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Foreign Port of Lading<span class="text-red-500">*</span></label>
            <input
              v-model="form.foreignPortLading"
              required
              placeholder="Enter Foreign Port"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Manifest Quantity<span class="text-red-500">*</span></label>
            <input
              v-model="form.manifestQuantity"
              required
              type="number"
              step="0.01"
              placeholder="Enter Manifest Quantity"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Merchandise Description -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">MERCHANDISE DESCRIPTION</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Description of Merchandise<span class="text-red-500">*</span></label>
            <textarea
              v-model="form.merchandiseDescription"
              required
              rows="3"
              placeholder="Enter Description"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 text-white border-0"
            ></textarea>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">HTSUS Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.htsusNumber"
              required
              pattern="\d{4}\.\d{2}\.\d{4}"
              placeholder="XXXX.XX.XXXX"
              @input="formatHtsusNumber"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Country of Origin<span class="text-red-500">*</span></label>
            <input
              v-model="form.countryOfOrigin"
              required
              pattern="[A-Z]{2}"
              maxlength="2"
              placeholder="Enter Country Code (ISO-2)"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Manufacturer ID<span class="text-red-500">*</span></label>
            <input
              v-model="form.manufacturerId"
              required
              pattern="[A-Z0-9]{6}"
              maxlength="6"
              placeholder="Enter Manufacturer ID"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Quantity and Value -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">QUANTITY AND VALUE</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Quantity<span class="text-red-500">*</span></label>
            <input
              v-model="form.quantity"
              required
              type="number"
              step="0.01"
              placeholder="Enter Quantity"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Unit of Measure<span class="text-red-500">*</span></label>
            <input
              v-model="form.unitOfMeasure"
              required
              maxlength="3"
              placeholder="Enter Unit of Measure"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Value<span class="text-red-500">*</span></label>
            <input
              v-model="form.value"
              required
              type="number"
              step="0.01"
              placeholder="Enter Value"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Status Designation -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">STATUS DESIGNATION</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex items-center gap-4">
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="radio" v-model="form.status" value="PF" class="sr-only peer" required>
              <div class="w-11 h-6 bg-[#333847] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              <span class="ml-3 text-sm font-medium text-white">Privileged Foreign (PF)</span>
            </label>
          </div>

          <div class="flex items-center gap-4">
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="radio" v-model="form.status" value="NPF" class="sr-only peer">
              <div class="w-11 h-6 bg-[#333847] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              <span class="ml-3 text-sm font-medium text-white">Non-Privileged Foreign (NPF)</span>
            </label>
          </div>

          <div class="flex items-center gap-4">
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="radio" v-model="form.status" value="DOM" class="sr-only peer">
              <div class="w-11 h-6 bg-[#333847] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              <span class="ml-3 text-sm font-medium text-white">Domestic (DOM)</span>
            </label>
          </div>

          <div class="flex items-center gap-4">
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="radio" v-model="form.status" value="ZR" class="sr-only peer">
              <div class="w-11 h-6 bg-[#333847] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              <span class="ml-3 text-sm font-medium text-white">Zone Restricted (ZR)</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Submit Buttons -->
      <div class="flex justify-end space-x-4">
        <button
          type="button"
          @click="cancel"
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
import { transportModes } from '@/data/transport-modes';

const router = useRouter();

const form = ref({
  // Zone Information
  ftzNumber: '',
  siteId: '',
  portOfEntry: '',

  // Header Information
  actionCode: '',
  transactionType: '',
  admissionNumber: '',
  estimatedEntryDate: '',
  applicantRefNumber: '',
  inBondNumber: '',
  
  // Party Information
  operatorId: '',
  operatorName: '',
  operatorAddress: '',
  importerId: '',
  importerName: '',
  importerAddress: '',
  
  // Transportation Information
  arrivalDate: '',
  exportDate: '',
  conveyanceId: '',
  scacCode: '',
  vesselName: '',
  voyageFlightTrip: '',
  loadingPortCode: '',
  foreignPortLading: '',
  manifestQuantity: '',
  
  // ... continue with other fields based on CATAIR specs ...
});

const formatHtsusNumber = (event: Event) => {
  const input = event.target as HTMLInputElement;
  let value = input.value.replace(/\D/g, '');
  
  if (value.length > 10) {
    value = value.slice(0, 10);
  }
  
  if (value.length >= 4) value = value.slice(0, 4) + '.' + value.slice(4);
  if (value.length >= 7) value = value.slice(0, 7) + '.' + value.slice(7);
  
  form.value.htsusNumber = value;
};

const formatIRSNumber = (event: Event) => {
  const input = event.target as HTMLInputElement;
  let value = input.value.replace(/\D/g, '');
  
  if (value.length > 9) {
    value = value.slice(0, 9);
  }
  
  if (value.length >= 2) {
    value = value.slice(0, 2) + '-' + value.slice(2);
  }
  
  form.value.irsNumber = value;
};

const submitForm = () => {
  console.log('Form submitted:', form.value);
  router.push('/ui-design/customs/ftz-e214');
};

const cancel = () => {
  router.push('/ui-design/customs/ftz-e214');
};
</script> 