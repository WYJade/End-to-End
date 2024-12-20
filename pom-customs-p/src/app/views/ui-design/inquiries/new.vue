<template>
  <div v-if="isLoading" class="p-6 bg-[#1B1C23] min-h-screen flex items-center justify-center">
    <div class="text-white">Loading...</div>
  </div>
  <div v-else class="p-6 bg-[#1B1C23] min-h-screen">
    <!-- Header -->
    <div class="font-medium leading-7 tracking-tight text-white md:text-xl lg:text-2xl font-helvetica mb-6">
      New Inquiry
    </div>

    <div class="flex gap-6">
      <!-- Left Side - Progress Steps -->
      <div class="w-64 bg-[#23262F] rounded-lg p-4">
        <div 
          v-for="step in steps" 
          :key="step.number"
          :class="[
            'flex items-start gap-3 p-3 rounded-lg mb-2',
            currentStep === step.number ? 'bg-[#333847] text-white' : 'text-[#88898B]'
          ]"
        >
          <div 
            :class="[
              'w-6 h-6 rounded-full flex items-center justify-center text-sm',
              currentStep === step.number ? 'bg-[#9B51F5] text-white' : 'bg-[#333847] text-[#88898B]'
            ]"
          >
            {{ step.number }}
          </div>
          <div>
            <div class="font-medium text-base">{{ step.title }}</div>
            <div class="text-xs mt-1 text-[#88898B]">{{ step.description }}</div>
          </div>
        </div>
      </div>

      <!-- Right Side - Main Content -->
      <div class="flex-1">
        <div v-if="currentStep === 1" class="bg-[#23262F] rounded-lg p-6">
          <!-- Shipment Mode Section -->
          <div class="mb-6">
            <h3 class="text-white text-lg font-medium mb-4">Shipment mode</h3>
            <div class="grid grid-cols-4 gap-4">
              <div
                v-for="mode in shipmentModes"
                :key="mode.id"
                @click="selectShipmentMode(mode.id)"
                :class="[
                  'cursor-pointer p-4 rounded-lg border transition-all duration-200',
                  selectedShipmentMode === mode.id 
                    ? 'border-[#9B51F5] bg-[#333847]' 
                    : 'border-[#333847] hover:border-[#9B51F5]'
                ]"
              >
                <div class="flex flex-row justify-center items-center m-0 p-0 w-10 h-10 bg-blue-50 dark:bg-[#3E4457] rounded-full mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" class="cursor-pointer text-[#006ED0] m-1 w-6 h-6 dark:text-[#E2E3F5]" viewBox="0 0 24 24">
                    <path fill="currentColor" :d="mode.iconPath"/>
                  </svg>
                </div>
                <div class="text-white font-medium">{{ mode.title }}</div>
                <div class="text-[#88898B] text-sm">{{ mode.description }}</div>
              </div>
            </div>
          </div>

          <!-- Delivery Type Section -->
          <div class="mb-6">
            <h3 class="text-white text-lg font-medium mb-4">Delivery type</h3>
            <div class="grid grid-cols-2 gap-4">
              <div
                v-for="type in deliveryTypes"
                :key="type.id"
                @click="selectDeliveryType(type.id)"
                :class="[
                  'cursor-pointer p-4 rounded-lg border transition-all duration-200',
                  {
                    'border-[#9B51F5] bg-[#333847]': selectedDeliveryType === type.id,
                    'border-[#333847] hover:border-[#9B51F5]': selectedDeliveryType !== type.id && !(selectedShipmentMode === 'road' && type.id !== 'door-to-door'),
                    'border-[#333847] opacity-50 cursor-not-allowed': selectedShipmentMode === 'road' && type.id !== 'door-to-door'
                  }
                ]"
              >
                <div class="flex items-center gap-4">
                  <!-- From Icon -->
                  <div class="flex flex-row justify-center items-center m-0 p-0 w-10 h-10 bg-blue-50 dark:bg-[#3E4457] rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" class="cursor-pointer text-[#006ED0] m-1 w-6 h-6 dark:text-[#E2E3F5]" viewBox="0 0 24 24">
                      <path fill="currentColor" :d="type.fromIconPath"/>
                    </svg>
                  </div>
                  <!-- Arrow -->
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-[#E2E3F5]" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M16.01 11H4v2h12.01v3L20 12l-3.99-4z"/>
                  </svg>
                  <!-- To Icon -->
                  <div class="flex flex-row justify-center items-center m-0 p-0 w-10 h-10 bg-blue-50 dark:bg-[#3E4457] rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" class="cursor-pointer text-[#006ED0] m-1 w-6 h-6 dark:text-[#E2E3F5]" viewBox="0 0 24 24">
                      <path fill="currentColor" :d="type.toIconPath"/>
                    </svg>
                  </div>
                </div>
                <div class="text-white font-medium text-base">{{ type.title }}</div>
                <div class="text-[#88898B] text-xs">{{ type.description }}</div>
              </div>
            </div>
          </div>

          <!-- Navigation Buttons -->
          <div class="flex justify-end gap-4 mt-6">
            <button
              @click="handleBack"
              class="px-6 py-2 rounded-lg font-medium bg-[#333847] text-white hover:bg-[#4A4D5A]"
            >
              Back
            </button>
            <button
              @click="handleNext"
              :disabled="!canProceed"
              :class="[
                'px-6 py-2 rounded-lg font-medium',
                canProceed 
                  ? 'bg-[#9B51F5] text-white hover:bg-[#8B41E5]' 
                  : 'bg-[#333847] text-[#88898B] cursor-not-allowed'
              ]"
            >
              Next
            </button>
          </div>
        </div>

        <div v-if="currentStep === 2" class="bg-[#23262F] rounded-lg p-6">
          <!-- From Section -->
          <div class="mb-8">
            <h3 class="text-white text-lg font-medium mb-6">Where are you shipping from?:</h3>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-normal text-white mb-2">
                  From Country:
                </label>
                <select
                  v-model="fromCountry"
                  @change="handleFromCountryChange"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                >
                  <option value="">Select country</option>
                  <option v-for="country in countries" :key="country.code" :value="country.code">
                    {{ country.name }}
                  </option>
                </select>
              </div>

              <!-- Port or Address Input based on delivery type -->
              <template v-if="selectedDeliveryType === 'door-to-door' || selectedDeliveryType === 'door-to-port'">
                <div>
                  <label class="block text-sm font-normal text-white mb-2">
                    Pick up address:
                  </label>
                  <input
                    type="text"
                    v-model="fromAddress"
                    :disabled="!fromCountry"
                    placeholder="Enter street address"
                    class="w-full border-0 placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white mb-2"
                  />
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-normal text-white mb-2">
                      Zip Code:
                    </label>
                    <input
                      type="text"
                      v-model="fromZipCode"
                      :disabled="!fromCountry"
                      placeholder="Enter zip code"
                      class="w-full border-0 placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-normal text-white mb-2">
                      State:
                    </label>
                    <input
                      type="text"
                      v-model="fromState"
                      :disabled="!fromCountry"
                      placeholder="Enter state"
                      class="w-full border-0 placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white"
                    />
                  </div>
                </div>
              </template>
              <template v-else>
                <div>
                  <label class="block text-sm font-normal text-white mb-2">
                    Port (or City) of Loading:
                  </label>
                  <div class="geoapify-container">
                    <input
                      type="text"
                      v-model="fromPort"
                      :disabled="!fromCountry"
                      placeholder="Enter port or city"
                      class="w-full border-0 placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white"
                    />
                  </div>
                </div>
              </template>
            </div>
          </div>

          <!-- To Section -->
          <div class="mb-8">
            <h3 class="text-white text-lg font-medium mb-6">Where are you shipping to?:</h3>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-normal text-white mb-2">
                  To Country:
                </label>
                <select
                  v-model="toCountry"
                  @change="handleToCountryChange"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                >
                  <option value="">Select country</option>
                  <option v-for="country in countries" :key="country.code" :value="country.code">
                    {{ country.name }}
                  </option>
                </select>
              </div>

              <!-- Port or Address Input based on delivery type -->
              <template v-if="selectedDeliveryType === 'door-to-door' || selectedDeliveryType === 'port-to-door'">
                <div>
                  <label class="block text-sm font-normal text-white mb-2">
                    Delivery address:
                  </label>
                  <input
                    type="text"
                    v-model="toAddress"
                    :disabled="!toCountry"
                    placeholder="Enter street address"
                    class="w-full border-0 placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white mb-2"
                  />
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-normal text-white mb-2">
                      Zip Code:
                    </label>
                    <input
                      type="text"
                      v-model="toZipCode"
                      :disabled="!toCountry"
                      placeholder="Enter zip code"
                      class="w-full border-0 placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-normal text-white mb-2">
                      State:
                    </label>
                    <input
                      type="text"
                      v-model="toState"
                      :disabled="!toCountry"
                      placeholder="Enter state"
                      class="w-full border-0 placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white"
                    />
                  </div>
                </div>
              </template>
              <template v-else>
                <div>
                  <label class="block text-sm font-normal text-white mb-2">
                    Port (or City) of Destination:
                  </label>
                  <div class="geoapify-container">
                    <input
                      type="text"
                      v-model="toPort"
                      :disabled="!toCountry"
                      placeholder="Enter port or city"
                      class="w-full border-0 placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white"
                    />
                  </div>
                </div>
              </template>
            </div>
          </div>

          <!-- Preview Section -->
          <div class="mb-8">
            <h3 class="text-white text-lg font-medium mb-4">Preview:</h3>
            <div class="flex items-center justify-center gap-4 text-white">
              <template v-if="fromCountry">
                <span class="flex items-center gap-2">
                  <img 
                    :src="`https://flagcdn.com/24x18/${fromCountry.toLowerCase()}.png`"
                    :alt="fromCountry"
                    class="w-6"
                  />
                  <span class="text-white">
                    {{ getCountryName(fromCountry) }}
                    <div class="text-sm text-[#88898B]">
                      {{ getDisplayAddress('from') }}
                    </div>
                  </span>
                </span>
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-[#E2E3F5]" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M16.01 11H4v2h12.01v3L20 12l-3.99-4z"/>
                </svg>
                <template v-if="toCountry">
                  <span class="flex items-center gap-2">
                    <img 
                      :src="`https://flagcdn.com/24x18/${toCountry.toLowerCase()}.png`"
                      :alt="toCountry"
                      class="w-6"
                    />
                    <span class="text-white">
                      {{ getCountryName(toCountry) }}
                      <div class="text-sm text-[#88898B]">
                        {{ getDisplayAddress('to') }}
                      </div>
                    </span>
                  </span>
                </template>
              </template>
            </div>
          </div>

          <!-- Navigation Buttons -->
          <div class="flex justify-end gap-4 mt-6">
            <button
              @click="handleBack"
              class="px-6 py-2 rounded-lg font-medium bg-[#333847] text-white hover:bg-[#4A4D5A]"
            >
              Back
            </button>
            <button
              @click="handleNext"
              :disabled="!canProceedToStep3"
              :class="[
                'px-6 py-2 rounded-lg font-medium',
                canProceedToStep3 
                  ? 'bg-[#9B51F5] text-white hover:bg-[#8B41E5]' 
                  : 'bg-[#333847] text-[#88898B] cursor-not-allowed'
              ]"
            >
              Next
            </button>
          </div>
        </div>

        <div v-if="currentStep === 3" class="bg-[#23262F] rounded-lg p-6">
          <!-- Shipping Type Selection -->
          <div v-if="selectedShipmentMode !== 'air'" class="mb-6">
            <h3 class="text-white text-lg font-medium mb-4">Choose Shipping Type</h3>
            <div class="grid grid-cols-2 gap-4">
              <div
                @click="selectShippingType('FCL')"
                :class="[
                  'cursor-pointer p-6 rounded-lg border transition-all duration-200',
                  selectedShippingType === 'FCL' 
                    ? 'border-[#9B51F5] bg-[#333847]' 
                    : 'border-[#333847] hover:border-[#9B51F5]'
                ]"
              >
                <div class="flex items-center gap-3">
                  <div class="flex flex-row justify-center items-center w-10 h-10 bg-[#3E4457] rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-[#E2E3F5] w-6 h-6" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M8 12h8v6H8zm2 2v2h4v-2zm-6-4h16v10H4z"/>
                    </svg>
                  </div>
                  <div>
                    <div class="text-white font-medium">FCL</div>
                    <div class="text-[#88898B] text-sm">Container</div>
                  </div>
                </div>
              </div>

              <div
                @click="selectShippingType('LCL')"
                :class="[
                  'cursor-pointer p-6 rounded-lg border transition-all duration-200',
                  selectedShippingType === 'LCL' 
                    ? 'border-[#9B51F5] bg-[#333847]' 
                    : 'border-[#333847] hover:border-[#9B51F5]'
                ]"
              >
                <div class="flex items-center gap-3">
                  <div class="flex flex-row justify-center items-center w-10 h-10 bg-[#3E4457] rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-[#E2E3F5] w-6 h-6" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M14 8h2v2h-2zM8 8h4v2H8zm0 4h8v2H8z"/>
                    </svg>
                  </div>
                  <div>
                    <div class="text-white font-medium">LCL</div>
                    <div class="text-[#88898B] text-sm">Less than container</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- FCL Section -->
          <div v-if="selectedShipmentMode !== 'air' && selectedShippingType === 'FCL'" class="mb-6">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-white text-lg font-medium">Container:</h3>
              <button
                @click="addContainer"
                class="flex items-center gap-2 px-4 py-2 rounded-lg text-white bg-[#333847] hover:bg-[#4A4D5A]"
              >
                <span class="text-lg">+</span> Add Container
              </button>
            </div>

            <div v-for="(container, index) in containers" :key="index" class="mb-4 last:mb-0">
              <div class="grid grid-cols-3 gap-4 mb-2">
                <div>
                  <label class="block text-sm text-white mb-2">Size:</label>
                  <select
                    v-model="container.size"
                    class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5"
                  >
                    <option value="">Select an option</option>
                    <option value="20">20'DV</option>
                    <option value="40">40'DV</option>
                    <option value="40HC">40'HC</option>
                    <option value="40HC">45'</option>
                    <option value="45HC">45'HC</option>
                    <option value="45HC">20'FR</option>
                    <option value="45HC">40'FR</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm text-white mb-2">Weight of goods in 1 container:</label>
                  <select
                    v-model="container.weight"
                    class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5"
                  >
                    <option value="">Select an option</option>
                    <option value="up-to-10">up to 10 tons</option>
                    <option value="10-21">10 - 21 tons</option>
                    <option value="over-21">>21 tons</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm text-white mb-2">Quantity:</label>
                  <input
                    type="number"
                    v-model="container.quantity"
                    min="1"
                    class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5"
                  />
                </div>
              </div>
              <button
                v-if="containers.length > 1"
                @click="removeContainer(index)"
                class="text-red-500 text-sm hover:text-red-400"
              >
                Remove
              </button>
            </div>

            <div class="mt-6 pt-6 border-t border-[#333847]">
              <div class="mb-4">
                <label class="block text-sm text-white mb-2">
                  Product description + (HS/HTS Code of the product if available):
                </label>
                <textarea
                  v-model="productDescription"
                  placeholder="General Cargo"
                  class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5 min-h-[80px]"
                ></textarea>
                <div class="text-xs text-[#88898B] mt-1">0/500 characters used</div>
              </div>

              <div class="mt-4">
                <div class="flex items-center gap-8">
                  <label class="text-white">Is your cargo hazardous?</label>
                  <div class="flex gap-6">
                    <label class="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        v-model="isHazardous"
                        value="yes"
                        class="text-[#9B51F5] bg-[#333847] border-0"
                      />
                      <span class="text-white">Yes</span>
                    </label>
                    <label class="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        v-model="isHazardous"
                        value="no"
                        class="text-[#9B51F5] bg-[#333847] border-0"
                      />
                      <span class="text-white">No</span>
                    </label>
                    <label class="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        v-model="isHazardous"
                        value="not-sure"
                        class="text-[#9B51F5] bg-[#333847] border-0"
                      />
                      <span class="text-white">I'm not sure</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- LCL Section -->
          <div v-if="selectedShipmentMode !== 'air' && selectedShippingType === 'LCL'" class="mb-6">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-white text-lg font-medium">Box/Pallet</h3>
              <button
                @click="addBox"
                class="flex items-center gap-2 px-4 py-2 rounded-lg text-white bg-[#333847] hover:bg-[#4A4D5A]"
              >
                <span class="text-lg">+</span> Add Box
              </button>
            </div>

            <div v-for="(box, index) in boxes" :key="index" class="mb-4 last:mb-0">
              <div class="grid grid-cols-6 gap-4 mb-2">
                <div>
                  <label class="block text-sm text-white mb-2">Length:</label>
                  <div class="flex">
                    <input
                      type="number"
                      v-model="box.length"
                      class="w-full border-0 bg-[#333847] text-white rounded-l-lg p-2.5"
                    />
                    <span class="bg-[#3E4457] text-white px-3 flex items-center rounded-r-lg">cm</span>
                  </div>
                </div>
                <div>
                  <label class="block text-sm text-white mb-2">Width:</label>
                  <div class="flex">
                    <input
                      type="number"
                      v-model="box.width"
                      class="w-full border-0 bg-[#333847] text-white rounded-l-lg p-2.5"
                    />
                    <span class="bg-[#3E4457] text-white px-3 flex items-center rounded-r-lg">cm</span>
                  </div>
                </div>
                <div>
                  <label class="block text-sm text-white mb-2">Height:</label>
                  <div class="flex">
                    <input
                      type="number"
                      v-model="box.height"
                      class="w-full border-0 bg-[#333847] text-white rounded-l-lg p-2.5"
                    />
                    <span class="bg-[#3E4457] text-white px-3 flex items-center rounded-r-lg">cm</span>
                  </div>
                </div>
                <div>
                  <label class="block text-sm text-white mb-2">Weight:</label>
                  <div class="flex">
                    <input
                      type="number"
                      v-model="box.weight"
                      class="w-full border-0 bg-[#333847] text-white rounded-l-lg p-2.5"
                    />
                    <span class="bg-[#3E4457] text-white px-3 flex items-center rounded-r-lg">kg</span>
                  </div>
                </div>
                <div>
                  <label class="block text-sm text-white mb-2">Quantity:</label>
                  <input
                    type="number"
                    v-model="box.quantity"
                    min="1"
                    class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5"
                  />
                </div>
                <div class="flex items-end">
                  <button
                    v-if="boxes.length > 1"
                    @click="removeBox(index)"
                    class="text-red-500 text-sm hover:text-red-400 mb-3"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>

            <div class="mt-6 pt-6 border-t border-[#333847]">
              <div class="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label class="block text-sm text-white mb-2">Total volume:</label>
                  <div class="flex">
                    <input
                      type="number"
                      v-model="totalVolume"
                      class="w-full border-0 bg-[#333847] text-white rounded-l-lg p-2.5"
                    />
                    <span class="bg-[#3E4457] text-white px-3 flex items-center rounded-r-lg">m³</span>
                  </div>
                </div>
                <div>
                  <label class="block text-sm text-white mb-2">Total weight:</label>
                  <div class="flex">
                    <input
                      type="number"
                      v-model="totalWeight"
                      class="w-full border-0 bg-[#333847] text-white rounded-l-lg p-2.5"
                    />
                    <span class="bg-[#3E4457] text-white px-3 flex items-center rounded-r-lg">kg</span>
                  </div>
                </div>
              </div>

              <div class="mb-4">
                <label class="block text-sm text-white mb-2">
                  Product description + (HS/HTS Code of the product if available):
                </label>
                <textarea
                  v-model="productDescription"
                  placeholder="General Cargo"
                  class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5 min-h-[80px]"
                ></textarea>
                <div class="text-xs text-[#88898B] mt-1">0/500 characters used</div>
              </div>

              <div class="space-y-4">
                <div class="flex items-center gap-8">
                  <label class="text-white">Is your cargo stackable?</label>
                  <div class="flex gap-6">
                    <label class="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        v-model="isStackable"
                        value="yes"
                        class="text-[#9B51F5] bg-[#333847] border-0"
                      />
                      <span class="text-white">Yes</span>
                    </label>
                    <label class="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        v-model="isStackable"
                        value="no"
                        class="text-[#9B51F5] bg-[#333847] border-0"
                      />
                      <span class="text-white">No</span>
                    </label>
                    <label class="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        v-model="isStackable"
                        value="not-sure"
                        class="text-[#9B51F5] bg-[#333847] border-0"
                      />
                      <span class="text-white">I'm not sure</span>
                    </label>
                  </div>
                </div>

                <div class="flex items-center gap-8">
                  <label class="text-white">Is your cargo hazardous?</label>
                  <div class="flex gap-6">
                    <label class="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        v-model="isHazardous"
                        value="yes"
                        class="text-[#9B51F5] bg-[#333847] border-0"
                      />
                      <span class="text-white">Yes</span>
                    </label>
                    <label class="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        v-model="isHazardous"
                        value="no"
                        class="text-[#9B51F5] bg-[#333847] border-0"
                      />
                      <span class="text-white">No</span>
                    </label>
                    <label class="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        v-model="isHazardous"
                        value="not-sure"
                        class="text-[#9B51F5] bg-[#333847] border-0"
                      />
                      <span class="text-white">I'm not sure</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Air Cargo Section -->
          <div v-if="selectedShipmentMode === 'air'" class="mb-6">
            <h3 class="text-white text-lg font-medium mb-4">Container or pallet options</h3>
            <div class="mb-6">
              <div class="text-white text-base mb-4">Box/Pallet</div>
              <div v-for="(box, index) in boxes" :key="index" class="mb-4 last:mb-0">
                <div class="grid grid-cols-6 gap-4 mb-2">
                  <div>
                    <label class="block text-sm text-white mb-2">Length:</label>
                    <div class="flex">
                      <input
                        type="number"
                        v-model="box.length"
                        class="w-full border-0 bg-[#333847] text-white rounded-l-lg p-2.5"
                      />
                      <span class="bg-[#3E4457] text-white px-3 flex items-center rounded-r-lg">cm</span>
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm text-white mb-2">Width:</label>
                    <div class="flex">
                      <input
                        type="number"
                        v-model="box.width"
                        class="w-full border-0 bg-[#333847] text-white rounded-l-lg p-2.5"
                      />
                      <span class="bg-[#3E4457] text-white px-3 flex items-center rounded-r-lg">cm</span>
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm text-white mb-2">Height:</label>
                    <div class="flex">
                      <input
                        type="number"
                        v-model="box.height"
                        class="w-full border-0 bg-[#333847] text-white rounded-l-lg p-2.5"
                      />
                      <span class="bg-[#3E4457] text-white px-3 flex items-center rounded-r-lg">cm</span>
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm text-white mb-2">Weight:</label>
                    <div class="flex">
                      <input
                        type="number"
                        v-model="box.weight"
                        class="w-full border-0 bg-[#333847] text-white rounded-l-lg p-2.5"
                      />
                      <span class="bg-[#3E4457] text-white px-3 flex items-center rounded-r-lg">kg</span>
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm text-white mb-2">Quantity:</label>
                    <div class="flex items-center">
                      <input
                        type="number"
                        v-model="box.quantity"
                        min="1"
                        class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5"
                      />
                      <div class="flex flex-col ml-2">
                        <button @click="incrementQuantity(index)" class="text-white hover:text-[#9B51F5]">▲</button>
                        <button @click="decrementQuantity(index)" class="text-white hover:text-[#9B51F5]">▼</button>
                      </div>
                    </div>
                  </div>
                  <div class="flex items-end">
                    <button
                      v-if="boxes.length > 1"
                      @click="removeBox(index)"
                      class="text-red-500 text-sm hover:text-red-400 mb-3"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
              <button
                @click="addBox"
                class="flex items-center gap-2 px-4 py-2 rounded-lg text-white bg-[#333847] hover:bg-[#4A4D5A]"
              >
                <span class="text-lg">+</span> Add Box
              </button>
            </div>

            <div class="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label class="block text-sm text-white mb-2">Total volume:</label>
                <div class="flex">
                  <input
                    v-model="totalVolume"
                    type="text"
                    readonly
                    class="w-full border-0 bg-[#333847] text-white rounded-l-lg p-2.5"
                  />
                  <span class="bg-[#3E4457] text-white px-3 flex items-center rounded-r-lg">m³</span>
                </div>
              </div>
              <div>
                <label class="block text-sm text-white mb-2">Total weight:</label>
                <div class="flex">
                  <input
                    v-model="totalWeight"
                    type="text"
                    readonly
                    class="w-full border-0 bg-[#333847] text-white rounded-l-lg p-2.5"
                  />
                  <span class="bg-[#3E4457] text-white px-3 flex items-center rounded-r-lg">kg</span>
                </div>
              </div>
            </div>

            <div class="mb-6">
              <label class="block text-sm text-white mb-2">
                Product description + (HS/HTS Code of the product if available):
              </label>
              <textarea
                v-model="productDescription"
                placeholder="General Cargo"
                class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5 min-h-[80px]"
                maxlength="500"
              ></textarea>
              <div class="text-xs text-[#88898B] mt-1">{{ productDescriptionLength }}/500 characters used</div>
            </div>

            <div class="space-y-4">
              <div>
                <label class="block text-sm text-white mb-4">Is your cargo stackable?</label>
                <div class="flex gap-6">
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      v-model="isStackable"
                      value="yes"
                      class="text-[#9B51F5] bg-[#333847] border-0"
                    />
                    <span class="text-white">Yes</span>
                  </label>
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      v-model="isStackable"
                      value="no"
                      class="text-[#9B51F5] bg-[#333847] border-0"
                    />
                    <span class="text-white">No</span>
                  </label>
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      v-model="isStackable"
                      value="not-sure"
                      class="text-[#9B51F5] bg-[#333847] border-0"
                    />
                    <span class="text-white">I'm not sure</span>
                  </label>
                </div>
              </div>

              <div>
                <label class="block text-sm text-white mb-4">Is your cargo hazardous?</label>
                <div class="flex gap-6">
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      v-model="isHazardous"
                      value="yes"
                      class="text-[#9B51F5] bg-[#333847] border-0"
                    />
                    <span class="text-white">Yes</span>
                  </label>
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      v-model="isHazardous"
                      value="no"
                      class="text-[#9B51F5] bg-[#333847] border-0"
                    />
                    <span class="text-white">No</span>
                  </label>
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      v-model="isHazardous"
                      value="not-sure"
                      class="text-[#9B51F5] bg-[#333847] border-0"
                    />
                    <span class="text-white">I'm not sure</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation Buttons -->
          <div class="flex justify-end gap-4 mt-6">
            <button
              @click="handleBack"
              class="px-6 py-2 rounded-lg font-medium bg-[#333847] text-white hover:bg-[#4A4D5A]"
            >
              Back
            </button>
            <button
              @click="handleNext"
              :disabled="!canProceedToStep4"
              :class="[
                'px-6 py-2 rounded-lg font-medium',
                canProceedToStep4 
                  ? 'bg-[#9B51F5] text-white hover:bg-[#8B41E5]' 
                  : 'bg-[#333847] text-[#88898B] cursor-not-allowed'
              ]"
            >
              Next
            </button>
          </div>
        </div>

        <div v-if="currentStep === 4" class="bg-[#23262F] rounded-lg p-6">
          <!-- Good Ready Date -->
          <div class="mb-6">
            <label class="block text-sm text-white mb-2">Good ready date:</label>
            <input
              type="date"
              v-model="goodReadyDate"
              class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5"
              placeholder="mm/dd/yyyy"
            />
          </div>

          <!-- Insurance Question -->
          <div class="mb-6">
            <div class="flex items-center gap-8 p-4 border border-[#333847] rounded-lg">
              <label class="text-white">Would you like insurance to be included in offer?</label>
              <div class="flex gap-6">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    v-model="includeInsurance"
                    value="yes"
                    class="text-[#9B51F5] bg-[#333847] border-0"
                  />
                  <span class="text-white">Yes</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    v-model="includeInsurance"
                    value="no"
                    class="text-[#9B51F5] bg-[#333847] border-0"
                  />
                  <span class="text-white">No</span>
                </label>
              </div>
            </div>
          </div>

          <!-- Additional Info -->
          <div class="mb-6">
            <label class="block text-sm text-white mb-2">Additional info:</label>
            <textarea
              v-model="additionalInfo"
              class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5 min-h-[100px]"
              placeholder="Enter any additional information"
            ></textarea>
            <div class="text-xs text-[#88898B] mt-1">{{ additionalInfo.length }}/1000 characters used</div>
          </div>

          <!-- File Upload Section -->
          <div class="mb-6">
            <label class="block text-sm text-white mb-2">MSDS / Other Document / Photo:</label>
            <div class="border border-dashed border-[#333847] rounded-lg p-4">
              <div class="flex items-center justify-start mb-4">
                <label class="flex items-center gap-2 px-4 py-2 bg-[#333847] text-white rounded-lg cursor-pointer hover:bg-[#4A4D5A]">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M11 16V7.85l-2.6 2.6L7 9l5-5l5 5l-1.4 1.45l-2.6-2.6V16zm-5 4v-2h12v2z"/>
                  </svg>
                  Choose files...
                  <input
                    type="file"
                    @change="handleFileUpload"
                    multiple
                    accept=".pdf,.jpeg,.jpg,.png,.docx,.txt"
                    class="hidden"
                  />
                </label>
              </div>

              <!-- Upload Guidelines -->
              <div class="text-sm text-[#88898B] space-y-1">
                <p>Total maximum file size is 50MB.</p>
                <p>Accepted File Formats are PDF, JPEG, PNG, DOCX and TXT.</p>
                <p>You can upload up to 10 files.</p>
              </div>

              <!-- File List -->
              <div v-if="uploadedFiles.length > 0" class="mt-4 space-y-2">
                <div v-for="(file, index) in uploadedFiles" :key="index" 
                  class="flex items-center justify-between p-2 bg-[#333847] rounded-lg"
                >
                  <div class="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-[#9B51F5]" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6m4 18H6V4h7v5h5v11z"/>
                    </svg>
                    <span class="text-white text-sm truncate max-w-md">{{ file.name }}</span>
                    <span class="text-[#88898B] text-sm">({{ formatFileSize(file.size) }})</span>
                  </div>
                  <button 
                    @click="removeFile(index)"
                    class="text-red-500 hover:text-red-400 p-1"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation Buttons -->
          <div class="flex justify-end gap-4 mt-6">
            <button
              @click="handleBack"
              class="px-6 py-2 rounded-lg font-medium bg-[#333847] text-white hover:bg-[#4A4D5A]"
            >
              Back
            </button>
            <button
              @click="handleNext"
              :disabled="!canProceedToStep5"
              :class="[
                'px-6 py-2 rounded-lg font-medium',
                canProceedToStep5 
                  ? 'bg-[#9B51F5] text-white hover:bg-[#8B41E5] cursor-pointer' 
                  : 'bg-[#333847] text-[#88898B] cursor-not-allowed'
              ]"
            >
              {{ currentStep === 4 ? 'Next' : 'Submit Inquiry' }}
            </button>
          </div>
        </div>

        <div v-if="currentStep === 5" class="bg-[#23262F] rounded-lg p-6">
          <div class="flex justify-between items-center mb-6">
            <h3 class="text-white text-lg font-medium">Contact Data</h3>
            <button
              v-if="!isEditing"
              @click="startEditing"
              class="flex items-center gap-2 px-4 py-2 rounded-lg text-white bg-[#333847] hover:bg-[#4A4D5A]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83l3.75 3.75l1.83-1.83z"/>
              </svg>
              Edit
            </button>
          </div>

          <!-- Profile Section -->
          <div class="flex gap-6 mb-8">
            <!-- Profile Image -->
            <div class="relative">
              <div v-if="!profileImage && !isEditing" class="w-24 h-24 rounded-full bg-[#3E4457] flex items-center justify-center text-2xl text-white font-medium">
                {{ getInitials(firstName, lastName) }}
              </div>
              <img
                v-else-if="profileImage"
                :src="profileImage"
                class="w-24 h-24 rounded-full object-cover"
                alt="Profile"
              />
              <div v-else class="w-24 h-24 rounded-full bg-[#3E4457] flex items-center justify-center">
                <label class="cursor-pointer text-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white mx-auto mb-1" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M19 7v2.99s-1.99.01-2 0V7h-3s.01-1.99 0-2h3V2h2v3h3v2h-3zm-3 4V8h-3V5H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-8h-3zM5 19l3-4l2 3l3-4l4 5H5z"/>
                  </svg>
                  <span class="text-xs text-white">Add Photo</span>
                  <input
                    type="file"
                    @change="handleProfileImage"
                    accept="image/png,image/jpeg"
                    class="hidden"
                  />
                </label>
              </div>
              <button
                v-if="profileImage && isEditing"
                @click="removeProfileImage"
                class="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 hover:bg-red-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41z"/>
                </svg>
              </button>
            </div>

            <!-- Contact Information -->
            <div class="flex-1 space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm text-[#88898B] mb-1">First Name:</label>
                  <input
                    v-model="firstName"
                    :disabled="!isEditing"
                    class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5 disabled:opacity-75 disabled:cursor-not-allowed"
                    :placeholder="'Enter first name'"
                  />
                </div>
                <div>
                  <label class="block text-sm text-[#88898B] mb-1">Last name:</label>
                  <input
                    v-model="lastName"
                    :disabled="!isEditing"
                    class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5 disabled:opacity-75 disabled:cursor-not-allowed"
                    :placeholder="'Enter last name'"
                  />
                </div>
              </div>

              <div>
                <label class="block text-sm text-[#88898B] mb-1">Company:</label>
                <input
                  v-model="company"
                  :disabled="!isEditing"
                  class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5 disabled:opacity-75 disabled:cursor-not-allowed"
                  :placeholder="'Enter company name'"
                />
              </div>

              <div>
                <label class="block text-sm text-[#88898B] mb-1">Tax Identification Number:</label>
                <input
                  v-model="taxId"
                  :disabled="!isEditing"
                  class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5 disabled:opacity-75 disabled:cursor-not-allowed"
                  :placeholder="'Enter Tax/VAT Identification Number or equivalent'"
                />
              </div>

              <div>
                <label class="block text-sm text-[#88898B] mb-1">Contact Phone:</label>
                <input
                  v-model="contactPhone"
                  :disabled="!isEditing"
                  class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5 disabled:opacity-75 disabled:cursor-not-allowed"
                  :placeholder="'Enter contact phone'"
                />
              </div>

              <div>
                <label class="block text-sm text-[#88898B] mb-1">WhatsApp:</label>
                <input
                  v-model="whatsapp"
                  :disabled="!isEditing"
                  class="w-full border-0 bg-[#333847] text-white rounded-lg p-2.5 disabled:opacity-75 disabled:cursor-not-allowed"
                  :placeholder="'Enter WhatsApp number'"
                />
              </div>
            </div>
          </div>

          <!-- Preferred Contact Method -->
          <div class="mb-8">
            <label class="block text-sm text-[#88898B] mb-2">Preferred method of contact with a freight forwarder:</label>
            <div class="flex gap-4">
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  v-model="preferredContact"
                  value="message"
                  :disabled="!isEditing"
                  class="text-[#9B51F5] bg-[#333847] border-0"
                />
                <span class="text-white">Message on ItemShip</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  v-model="preferredContact"
                  value="email"
                  :disabled="!isEditing"
                  class="text-[#9B51F5] bg-[#333847] border-0"
                />
                <span class="text-white">Email</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  v-model="preferredContact"
                  value="phone"
                  :disabled="!isEditing"
                  class="text-[#9B51F5] bg-[#333847] border-0"
                />
                <span class="text-white">Contact Phone</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  v-model="preferredContact"
                  value="whatsapp"
                  :disabled="!isEditing"
                  class="text-[#9B51F5] bg-[#333847] border-0"
                />
                <span class="text-white">WhatsApp</span>
              </label>
            </div>
          </div>

          <!-- Save Button when Editing -->
          <div v-if="isEditing" class="flex justify-end mb-6">
            <button
              @click="saveChanges"
              class="px-6 py-2 rounded-lg font-medium bg-[#9B51F5] text-white hover:bg-[#8B41E5]"
            >
              Save
            </button>
          </div>

          <!-- Navigation and Submit Buttons -->
          <div class="flex justify-end gap-4 mt-6">
            <button
              @click="handleBack"
              class="px-6 py-2 rounded-lg font-medium bg-[#333847] text-white hover:bg-[#4A4D5A]"
            >
              Back
            </button>
            <button
              @click="submitInquiry"
              class="px-6 py-2 rounded-lg font-medium bg-[#9B51F5] text-white hover:bg-[#8B41E5]"
            >
              Submit Inquiry
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, defineComponent, watch, nextTick } from 'vue';

