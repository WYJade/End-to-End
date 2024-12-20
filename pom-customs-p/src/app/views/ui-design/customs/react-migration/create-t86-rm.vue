<template>
  <div class="min-h-screen bg-[#1C1C1E] text-white p-6">
    <div class="flex justify-between items-center mb-6">
      <div class="flex items-center gap-3">
        <button 
          @click="onBack"
          class="bg-transparent border-none text-white cursor-pointer text-xl flex items-center p-1"
        >
          ←
        </button>
        <h2 class="font-medium leading-7 tracking-tight text-[#ffffff] md:text-xl lg:text-2xl font-helvetica">
          Create T86 Clearance
        </h2>
      </div>
    </div>

    <form @submit.prevent class="space-y-6">
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">INITIAL INFORMATION</div>
        <!-- Project and Shipment No -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Project<span class="text-red-500">*</span></label>
            <select
              v-model="form.project"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            >
              <option value="">Select project</option>
            </select>
          </div>
          <div class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">Shipment No<span class="text-red-500">*</span></label>
            <input 
              v-model="form.shipmentNo"
              type="text"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Shipper, Consignee, Importer Info -->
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
                  v-model="form.shipperContactName"
                  type="text"
                  placeholder="Contact Name"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.shipperContactPhone"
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
                  v-model="form.consigneeContactName"
                  type="text"
                  placeholder="Contact Name"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.consigneeContactPhone"
                  type="text"
                  placeholder="Contact Phone"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
            </div>
          </div>

          <!-- Importer Column -->
          <div>
            <h3 class="text-sm font-normal text-white mb-4">Importer Info</h3>
            <div class="space-y-6">
              <input 
                v-model="form.importerCompanyName"
                type="text"
                placeholder="Company Name"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <input 
                v-model="form.importerAddress"
                type="text"
                placeholder="Address"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="form.importerCity"
                  type="text"
                  placeholder="City"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.importerCountry"
                  type="text"
                  placeholder="Country"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="form.importerState"
                  type="text"
                  placeholder="State/Province"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.importerZipCode"
                  type="text"
                  placeholder="Zip Code"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="form.importerContactName"
                  type="text"
                  placeholder="Contact Name"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
                <input 
                  v-model="form.importerContactPhone"
                  type="text"
                  placeholder="Contact Phone"
                  class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Transport Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">TRANSPORT INFORMATION</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="field in transportFields" :key="field.label" class="flex flex-col items-start gap-1">
            <label class="block text-sm font-normal text-white mb-1">{{ field.label }}<span class="text-red-500">*</span></label>
            <input 
              v-model="form[field.key]"
              type="text"
              class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
            />
          </div>
        </div>
      </div>

      <!-- Product Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">PRODUCT INFORMATION</div>
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-white text-sm">Product Information</h3>
          <button
            @click="handleAddProduct"
            class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
          >
            <span>+</span>
            <span>Add Product</span>
          </button>
        </div>

        <div v-for="(product, index) in products" :key="index" class="mb-4 flex gap-2">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-6 flex-1">
            <div v-for="field in productFields" :key="field.label" class="flex flex-col items-start gap-1">
              <label class="block text-sm font-normal text-white mb-1">{{ field.label }}</label>
              <input 
                v-model="product[field.key]"
                type="text"
                class="w-full border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] block p-2.5 h-10 text-white border-0"
              />
            </div>
          </div>
          <button
            @click="handleDeleteProduct(index)"
            class="text-red-500 p-2 hover:text-red-400"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 6h18"></path>
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Additional Information -->
      <div class="bg-[#23262F] p-6 rounded-lg">
        <div class="text-xs not-italic font-medium leading-4 text-gray-300 mb-4">ADDITIONAL INFORMATION</div>
        <div class="grid grid-cols-3 gap-6">
          <div v-for="doc in documents" 
               :key="doc.key" 
               class="flex flex-col gap-2"
          >
            <label class="block text-sm font-normal text-white mb-1">{{ doc.label }}</label>
            <div
              @dragover="handleDragOver"
              @drop="(e) => handleDrop(e, doc)"
              class="relative border border-dashed border-[#333847] rounded-lg p-4 flex flex-col items-center gap-2 cursor-pointer hover:border-purple-600 transition-colors duration-200"
            >
              <input
                type="file"
                class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                @change="(e) => handleFileUpload(e, doc)"
              />
              <template v-if="!doc.file">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
                <span class="text-[rgba(255,255,255,0.5)] text-xs">Click to upload or drag and drop</span>
              </template>
              <template v-else>
                <div class="flex items-center gap-2 relative z-10">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                  <span class="text-white text-xs truncate max-w-[150px]">{{ doc.file.name }}</span>
                  <button 
                    @click.stop.prevent="handleRemoveFile(doc)"
                    class="ml-2 p-1 hover:text-red-500 transition-colors duration-200"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M18 6L6 18"></path>
                      <path d="M6 6l12 12"></path>
                    </svg>
                  </button>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex justify-end space-x-4 mt-6">
        <button 
          @click="onBack"
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-[#333847] hover:bg-[#4A4D5A] transition-colors duration-200"
        >
          Cancel
        </button>
        <button 
          class="py-2 px-6 flex justify-center items-center rounded-lg font-medium leading-5 text-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-200"
        >
          Save
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

interface InfoField {
  label: string;
  key: string;
}

interface TransportField {
  label: string;
  key: string;
}

interface ProductField {
  label: string;
  key: string;
}

interface Product {
  productName: string;
  htsCode: string;
  description: string;
  countryOfOrigin: string;
  quantity: string;
  unitPrice: string;
  totalPrice: string;
  retailPrice: string;
}

interface FormData {
  project: string;
  shipmentNo: string;
  // Add shipper info fields
  shipperCompanyName: string;
  shipperAddress: string;
  shipperCity: string;
  shipperCountry: string;
  shipperState: string;
  shipperZipCode: string;
  shipperContactName: string;
  shipperContactPhone: string;
  // Add consignee info fields
  consigneeCompanyName: string;
  consigneeAddress: string;
  consigneeCity: string;
  consigneeCountry: string;
  consigneeState: string;
  consigneeZipCode: string;
  consigneeContactName: string;
  consigneeContactPhone: string;
  // Add importer info fields
  importerCompanyName: string;
  importerAddress: string;
  importerCity: string;
  importerCountry: string;
  importerState: string;
  importerZipCode: string;
  importerContactName: string;
  importerContactPhone: string;
  // Add transport fields
  trackingNo: string;
  bol: string;
  brokerRefNo: string;
  transportMode: string;
  carrierCode: string;
  vesselName: string;
  voyageNumber: string;
  portOfLoading: string;
  portOfDischarge: string;
  shippingRate: string;
  exportDate: string;
  arrivalDate: string;
  [key: string]: string; // Add index signature
}

interface DocumentField {
  label: string;
  key: string;
  file: File | null;
}

const router = useRouter();

const infoFields = ref<InfoField[]>([
  { label: 'Company Name', key: 'CompanyName' },
  { label: 'Address', key: 'Address' },
  { label: 'City', key: 'City' },
  { label: 'Country', key: 'Country' },
  { label: 'State/Province', key: 'State' },
  { label: 'Zip Code', key: 'ZipCode' },
  { label: 'Contact Name', key: 'ContactName' },
  { label: 'Contact Phone', key: 'ContactPhone' }
]);

const transportFields = ref<TransportField[]>([
  { label: 'Tracking No', key: 'trackingNo' },
  { label: 'BOL', key: 'bol' },
  { label: 'Broker Ref. No.', key: 'brokerRefNo' },
  { label: 'Transport Mode', key: 'transportMode' },
  { label: 'Carrier Code', key: 'carrierCode' },
  { label: 'Vessel Name', key: 'vesselName' },
  { label: 'Voyage Number', key: 'voyageNumber' },
  { label: 'Port of Loading', key: 'portOfLoading' },
  { label: 'Port of Discharge', key: 'portOfDischarge' },
  { label: 'Shipping Rate', key: 'shippingRate' },
  { label: 'Export Date', key: 'exportDate' },
  { label: 'Arrival Date', key: 'arrivalDate' }
]);

const productFields = ref<ProductField[]>([
  { label: 'Product Name', key: 'productName' },
  { label: 'HTS Code', key: 'htsCode' },
  { label: 'Description', key: 'description' },
  { label: 'Country of Origin', key: 'countryOfOrigin' },
  { label: 'Quantity', key: 'quantity' },
  { label: 'Unit Price ($)', key: 'unitPrice' },
  { label: 'Total Price ($)', key: 'totalPrice' },
  { label: 'Retail Price ($)', key: 'retailPrice' }
]);

const form = ref<FormData>({
  project: '',
  shipmentNo: '',
  // Initialize all form fields with empty strings
  shipperCompanyName: '',
  shipperAddress: '',
  shipperCity: '',
  // ... initialize all other fields
});

const products = ref<Product[]>([{
  productName: '',
  htsCode: '',
  description: '',
  countryOfOrigin: '',
  quantity: '',
  unitPrice: '',
  totalPrice: '',
  retailPrice: ''
}]);

const documents = ref<DocumentField[]>([
  { label: 'Invoice', key: 'invoice', file: null },
  { label: 'Authorization Letter', key: 'authLetter', file: null },
  { label: 'Other Documents', key: 'otherDocs', file: null }
]);

const handleAddProduct = () => {
  products.value.push({
    productName: '',
    htsCode: '',
    description: '',
    countryOfOrigin: '',
    quantity: '',
    unitPrice: '',
    totalPrice: '',
    retailPrice: ''
  });
};

const handleDeleteProduct = (index: number) => {
  products.value = products.value.filter((_, i) => i !== index);
};

const onBack = () => {
  router.back();
};

const handleFileUpload = (event: Event, document: DocumentField) => {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    document.file = input.files[0];
  }
};

const handleDragOver = (event: DragEvent) => {
  event.preventDefault();
};

const handleDrop = (event: DragEvent, document: DocumentField) => {
  event.preventDefault();
  const files = event.dataTransfer?.files;
  if (files && files[0]) {
    document.file = files[0];
  }
};

const handleRemoveFile = (document: DocumentField) => {
  document.file = null;
};
</script> 