<template>
  <div class="create-ocean-ams-page min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <div class="flex items-center gap-3">
        <button 
          @click="onBack"
          class="bg-transparent border-none text-white cursor-pointer text-xl flex items-center p-1"
        >
          ←
        </button>
        <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
          Create Ocean AMS
        </h2>
      </div>
    </div>

    <div class="space-y-6">
      <!-- Shipper Info -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">PARTY INFORMATION</div>
        <div class="grid grid-cols-3 gap-6">
          <!-- Shipper Column -->
          <div>
            <h3 class="text-sm font-normal text-white mb-4">Shipper Info</h3>
            <div class="space-y-6">
              <input 
                v-model="form.shipperCompanyName"
                type="text"
                placeholder="Company Name"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <input 
                v-model="form.shipperAddress"
                type="text"
                placeholder="Address"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="form.shipperCity"
                  type="text"
                  placeholder="City"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.shipperCountry"
                  type="text"
                  placeholder="Country"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="form.shipperState"
                  type="text"
                  placeholder="State/Province"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.shipperZipCode"
                  type="text"
                  placeholder="Zip Code"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="form.shipperContact"
                  type="text"
                  placeholder="Contact Name"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.shipperPhone"
                  type="text"
                  placeholder="Contact Phone"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
            </div>
          </div>

          <!-- Consignee Column -->
          <div>
            <h3 class="text-sm font-normal text-white mb-4">Consignee Info</h3>
            <div class="space-y-6">
              <input 
                v-model="form.consigneeCompanyName"
                type="text"
                placeholder="Company Name"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <input 
                v-model="form.consigneeAddress"
                type="text"
                placeholder="Address"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="form.consigneeCity"
                  type="text"
                  placeholder="City"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.consigneeCountry"
                  type="text"
                  placeholder="Country"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="form.consigneeState"
                  type="text"
                  placeholder="State/Province"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.consigneeZipCode"
                  type="text"
                  placeholder="Zip Code"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="form.consigneeContact"
                  type="text"
                  placeholder="Contact Name"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.consigneePhone"
                  type="text"
                  placeholder="Contact Phone"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
            </div>
          </div>

          <!-- Notify Column -->
          <div>
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-sm font-normal text-white">Notify Info</h3>
              <button
                @click="showAlsoNotify = true"
                class="bg-transparent border border-[#9B51F5] text-[#9B51F5] px-3 py-1 rounded text-xs cursor-pointer"
              >
                Also Notify Info
              </button>
            </div>
            <div class="space-y-6">
              <input 
                v-model="form.notifyCompanyName"
                type="text"
                placeholder="Company Name"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <input 
                v-model="form.notifyAddress"
                type="text"
                placeholder="Address"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="form.notifyCity"
                  type="text"
                  placeholder="City"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.notifyCountry"
                  type="text"
                  placeholder="Country"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="form.notifyState"
                  type="text"
                  placeholder="State/Province"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.notifyZipCode"
                  type="text"
                  placeholder="Zip Code"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="form.notifyContact"
                  type="text"
                  placeholder="Contact Name"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.notifyPhone"
                  type="text"
                  placeholder="Contact Phone"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Initial Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">INITIAL INFORMATION</div>
        <div class="grid grid-cols-4 gap-4">
          <div v-for="field in initialFields" :key="field.label" class="flex flex-col gap-2">
            <label class="block text-sm font-normal text-white mb-1">{{ field.label }}</label>
            <input 
              v-model="form[field.key]"
              type="text"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
          <div class="flex items-center gap-2">
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" v-model="form.isMasterIssued" class="sr-only peer">
              <div class="w-11 h-6 bg-[#333847] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              <span class="ml-3 text-sm font-medium text-white">Is Master Issued?</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Transport Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">TRANSPORT INFORMATION</div>
        <div class="grid grid-cols-4 gap-4">
          <div v-for="field in transportFields" :key="field.label" class="flex flex-col gap-2">
            <label class="block text-sm font-normal text-white mb-1">{{ field.label }}</label>
            <input 
              v-model="form[field.key]"
              type="text"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Container Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="flex justify-between items-center mb-4">
          <div class="text-xs not-italic font-medium leading-4 text-gray-300">CONTAINER INFORMATION</div>
          <button
            @click="handleAddContainer"
            class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
          >
            <span>+</span>
            <span>Add Container</span>
          </button>
        </div>

        <div v-for="(container, index) in containers" :key="index" class="mb-4 flex gap-2">
          <div class="grid grid-cols-9 gap-2 flex-1">
            <div v-for="field in containerFields" :key="field.key" class="flex flex-col gap-1">
              <label class="block text-sm font-normal text-white mb-1">{{ field.label }}</label>
              <input 
                v-if="!field.isSelect"
                v-model="container[field.key]"
                type="text"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <select
                v-else
                v-model="container[field.key]"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              >
                <option value="">Select {{ field.label }}</option>
                <option v-for="opt in field.options" :key="opt" :value="opt">
                  {{ opt }}
                </option>
              </select>
            </div>
          </div>
          <button
            @click="handleDeleteContainer(index)"
            class="text-red-500 p-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 6h18"></path>
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Hazardous Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="flex justify-between items-center mb-4">
          <div class="text-xs not-italic font-medium leading-4 text-gray-300">HAZARDOUS INFORMATION</div>
          <button
            @click="handleAddHazardous"
            class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
          >
            <span>+</span>
            <span>Add Hazardous</span>
          </button>
        </div>

        <div v-for="(hazard, index) in hazardous" :key="index" class="mb-4 flex gap-2">
          <div class="grid grid-cols-8 gap-2 flex-1">
            <div v-for="field in hazardousFields" :key="field.key" class="flex flex-col gap-1">
              <label class="block text-sm font-normal text-white mb-1">{{ field.label }}</label>
              <input 
                v-model="hazard[field.key]"
                type="text"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>
          <button
            @click="handleDeleteHazardous(index)"
            class="text-red-500 p-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 6h18"></path>
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Ports -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">PORTS</div>
        <div class="grid grid-cols-2 gap-4">
          <div v-for="field in portFields" :key="field.label" class="flex flex-col gap-2">
            <label class="block text-sm font-normal text-white mb-1">{{ field.label }}</label>
            <div class="flex gap-2">
              <input 
                v-model="form[field.key]"
                type="text"
                placeholder="Port Name"
                class="flex-1 border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <input
                type="text"
                placeholder="Port Code"
                class="flex-1 border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Measurements -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">MEASUREMENTS</div>
        <div class="grid grid-cols-3 gap-4">
          <div v-for="field in measurementFields" :key="field.label" class="flex flex-col gap-2">
            <label class="block text-sm font-normal text-white mb-1">{{ field.label }}</label>
            <input 
              v-model="form[field.key]"
              type="text"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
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

      <!-- Action Buttons -->
      <div class="flex justify-end space-x-4">
        <button 
          @click="onBack"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200"
        >
          Cancel
        </button>
        <button 
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-200"
        >
          Submit
        </button>
      </div>
    </div>

    <!-- Also Notify Modal -->
    <div v-if="showAlsoNotify" class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div class="bg-[#23262F] rounded-lg p-6 w-[90%] max-w-[600px] max-h-[90vh] overflow-auto">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-sm font-normal text-white">Also Notify Info</h3>
          <button
            @click="showAlsoNotify = false"
            class="text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </div>
        <div class="space-y-6">
          <input 
            v-model="form.alsoNotifyCompanyName"
            type="text"
            placeholder="Company Name"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          />
          <input 
            v-model="form.alsoNotifyAddress"
            type="text"
            placeholder="Address"
            class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
          />
          <div class="grid grid-cols-2 gap-4">
            <input 
              v-model="form.alsoNotifyCity"
              type="text"
              placeholder="City"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
            <input 
              v-model="form.alsoNotifyCountry"
              type="text"
              placeholder="Country"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
          <div class="grid grid-cols-2 gap-4">
            <input 
              v-model="form.alsoNotifyState"
              type="text"
              placeholder="State/Province"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
            <input 
              v-model="form.alsoNotifyZipCode"
              type="text"
              placeholder="Zip Code"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
          <div class="grid grid-cols-2 gap-4">
            <input 
              v-model="form.alsoNotifyContact"
              type="text"
              placeholder="Contact Name"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
            <input 
              v-model="form.alsoNotifyPhone"
              type="text"
              placeholder="Contact Phone"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
          <div class="flex justify-end space-x-4">
            <button 
              @click="showAlsoNotify = false"
              class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200"
            >
              Cancel
            </button>
            <button 
              @click="handleAlsoNotifySubmit"
              class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
            >
              Save
            </button>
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