// Keep this isLoading declaration at the top
const isLoading = ref(true);

// Add this after the isLoading declaration in the script setup section
const initializeProfileData = () => {
  // Initialize with mock data or fetch from your backend
  firstName.value = 'John';  // or get from your user store/API
  lastName.value = 'Doe';    // or get from your user store/API
  company.value = 'ACME Corporation';
  taxId.value = '123456789';
  contactPhone.value = '+1 234 567 8900';
  whatsapp.value = '+1 234 567 8900';
  preferredContact.value = ['message', 'email']; // Default selected contact methods
  profileImage.value = null; // Or set to user's profile image URL if available
};

onMounted(async () => {
  try {
    await initializeProfileData(); // Initialize profile data
    isLoading.value = false;
  } catch (error) {
    console.error('Error mounting component:', error);
    isLoading.value = false;
  }
});

const currentStep = ref(1);
const selectedShipmentMode = ref(null);
const selectedDeliveryType = ref(null);
const selectedShippingType = ref(null);
const containers = ref([{ size: '', weight: '', quantity: 1 }]);
const boxes = ref([{ length: '', width: '', height: '', weight: '', quantity: 1 }]);
const productDescription = ref('');
const isHazardous = ref(null);
const isStackable = ref(null);
const totalVolume = computed(() => {
  if (selectedShipmentMode.value === 'air') {
    return boxes.value.reduce((total, box) => {
      const volume = (parseFloat(box.length) || 0) * 
                    (parseFloat(box.width) || 0) * 
                    (parseFloat(box.height) || 0) * 
                    (parseFloat(box.quantity) || 0) / 1000000; // Convert to m³
      return total + volume;
    }, 0).toFixed(2);
  }
  return '';
});

