<template>
  <div class="create-ocean-ams-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
        Create Ocean AMS
      </h2>
    </div>

    <form @submit.prevent="submitForm" class="space-y-6">
      <!-- Initial Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">INITIAL INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">BL Status Indicator<span class="text-red-500">*</span></label>
            <select
              v-model="form.blStatusIndicator"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Status</option>
              <option value="status1">Status 1</option>
              <option value="status2">Status 2</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">BL Type<span class="text-red-500">*</span></label>
            <select
              v-model="form.blType"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Type</option>
              <option value="type1">Type 1</option>
              <option value="type2">Type 2</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">SCAC Code<span class="text-red-500">*</span></label>
            <input
              v-model="form.scacCode"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Master Bill of Lading Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.masterBillNumber"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">House Bill of Lading Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.houseBillNumber"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Batch Number</label>
            <input
              v-model="form.batchNumber"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Value<span class="text-red-500">*</span></label>
            <input
              v-model="form.value"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex items-center gap-2">
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" v-model="form.isMasterInbound" class="sr-only peer">
              <div class="w-11 h-6 bg-[#333847] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              <span class="ml-3 text-sm font-medium text-white">Is Master In-Bond?</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Transport Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">TRANSPORT INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Carrier Code<span class="text-red-500">*</span></label>
            <select
              v-model="form.carrierCode"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Carrier</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Vessel Name<span class="text-red-500">*</span></label>
            <input
              v-model="form.vesselName"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Vessel Country Code<span class="text-red-500">*</span></label>
            <select
              v-model="form.vesselCountryCode"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Country</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Lloyds IMO</label>
            <input
              v-model="form.lloydsIMO"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Voyage Number<span class="text-red-500">*</span></label>
            <input
              v-model="form.voyageNumber"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Manifest Sequence Number</label>
            <input
              v-model="form.manifestSequenceNumber"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Precarriage Transport Mode Code</label>
            <input
              v-model="form.precarriageTransportMode"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Place of Receipt<span class="text-red-500">*</span></label>
            <input
              v-model="form.placeOfReceipt"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Transport Mode Code<span class="text-red-500">*</span></label>
            <select
              v-model="form.transportModeCode"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Mode</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Ports -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">PORTS</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Port of Loading Code<span class="text-red-500">*</span></label>
            <div class="flex w-full gap-2">
              <input
                v-model="form.portOfLoadingName"
                placeholder="Port Name"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <input
                v-model="form.portOfLoadingCode"
                placeholder="Port Code"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">First Foreign Port Code<span class="text-red-500">*</span></label>
            <div class="flex w-full gap-2">
              <input
                v-model="form.firstForeignPortName"
                placeholder="Port Name"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <input
                v-model="form.firstForeignPortCode"
                placeholder="Port Code"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Last Foreign Port Code<span class="text-red-500">*</span></label>
            <div class="flex w-full gap-2">
              <input
                v-model="form.lastForeignPortName"
                placeholder="Port Name"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <input
                v-model="form.lastForeignPortCode"
                placeholder="Port Code"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Port of Unlading Code<span class="text-red-500">*</span></label>
            <div class="flex w-full gap-2">
              <input
                v-model="form.portOfUnladingName"
                placeholder="Port Name"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <input
                v-model="form.portOfUnladingCode"
                placeholder="Port Code"
                required
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">US Destination Port</label>
            <div class="flex w-full gap-2">
              <input
                v-model="form.usDestinationPortName"
                placeholder="Port Name"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <input
                v-model="form.usDestinationPortCode"
                placeholder="Port Code"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Foreign Destination Port</label>
            <div class="flex w-full gap-2">
              <input
                v-model="form.foreignDestinationPortName"
                placeholder="Port Name"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <input
                v-model="form.foreignDestinationPortCode"
                placeholder="Port Code"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Measurements -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">MEASUREMENTS</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Weight<span class="text-red-500">*</span></label>
            <input
              v-model="form.weight"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Weight Unit<span class="text-red-500">*</span></label>
            <select
              v-model="form.weightUnit"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Unit</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Volume</label>
            <input
              v-model="form.volume"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Volume Unit</label>
            <select
              v-model="form.volumeUnit"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Unit</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Miscellaneous Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">MISCELLANEOUS INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Estimated Arrival Date<span class="text-red-500">*</span></label>
            <input
              type="date"
              v-model="form.estimatedArrivalDate"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Manifest Quantity<span class="text-red-500">*</span></label>
            <input
              v-model="form.manifestQuantity"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Manifest Unit Code<span class="text-red-500">*</span></label>
            <select
              v-model="form.manifestUnitCode"
              required
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select Unit Code</option>
            </select>
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Payment Method</label>
            <input
              v-model="form.paymentMethod"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">In-Bond Carrier Code</label>
            <input
              v-model="form.inboundCarrierCode"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">In-Bond Entry Type</label>
            <input
              v-model="form.inboundEntryType"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">In-Bond Number</label>
            <input
              v-model="form.inboundNumber"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">In-Bond Transport Mode Code</label>
            <input
              v-model="form.inboundTransportModeCode"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">In-Bond Vessel Name</label>
            <input
              v-model="form.inboundVesselName"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Paperless In-Bond Number</label>
            <input
              v-model="form.paperlessInboundNumber"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Bonded Carrier Identifier</label>
            <input
              v-model="form.bondedCarrierIdentifier"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Second Notify Party 1</label>
            <input
              v-model="form.secondNotifyParty1"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Second Notify Party 2</label>
            <input
              v-model="form.secondNotifyParty2"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>

          <div class="flex items-center gap-2">
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" v-model="form.isBTAFDA" class="sr-only peer">
              <div class="w-11 h-6 bg-[#333847] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              <span class="ml-3 text-sm font-medium text-white">Is BTA FDA?</span>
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

const router = useRouter();

const form = ref({
  // Initial Information
  blStatusIndicator: '',
  blType: '',
  scacCode: '',
  masterBillNumber: '',
  houseBillNumber: '',
  batchNumber: '',
  value: '',
  isMasterInbound: false,

  // Transport Information
  carrierCode: '',
  vesselName: '',
  vesselCountryCode: '',
  lloydsIMO: '',
  voyageNumber: '',
  manifestSequenceNumber: '',
  precarriageTransportMode: '',
  placeOfReceipt: '',
  transportModeCode: '',

  // Ports
  portOfLoadingName: '',
  portOfLoadingCode: '',
  firstForeignPortName: '',
  firstForeignPortCode: '',
  lastForeignPortName: '',
  lastForeignPortCode: '',
  portOfUnladingName: '',
  portOfUnladingCode: '',
  usDestinationPortName: '',
  usDestinationPortCode: '',
  foreignDestinationPortName: '',
  foreignDestinationPortCode: '',

  // Measurements
  weight: '',
  weightUnit: '',
  volume: '',
  volumeUnit: '',

  // Miscellaneous Information
  estimatedArrivalDate: '',
  manifestQuantity: '',
  manifestUnitCode: '',
  paymentMethod: '',
  inboundCarrierCode: '',
  inboundEntryType: '',
  inboundNumber: '',
  inboundTransportModeCode: '',
  inboundVesselName: '',
  paperlessInboundNumber: '',
  bondedCarrierIdentifier: '',
  secondNotifyParty1: '',
  secondNotifyParty2: '',
  isBTAFDA: false
});

const submitForm = () => {
  console.log('Form submitted:', form.value);
  // Add form submission logic here
  router.push('/ui-design/customs/ocean-ams');
};

const cancel = () => {
  router.push('/ui-design/customs/ocean-ams');
};
</script> 