const infoFields = [
  { label: 'Company Name', key: 'CompanyName' },
  { label: 'Address', key: 'Address' },
  { label: 'City', key: 'City' },
  { label: 'Country', key: 'Country' },
  { label: 'State/Province', key: 'State' },
  { label: 'Zip Code', key: 'ZipCode' },
  { label: 'Contact', key: 'Contact' },
  { label: 'Phone', key: 'Phone' }
];

const containerFields = [
  { label: 'Container no.', key: 'containerNo' },
  { label: 'Container type', key: 'containerType', isSelect: true, options: [
    '20GP', '40GP', '40HQ', '45HQ', '20RF', '40RF', '20OT', '40OT', '20FR', '40FR', '20TK', '40TK'
  ]},
  { label: 'Seal NO', key: 'sealNo' },
  { label: 'Package QTY', key: 'packageQty' },
  { label: 'weight(KG)', key: 'weight' },
  { label: 'volume', key: 'volume' },
  { label: 'mode', key: 'mode', isSelect: true, options: ['FCL', 'LCL'] },
  { label: 'HTS', key: 'hts' },
  { label: 'Country Origin', key: 'countryOrigin' }
];

interface FormState {
  isMasterIssued: boolean;
  isIsfAms: boolean;
  alsoNotifyCompanyName: string;
  alsoNotifyAddress: string;
  alsoNotifyCity: string;
  alsoNotifyCountry: string;
  alsoNotifyState: string;
  alsoNotifyZipCode: string;
  alsoNotifyContact: string;
  alsoNotifyPhone: string;
  blSalesNumber: string;
  blType: string;
  scacCode: string;
  masterBlNumber: string;
  houseBlNumber: string;
  mode: string;
  carrierCode: string;
  vesselName: string;
  vesselCountryCode: string;
  lloydImo: string;
  voyageNumber: string;
  modifiedSequenceNumber: string;
  dischargeTransportModeCode: string;
  portOfRecord: string;
  transportModeCode: string;
  portOfLoadingCode: string;
  firstForeignPortCode: string;
  lastForeignPortCode: string;
  usDestinationPort: string;
  foreignDestinationPort: string;
  weight: string;
  weightUnit: string;
  volume: string;
  volumeUnit: string;
  submasterSerialNum: string;
  manifestQuantity: string;
  manifestUnitCode: string;
  paymentMethod: string;
  inwardCarrierCode: string;
  vesselEntryType: string;
  vesselNumber: string;
  inwardTransportModeCode: string;
  vesselArrivalName: string;
  brokerCarrierIdentifier: string;
  secondNotifyParty1: string;
  secondNotifyParty2: string;
  [key: string]: string | boolean; // Index signature to allow string indexing
}