const totalWeight = computed(() => {
  if (selectedShipmentMode.value === 'air') {
    return boxes.value.reduce((total, box) => {
      return total + (parseFloat(box.weight) || 0) * (parseFloat(box.quantity) || 0);
    }, 0).toFixed(2);
  }
  return '';
});

const productDescriptionLength = computed(() => {
  return productDescription.value.length;
});

const addBox = () => {
  boxes.value.push({ length: '', width: '', height: '', weight: '', quantity: 1 });
};

const removeBox = (index) => {
  if (boxes.value.length > 1) {
    boxes.value.splice(index, 1);
  }
};

const incrementQuantity = (index) => {
  boxes.value[index].quantity++;
};

const decrementQuantity = (index) => {
  if (boxes.value[index].quantity > 1) {
    boxes.value[index].quantity--;
  }
};

const steps = [
  { number: 1, title: 'Transport', description: 'Choose the type and kind of transport' },
  { number: 2, title: 'Place', description: 'Mark the pick-up and delivery location' },
  { number: 3, title: 'Goods', description: 'Add details about the product' },
  { number: 4, title: 'Information', description: 'Additional information' },
  { number: 5, title: 'My Profile', description: 'Contact Data' }
];

// SVG path data for icons
const shipmentModes = [
  { 
    id: 'sea', 
    title: 'Sea', 
    description: 'Transport by Sea', 
    iconPath: 'M20 21c-1.39 0-2.78-.47-4-1.32c-2.44 1.71-5.56 1.71-8 0C6.78 20.53 5.39 21 4 21H2v2h2c1.38 0 2.74-.35 4-.99c2.52 1.29 5.48 1.29 8 0c1.26.65 2.62.99 4 .99h2v-2zM3.95 19h.09c.57.07 1.14.2 1.71.37c.58.17 1.17.35 1.77.43c.78.1 1.56.1 2.34 0c.42-.06.84-.14 1.25-.26c.34-.1.67-.21 1-.33c.65-.24 1.34-.41 2.02-.52c.68-.11 1.37-.11 2.05-.02c.69.09 1.36.27 2 .52c.82.32 1.72.5 2.62.46V8h-2V2H5v6H3v11.05M6 4h9v2H6zm0 4h9v2H6zm0 4h6v2H6z'
  },
  { 
    id: 'air', 
    title: 'Air', 
    description: 'Transport by Air', 
    iconPath: 'M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1l3.5 1v-1.5L13 19v-5.5z'
  },
  { 
    id: 'rail', 
    title: 'Rail', 
    description: 'Transport by Rail', 
    iconPath: 'M12 2c-4 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20.5v.5h2l2-2h4l2 2h2v-.5L16.5 19c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-4-4-8-4M7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17m3.5-7H6V6h5zm2 0V6h5v4zm3.5 7c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5s1.5.67 1.5 1.5s-.67 1.5-1.5 1.5'
  },
  { 
    id: 'road', 
    title: 'Road', 
    description: 'Transport by Road', 
    iconPath: 'M18.9 6c-.2-.6-.8-1-1.4-1h-11c-.7 0-1.2.4-1.4 1L3 12v8c0 .5.5 1 1 1h1c.6 0 1-.5 1-1v-1h12v1c0 .5.5 1 1 1h1c.5 0 1-.5 1-1v-8zM6.8 7h10.3l1.1 3H5.8zM19 17H5v-5h14zM7.5 13c.8 0 1.5.7 1.5 1.5S8.3 16 7.5 16S6 15.3 6 14.5S6.7 13 7.5 13m9 0c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5'
  }
];

const portIconPath = 'M20 12c0-1.1-.9-2-2-2V7c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v3c-1.1 0-2 .9-2 2v5h1.33L6 19h1l.67-2h8.67l.66 2h1l.67-2H20zm-4-2h-3V7h3zM8 7h3v3H8zm-2 5h12v3H6z';
const doorIconPath = 'M19 19V4h-4V3H5v16H3v2h12V6h2v15h4v-2zm-6-6h-2v-2h2z';

const deliveryTypes = [
  { 
    id: 'port-to-port', 
    title: 'Port to Port',
    description: 'Pick up from the Port of Loading and delivery to the Port of Destination not include the inland transport.',
    fromIconPath: portIconPath,
    toIconPath: portIconPath
  },
  { 
    id: 'door-to-door', 
    title: 'Door to Door',
    description: 'Pick up from a specific address and delivery to a specific address.',
    fromIconPath: doorIconPath,
    toIconPath: doorIconPath
  },
  { 
    id: 'port-to-door', 
    title: 'Port to Door',
    description: 'Transport from Port of Loading to a specific address.',
    fromIconPath: portIconPath,
    toIconPath: doorIconPath
  },
  { 
    id: 'door-to-port', 
    title: 'Door to Port',
    description: 'Pick up from specific address and transport to Port of Destination.',
    fromIconPath: doorIconPath,
    toIconPath: portIconPath
  }
];