const form = ref<FormState>({
  isMasterIssued: false,
  isIsfAms: false,
  alsoNotifyCompanyName: '',
  alsoNotifyAddress: '',
  alsoNotifyCity: '',
  alsoNotifyCountry: '',
  alsoNotifyState: '',
  alsoNotifyZipCode: '',
  alsoNotifyContact: '',
  alsoNotifyPhone: '',
  blSalesNumber: '',
  blType: '',
  scacCode: '',
  masterBlNumber: '',
  houseBlNumber: '',
  mode: '',
  carrierCode: '',
  vesselName: '',
  vesselCountryCode: '',
  lloydImo: '',
  voyageNumber: '',
  modifiedSequenceNumber: '',
  dischargeTransportModeCode: '',
  portOfRecord: '',
  transportModeCode: '',
  portOfLoadingCode: '',
  firstForeignPortCode: '',
  lastForeignPortCode: '',
  usDestinationPort: '',
  foreignDestinationPort: '',
  weight: '',
  weightUnit: '',
  volume: '',
  volumeUnit: '',
  submasterSerialNum: '',
  manifestQuantity: '',
  manifestUnitCode: '',
  paymentMethod: '',
  inwardCarrierCode: '',
  vesselEntryType: '',
  vesselNumber: '',
  inwardTransportModeCode: '',
  vesselArrivalName: '',
  brokerCarrierIdentifier: '',
  secondNotifyParty1: '',
  secondNotifyParty2: '',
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

const containers = ref([{
  containerNo: '',
  containerType: '',
  sealNo: '',
  packageQty: '',
  weight: '',
  volume: '',
  mode: '',
  hts: '',
  countryOrigin: ''
}]);

const hazardous = ref([{
  packageGroup: '',
  unNo: '',
  class: '',
  pageNo: '',
  flashpointTemp: '',
  flashpointUnit: '',
  contactInfo: '',
  descriptionLabel: ''
}]);

// New field definitions
const initialFields = [
  { label: 'B/L Sales Number', key: 'blSalesNumber' },
  { label: 'B/L Type', key: 'blType' },
  { label: 'SCAC Code', key: 'scacCode' },
  { label: 'Master B/L of Lading Number', key: 'masterBlNumber' },
  { label: 'House B/L of Lading Number', key: 'houseBlNumber' },
  { label: 'Mode', key: 'mode' }
];

const transportFields = [
  { label: 'Carrier Code', key: 'carrierCode' },
  { label: 'Vessel Name', key: 'vesselName' },
  { label: 'Vessel Country Code', key: 'vesselCountryCode' },
  { label: 'Lloyd IMO', key: 'lloydImo' },
  { label: 'Voyage Number', key: 'voyageNumber' },
  { label: 'Modified Sequence Number', key: 'modifiedSequenceNumber' },
  { label: 'Discharge Transport Mode Code', key: 'dischargeTransportModeCode' },
  { label: 'Port of Record', key: 'portOfRecord' },
  { label: 'Transport Mode Code', key: 'transportModeCode' }
];

const hazardousFields = [
  { label: 'Package Group *', key: 'packageGroup' },
  { label: 'UN No. *', key: 'unNo' },
  { label: 'Class *', key: 'class' },
  { label: 'page No. *', key: 'pageNo' },
  { label: 'Flashpoint Temp', key: 'flashpointTemp' },
  { label: 'Flashpoint Unit', key: 'flashpointUnit' },
  { label: 'Contact Name/Number', key: 'contactInfo' },
  { label: 'Description Label', key: 'descriptionLabel' }
];

const portFields = [
  { label: 'Port of Loading Code', key: 'portOfLoadingCode' },
  { label: 'First Foreign Port Code', key: 'firstForeignPortCode' },
  { label: 'Last Foreign Port Code', key: 'lastForeignPortCode' },
  { label: 'US Destination Port', key: 'usDestinationPort' },
  { label: 'Foreign Destination Port', key: 'foreignDestinationPort' }
];

const measurementFields = [
  { label: 'Weight', key: 'weight' },
  { label: 'Weight Unit', key: 'weightUnit' },
  { label: 'Volume', key: 'volume' },
  { label: 'Volume Unit', key: 'volumeUnit' }
];

const miscFields = [
  { label: 'Sub-master Serial Num', key: 'submasterSerialNum' },
  { label: 'Manifest Quantity', key: 'manifestQuantity' },
  { label: 'Manifest Unit Code', key: 'manifestUnitCode' },
  { label: 'Payment Method', key: 'paymentMethod' },
  { label: 'Inward Carrier Code', key: 'inwardCarrierCode' },
  { label: 'Vessel Entry Type', key: 'vesselEntryType' },
  { label: 'Vessel Number', key: 'vesselNumber' },
  { label: 'Inward Transport Mode Code', key: 'inwardTransportModeCode' },
  { label: 'Vessel Arrival Name', key: 'vesselArrivalName' },
  { label: 'Broker Carrier Identifier', key: 'brokerCarrierIdentifier' },
  { label: 'Second Notify Party 1', key: 'secondNotifyParty1' },
  { label: 'Second Notify Party 2', key: 'secondNotifyParty2' },
  { label: 'Is ISF AMS?', key: 'isIsfAms', type: 'toggle' }
];

const showAlsoNotify = ref(false);

const handleAddContainer = () => {
  containers.value.push({
    containerNo: '',
    containerType: '',
    sealNo: '',
    packageQty: '',
    weight: '',
    volume: '',
    mode: '',
    hts: '',
    countryOrigin: ''
  });
};

const handleDeleteContainer = (index: number) => {
  containers.value = containers.value.filter((_, i) => i !== index);
};

const handleAddHazardous = () => {
  hazardous.value.push({
    packageGroup: '',
    unNo: '',
    class: '',
    pageNo: '',
    flashpointTemp: '',
    flashpointUnit: '',
    contactInfo: '',
    descriptionLabel: ''
  });
};

const handleDeleteHazardous = (index: number) => {
  hazardous.value = hazardous.value.filter((_, i) => i !== index);
};

const onBack = () => {
  router.back();
};

const handleAlsoNotifySubmit = () => {
  // Handle the submission of also notify info here
  showAlsoNotify.value = false;
};
</script> 