const apiKey = '815caa38eeb94d7984036fdb685b51a8';
const fromCountry = ref('');
const fromPort = ref('');
const toCountry = ref('');
const toPort = ref('');

// Add the complete list of countries
const countries = [
  { code: 'US', name: 'United States' },
  { code: 'CN', name: 'China' },
  { code: 'JP', name: 'Japan' },
  { code: 'KR', name: 'South Korea' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'IT', name: 'Italy' },
  { code: 'ES', name: 'Spain' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'NZ', name: 'New Zealand' },
  { code: 'IN', name: 'India' },
  { code: 'BR', name: 'Brazil' },
  { code: 'MX', name: 'Mexico' },
  { code: 'RU', name: 'Russia' },
  { code: 'ZA', name: 'South Africa' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'SG', name: 'Singapore' },
  { code: 'MY', name: 'Malaysia' },
  { code: 'TH', name: 'Thailand' },
  { code: 'VN', name: 'Vietnam' },
  { code: 'ID', name: 'Indonesia' },
  { code: 'PH', name: 'Philippines' },
  { code: 'SA', name: 'Saudi Arabia' },
  { code: 'TR', name: 'Turkey' },
  { code: 'IL', name: 'Israel' },
  { code: 'EG', name: 'Egypt' },
  { code: 'NG', name: 'Nigeria' },
  { code: 'KE', name: 'Kenya' }
].sort((a, b) => a.name.localeCompare(b.name));

const canProceed = computed(() => {
  if (currentStep.value === 1) {
    return selectedShipmentMode.value && selectedDeliveryType.value;
  }
  return false;
});

const canProceedToStep3 = computed(() => {
  if (currentStep.value === 2) {
    const hasFromCountry = fromCountry.value !== '';
    const hasToCountry = toCountry.value !== '';

    if (selectedDeliveryType.value === 'door-to-door') {
      return hasFromCountry && hasToCountry &&
        fromAddress.value && fromZipCode.value && fromState.value &&
        toAddress.value && toZipCode.value && toState.value;
    } else if (selectedDeliveryType.value === 'port-to-door') {
      return hasFromCountry && fromPort.value &&
        hasToCountry && toAddress.value && toZipCode.value && toState.value;
    } else if (selectedDeliveryType.value === 'door-to-port') {
      return hasFromCountry && fromAddress.value && fromZipCode.value && fromState.value &&
        hasToCountry && toPort.value;
    } else {
      return hasFromCountry && fromPort.value &&
        hasToCountry && toPort.value;
    }
  }
  return false;
});

const canProceedToStep4 = computed(() => {
  if (currentStep.value === 3) {
    const hasProductDescription = productDescription.value.trim() !== '';
    const hasHazardousAnswer = isHazardous.value !== null;
    
    // For air shipment
    if (selectedShipmentMode.value === 'air') {
      const hasStackableAnswer = isStackable.value !== null;
      const hasValidBoxes = boxes.value.length > 0 && boxes.value.every(box => 
        box.length && box.width && box.height && box.weight && box.quantity > 0
      );
      return hasValidBoxes && hasProductDescription && hasHazardousAnswer && hasStackableAnswer;
    }
    
    // For sea/rail shipment with FCL
    if (selectedShippingType.value === 'FCL') {
      const hasValidContainers = containers.value.length > 0 && containers.value.every(container => 
        container.size && container.weight && container.quantity > 0
      );
      return hasValidContainers && hasProductDescription && hasHazardousAnswer;
    }
    
    // For sea/rail shipment with LCL
    if (selectedShippingType.value === 'LCL') {
      const hasStackableAnswer = isStackable.value !== null;
      const hasValidBoxes = boxes.value.length > 0 && boxes.value.every(box => 
        box.length && box.width && box.height && box.weight && box.quantity > 0
      );
      return hasValidBoxes && hasProductDescription && hasHazardousAnswer && hasStackableAnswer;
    }
  }
  return false;
});

const canProceedToStep5 = computed(() => {
  if (currentStep.value === 4) {
    // Only require good ready date and insurance selection
    const hasGoodReadyDate = goodReadyDate.value && goodReadyDate.value.trim() !== '';
    const hasInsuranceSelection = includeInsurance.value !== null;
    
    console.log('Step 4 validation:', {
      hasGoodReadyDate,
      hasInsuranceSelection,
      goodReadyDate: goodReadyDate.value,
      includeInsurance: includeInsurance.value
    });
    
    return hasGoodReadyDate && hasInsuranceSelection;
  }
  return false;
});

const selectShipmentMode = (mode) => {
  selectedShipmentMode.value = mode;
  if (mode === 'road') {
    selectedDeliveryType.value = 'door-to-door';
  } else if (selectedDeliveryType.value === 'door-to-door') {
    selectedDeliveryType.value = null;
  }
};

const selectDeliveryType = (type) => {
  if (selectedShipmentMode.value === 'road' && type !== 'door-to-door') {
    return;
  }
  selectedDeliveryType.value = type;
};

const selectShippingType = (type) => {
  selectedShippingType.value = type;
};

const addContainer = () => {
  containers.value.push({ size: '', weight: '', quantity: 1 });
};

const removeContainer = (index) => {
  containers.value.splice(index, 1);
};

const getCountryName = (code) => {
  return countries.find(country => country.code === code)?.name || '';
};

const handleFromCountryChange = () => {
  if (selectedDeliveryType.value === 'door-to-door' || selectedDeliveryType.value === 'door-to-port') {
    fromAddress.value = '';
    fromZipCode.value = '';
    fromState.value = '';
  } else {
    fromPort.value = '';
  }
};

const handleToCountryChange = () => {
  if (selectedDeliveryType.value === 'door-to-door' || selectedDeliveryType.value === 'port-to-door') {
    toAddress.value = '';
    toZipCode.value = '';
    toState.value = '';
  } else {
    toPort.value = '';
  }
};

const handleBack = () => {
  if (currentStep.value > 1) {
    currentStep.value--;
  }
};

const handleNext = () => {
  console.log('Attempting to proceed from step:', currentStep.value);
  
  // Force immediate step change
  if (currentStep.value === 1 && canProceed.value) {
    currentStep.value = 2;
  } else if (currentStep.value === 2 && canProceedToStep3.value) {
    currentStep.value = 3;
  } else if (currentStep.value === 3 && canProceedToStep4.value) {
    currentStep.value = 4;
  } else if (currentStep.value === 4 && canProceedToStep5.value) {
    currentStep.value = 5;
  }
  
  // Use nextTick to ensure the change is applied
  nextTick(() => {
    console.log('After navigation - Current step:', currentStep.value);
  });
};

const removeProfileImage = () => {
  profileImage.value = null;
};

const submitInquiry = () => {
  // Here you would submit the entire inquiry
  // Collect all the data from previous steps and send to backend
  console.log('Submitting inquiry...');
};

// Add these refs to the script setup section
const fromAddress = ref('');
const fromZipCode = ref('');
const fromState = ref('');
const toAddress = ref('');
const toZipCode = ref('');
const toState = ref('');

const getDisplayAddress = (direction) => {
  if (direction === 'from') {
    if (selectedDeliveryType.value === 'door-to-door' || selectedDeliveryType.value === 'door-to-port') {
      return fromAddress.value;
    } else {
      return fromPort.value;
    }
  } else {
    if (selectedDeliveryType.value === 'door-to-door' || selectedDeliveryType.value === 'port-to-door') {
      return toAddress.value;
    } else {
      return toPort.value;
    }
  }
};

// Add these refs for step 4
const goodReadyDate = ref('');
const includeInsurance = ref(null);
const additionalInfo = ref('');
const uploadedFiles = ref([]);

// Add these refs for step 5
const isEditing = ref(false);
const firstName = ref('');
const lastName = ref('');
const company = ref('');
const taxId = ref('');
const contactPhone = ref('');
const whatsapp = ref('');
const profileImage = ref(null);
const preferredContact = ref(['message']); // Default to Message on ItemShip

// Add watch for debugging
watch(currentStep, (newStep, oldStep) => {
  console.log(`Step changed from ${oldStep} to ${newStep}`);
});

// Add these methods if they're not already present
const getInitials = (firstName, lastName) => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
};

const startEditing = () => {
  isEditing.value = true;
};

const saveChanges = () => {
  // Here you would typically save the changes to your backend
  isEditing.value = false;
};

const handleProfileImage = (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      profileImage.value = e.target.result;
    };
    reader.readAsDataURL(file);
  }
};

const formatFileSize = (size) => {
  if (size < 1024) return size + ' B';
  else if (size < 1048576) return (size / 1024).toFixed(1) + ' KB';
  else return (size / 1048576).toFixed(1) + ' MB';
};

const handleFileUpload = (event) => {
  const files = Array.from(event.target.files);
  if (uploadedFiles.value.length + files.length > 10) {
    alert('Maximum 10 files allowed');
    return;
  }
  
  const totalSize = [...uploadedFiles.value, ...files].reduce((acc, file) => acc + file.size, 0);
  if (totalSize > 50 * 1024 * 1024) { // 50MB limit
    alert('Total file size exceeds 50MB limit');
    return;
  }

  uploadedFiles.value = [...uploadedFiles.value, ...files];
};

const removeFile = (index) => {
  uploadedFiles.value.splice(index, 1);
};
</script>
