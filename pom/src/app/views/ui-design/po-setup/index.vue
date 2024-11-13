<script setup lang="ts">
import { ref } from 'vue'
import { ElInput, ElButton, ElTabs, ElTabPane, ElCheckbox, ElSelect, ElOption, ElRadio, ElRadioGroup } from 'element-plus'

interface CustomerProfile {
  customerId: string
  customerName: string
  emailTo: string
  emailCc: string
  bookingAlert: boolean
  dailySummary: boolean
  attachDetailReport: boolean
  when: string
  country: string
  timeZone: string
}

const customerProfile = ref<CustomerProfile>({
  customerId: 'ASAMPLE',
  customerName: 'ABC Auto Inc.',
  emailTo: 'touma.hayawa@expeditors.com',
  emailCc: '',
  bookingAlert: false,
  dailySummary: false,
  attachDetailReport: false,
  when: '',
  country: '',
  timeZone: ''
})

const activeTab = ref('email')

// Add new data properties for pre-booking rules
const poAcknowledgement = ref({
  requireWhenCreated: false,
  requireWhenUpdated: false,
  noDiscussionAllowed: false,
  requireForAllShippers: false
})

const poMilestones = ref({
  defaultEstimatedDates: true,
  materialsOrdered: {
    required: false,
    defaultDays: 0
  },
  materialsReceived: {
    required: false,
    defaultDays: 0
  },
  productionStarted: {
    required: false,
    defaultDays: 0
  },
  productionFinished: {
    required: false,
    defaultDays: 0
  },
  qualityControlStarted: {
    required: false,
    defaultDays: 0
  },
  qualityControlFinished: {
    required: false,
    defaultDays: 0
  },
  requireMilestoneConfirmation: false,
  requireForAllShippers: false
})

const reminderToBook = ref({
  sendReminder: false,
  daysBefore: 0,
  untilOneItemBooked: true,
  untilEveryItemBooked: false,
  requireForAllShippers: false
})

// Add new data properties for alerts and manufacturer assignments
const alerts = ref({
  incompleteShippers: false,
  incompleteManufacturers: false
})

const manufacturerAssignments = ref({
  allowAssignment: false,
  allowPurchaseOrderAssignment: false
})

// Update the bookingRules ref to use a single active property
const bookingRules = ref({
  requireApproval: { active: null },
  bookingDateVsOpenClose: { active: true },
  dateFreightAvailable: { active: true },
  estimatedDepartureDate: { active: null },
  estimatedArrivalDate: { active: null },
  revisedVsOriginalEstDeparture: { active: null },
  containerSizeRestrictions: { active: true },
  containerVolumeRestrictions: { active: true },
  containerWeightRestrictions: { active: null },
  quantityTolerance: { active: true },
  restrictBookingsByMode: { active: true },
  comparisonOrderedVsBooked: { active: null },
  bookingItemOnlyOnce: { active: null },
  notAllItemsBooked: { active: null }
})

// Add a function to toggle the rule state
function toggleRuleState(rule: { active: boolean | null }) {
  if (rule.active === true) {
    rule.active = false;
  } else if (rule.active === false) {
    rule.active = null;
  } else {
    rule.active = true;
  }
}

function handleSave() {
  console.log('Saving customer profile:', customerProfile.value)
  // Implement save logic here
}

interface Port {
  id: string;
  name: string;
  country: string;
  selected: boolean;
  email: string;
}

const ports = ref<Port[]>([
  { id: 'ANR', name: 'ANTWERP', country: 'Belgium', selected: false, email: '' },
  { id: 'ATL', name: 'ATLANTA', country: 'United States', selected: false, email: '' },
  { id: 'CHS', name: 'CHARLESTON', country: 'United States', selected: false, email: '' },
  { id: 'CLE', name: 'CLEVELAND', country: 'United States', selected: false, email: '' },
  { id: 'CMH', name: 'COLUMBUS', country: 'United States', selected: false, email: '' },
  { id: 'DFW', name: 'DALLAS', country: 'United States', selected: false, email: '' },
  { id: 'DV1', name: 'DORAVILLE', country: 'United States', selected: false, email: '' },
  { id: 'EZI', name: 'ELIZABETH', country: 'United States', selected: false, email: '' },
  { id: 'FRA', name: 'FRANKFURT AM MAIN', country: 'Germany', selected: false, email: '' },
  { id: 'GOA', name: 'GENOA', country: 'Italy', selected: false, email: '' },
  { id: 'HAM', name: 'HAMBURG', country: 'Germany', selected: false, email: '' },
  { id: 'HKG', name: 'HONG KONG', country: 'Hong Kong', selected: false, email: '' },
  { id: 'IAH', name: 'HOUSTON', country: 'United States', selected: false, email: '' },
  { id: 'JNB', name: 'JOHANNESBURG', country: 'South Africa', selected: false, email: '' },
])

const branches = ref([
  { id: 'ABJ', name: 'PACKING SERVICE INTL. (ABJ)', address: '10 Rue P. Er M. Curie', city: 'Cote Divoire', state: '', country: 'Cote D\'Ivoire' },
  { id: 'AKL', name: 'EXPEDITORS INTL (NZ) LTD. (AKL)', address: 'Airpark Drive', city: 'Auckland', state: '', country: 'New Zealand' },
  { id: 'AMS', name: 'EXPEDITOS INTERNATIONAL BV (AMS)', address: 'Ganderweg 1', city: 'Amsterdam', state: '', country: 'Netherlands' },
  { id: 'BLR', name: 'EXPEDITORS INTL (INDIA) PVT. LTD.', address: '#202, Level 2, Campus 1A', city: 'Bangalore', state: 'Karnataka', country: 'India' },
  { id: 'CHS', name: 'EXPEDITORS INTL-CHS', address: '10 Rue P. Er M. Curie', city: 'Charleston', state: 'South Carolina', country: 'United States' },
  { id: 'FLR', name: 'EXPEDITORS INTERNATIONAL ITALIA SRL', address: '10 Rue P. Er M. Curie', city: 'Florence', state: 'Florence', country: 'Italy' },
  { id: 'FRA', name: 'EXPEDITORS INTERNAIONAL GMBH (FRA)', address: '10 Rue P. Er M. Curie', city: 'Frankfurt', state: '', country: 'Germany' },
  { id: 'HKG', name: 'EXPEDITORS HONG KONG LIMITED', address: '20/F - 21/F, Skyline Tower', city: 'Kowloon Bay, Kowloon', state: 'Hong Kong Island', country: 'Hong Kong' },
  { id: 'IAH', name: 'EXPEDITORS INTL - IAH', address: '18255 Humble Parkway', city: 'Humble', state: 'Texas', country: 'United States' },
  { id: 'JNB', name: 'EXPEDITORS INTL SA PTY. LTD. (JNB)', address: 'Expeditors Park', city: 'Pomona', state: '', country: 'South Africa' },
  { id: 'LAX', name: 'EXPEDITORS INTL-LAX (EIO)', address: '5200 W Century Blvd', city: 'Hawthorne', state: 'California', country: 'United States' },
  { id: 'LIL', name: 'EI/LIL, EXPEDITORS INTL FRANCE SA', address: 'Acticentre, Centre De Gros N.1', city: 'Lesquin Cedex', state: '', country: 'France' },
])
</script>

<template>
  <div class="min-h-screen text-gray-300">
    <header class="bg-gray-800 p-4">
      <h1 class="text-2xl font-bold text-white">Customer Profile</h1>
    </header>

    <main class="p-6">
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-300 mb-1">Customer ID</label>
        <ElInput v-model="customerProfile.customerId" disabled />
      </div>

      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-300 mb-1">Customer Name*</label>
        <ElInput v-model="customerProfile.customerName" />
      </div>

      <ElTabs v-model="activeTab" class="mb-6 text-gray-300">
        <ElTabPane label="Email" name="email" />
        <ElTabPane label="Pre-Booking Rules" name="prebooking" />
        <ElTabPane label="Booking Rules" name="booking" />
        <ElTabPane label="Ports" name="ports" />
        <ElTabPane label="Branches" name="branches" />
        <ElTabPane label="Final Destinations" name="destinations" />
        <ElTabPane label="System Configuration" name="config" />
      </ElTabs>

      <div v-if="activeTab === 'email'">
        <h2 class="text-lg font-semibold mb-4">Addresses</h2>
        <p class="text-sm text-gray-600 mb-4">Email addresses to be used for all alerts and summaries selected. Enter multiple addresses separated by a comma.</p>

        <div class="mb-4">
          <label class="block text-sm font-r text-gray-300 mb-1">Customer Name Email To*</label>
          <ElInput v-model="customerProfile.emailTo" />
        </div>

        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-300 mb-1">Management Email CC:</label>
          <ElInput v-model="customerProfile.emailCc" />
        </div>

        <h2 class="text-lg font-semibold mb-4">Alerts/Updates</h2>
        <p class="text-sm text-gray-600 mb-4">Alert and update emails selected below will be sent to all email address.</p>

        <div class="mb-4">
          <ElCheckbox v-model="customerProfile.bookingAlert">
            Booking Alert (Sent when activity occurs):
          </ElCheckbox>
        </div>

        <div class="mb-4">
          <ElCheckbox v-model="customerProfile.dailySummary">
            Daily summary of PO Acknowledgment activities:
          </ElCheckbox>
        </div>

        <div class="mb-4">
          <ElCheckbox v-model="customerProfile.attachDetailReport">
            Attach a detail report:
          </ElCheckbox>
        </div>

        <div class="grid grid-cols-3 gap-4 mb-6">
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-1">When</label>
            <ElSelect v-model="customerProfile.when" placeholder="Select time">
              <ElOption value="morning" label="Morning" />
              <ElOption value="afternoon" label="Afternoon" />
              <ElOption value="evening" label="Evening" />
            </ElSelect>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-1">Country</label>
            <ElSelect v-model="customerProfile.country" placeholder="Select country">
              <ElOption value="us" label="United States" />
              <ElOption value="ca" label="Canada" />
              <!-- Add more country options as needed -->
            </ElSelect>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-1">Time Zone</label>
            <ElSelect v-model="customerProfile.timeZone" placeholder="Select time zone">
              <ElOption value="est" label="EST" />
              <ElOption value="cst" label="CST" />
              <ElOption value="mst" label="MST" />
              <ElOption value="pst" label="PST" />
              <!-- Add more time zone options as needed -->
            </ElSelect>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'prebooking'">
        <!-- Alerts section -->
        <div class="mb-6">
          <div class="flex items-center mb-2">
            <span class="text-orange-500 mr-2">⚠️</span>
            <ElCheckbox v-model="alerts.incompleteShippers">
              There are shippers that have not completed their profile and will not receive any emails or alerts until their account is active.
            </ElCheckbox>
          </div>
          <ElButton class="ml-6 text-white">View Shippers</ElButton>
        </div>
        <div class="mb-6">
          <div class="flex items-center mb-2">
            <span class="text-orange-500 mr-2">⚠️</span>
            <ElCheckbox v-model="alerts.incompleteManufacturers">
              There are manufactures that have not completed their profile and will not receive any emails or alerts until their account is active.
            </ElCheckbox>
          </div>
          <ElButton class="ml-6 text-white">View Manufacturer</ElButton>
        </div>
        <p class="text-sm text-gray-600 mb-6">
          Remind shippers and Manucatures to take note of and be compliant with milestone dates.
        </p>

        <!-- PO Acknowledgement section -->
        <h2 class="text-lg font-semibold mb-4">PO Acknowledgement</h2>
        <div class="mb-4">
          <ElCheckbox v-model="poAcknowledgement.requireWhenCreated">
            Require when PO is Created
          </ElCheckbox>
        </div>
        <div class="mb-4">
          <ElCheckbox v-model="poAcknowledgement.requireWhenUpdated">
            and Updated
          </ElCheckbox>
        </div>
        <div class="mb-4">
          <ElCheckbox v-model="poAcknowledgement.noDiscussionAllowed">
            No discussion allowed for PO Ack
          </ElCheckbox>
        </div>
        <div class="mb-6">
          <ElCheckbox v-model="poAcknowledgement.requireForAllShippers">
            Require for all shippers:
          </ElCheckbox>
          <ElButton class="ml-2 text-white">Select Shippers</ElButton>
        </div>

        <!-- PO Milestones section -->
        <h2 class="text-lg font-semibold mb-4">PO Milestones</h2>
        <p class="mb-4 text-sm text-gray-600">Your shippers will be required to enter PO Milestones. If a manufacturer is assigned, they will be responsible for updating the milestones instead of the shipper.</p>
        <div class="mb-4">
          <ElCheckbox v-model="poMilestones.defaultEstimatedDates">
            Default PO Milestones estimated dates based on Open date. Actual dates will still be required by the shipper or Manufacturer.
          </ElCheckbox>
        </div>

        <div class="grid grid-cols-2 gap-6 mb-6">
          <div>
            <h3 class="font-semibold mb-2">Materials Ordered</h3>
            <ElCheckbox v-model="poMilestones.materialsOrdered.required">
              Require Shippers to provide a Material Ordered Date
            </ElCheckbox>
            <div class="mt-2 flex items-center">
              <span class="mr-2">Default Milestone date to</span>
              <ElInput v-model="poMilestones.materialsOrdered.defaultDays" type="number" class="w-16" />
              <span class="ml-2">days before Open date.</span>
            </div>
          </div>
          <div>
            <h3 class="font-semibold mb-2">Materials Received</h3>
            <ElCheckbox v-model="poMilestones.materialsReceived.required">
              Require Shippers to provide a Material Ordered Date
            </ElCheckbox>
            <div class="mt-2 flex items-center">
              <span class="mr-2">Default Milestone date to</span>
              <ElInput v-model="poMilestones.materialsReceived.defaultDays" type="number" class="w-16" />
              <span class="ml-2">days before Open date.</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-6 mb-6">
          <div>
            <h3 class="font-semibold mb-2">Production Started</h3>
            <ElCheckbox v-model="poMilestones.productionStarted.required">
              Require Shippers to provide a Production Started Date
            </ElCheckbox>
            <div class="mt-2 flex items-center">
              <span class="mr-2">Default Milestone date to</span>
              <ElInput v-model="poMilestones.productionStarted.defaultDays" type="number" class="w-16" />
              <span class="ml-2">days before Open date.</span>
            </div>
          </div>
          <div>
            <h3 class="font-semibold mb-2">Production Finished</h3>
            <ElCheckbox v-model="poMilestones.productionFinished.required">
              Require Shippers to provide a Production Finished Date
            </ElCheckbox>
            <div class="mt-2 flex items-center">
              <span class="mr-2">Default Milestone date to</span>
              <ElInput v-model="poMilestones.productionFinished.defaultDays" type="number" class="w-16" />
              <span class="ml-2">days before Open date.</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-6 mb-6">
          <div>
            <h3 class="font-semibold mb-2">Quality Control Started</h3>
            <ElCheckbox v-model="poMilestones.qualityControlStarted.required">
              Require Shippers to provide a Quality Control Started Date
            </ElCheckbox>
            <div class="mt-2 flex items-center">
              <span class="mr-2">Default Milestone date to</span>
              <ElInput v-model="poMilestones.qualityControlStarted.defaultDays" type="number" class="w-16" />
              <span class="ml-2">days before Open date.</span>
            </div>
          </div>
          <div>
            <h3 class="font-semibold mb-2">Quality Control Finished</h3>
            <ElCheckbox v-model="poMilestones.qualityControlFinished.required">
              Require Shippers to provide a Quality Control Finished Date
            </ElCheckbox>
            <div class="mt-2 flex items-center">
              <span class="mr-2">Default Milestone date to</span>
              <ElInput v-model="poMilestones.qualityControlFinished.defaultDays" type="number" class="w-16" />
              <span class="ml-2">days before Open date.</span>
            </div>
          </div>
        </div>

        <div class="mb-4">
          <ElCheckbox v-model="poMilestones.requireMilestoneConfirmation">
            Require Mileston Confirmation when
          </ElCheckbox>
        </div>
        <div class="mb-6">
          <ElCheckbox v-model="poMilestones.requireForAllShippers">
            Require Milestone for all shippers:
          </ElCheckbox>
          <ElButton class="ml-2">or</ElButton>
        </div>

        <!-- Reminder to Book section -->
        <h2 class="text-lg font-semibold mb-4">Reminder to Book</h2>
        <div class="mb-4">
          <ElCheckbox v-model="reminderToBook.sendReminder">
            Send Shipper and Manufacturers a reminder to make a booking
          </ElCheckbox>
        </div>
        <div class="mb-4 flex items-center">
          <span class="mr-2">Send</span>
          <ElInput v-model="reminderToBook.daysBefore" type="number" class="w-16" />
          <span class="ml-2">days before Open date.</span>
        </div>
        <div class="mb-4">
          <p class="mb-2">A reminder will be sent until:</p>
          <ElRadioGroup v-model="reminderToBook.untilOneItemBooked">
            <ElRadio :label="true">one or more items have a booking</ElRadio>
            <ElRadio :label="false">every item has a booking</ElRadio>
          </ElRadioGroup>
        </div>
        <div class="mb-6">
          <ElCheckbox v-model="reminderToBook.requireForAllShippers">
            Require for all shippers:
          </ElCheckbox>
          <ElButton class="ml-2">Select Shippers</ElButton>
        </div>

        <!-- Manufacturer Assignments section -->
        <h2 class="text-lg font-semibold mb-4">Manufacturer Assignments</h2>
        <div class="mb-4">
          <ElCheckbox v-model="manufacturerAssignments.allowAssignment">
            Allow PO Items to be assigned to manufacturers for Booking. More information on PO Assignment in Help.
          </ElCheckbox>
        </div>
        <div class="mb-6">
          <ElCheckbox v-model="manufacturerAssignments.allowPurchaseOrderAssignment">
            Allow purchase order item Assignments by: Shipper
          </ElCheckbox>
        </div>
      </div>

      <div v-if="activeTab === 'booking'">
        <h2 class="text-lg font-semibold mb-4">Booking Rules</h2>
        <div class="bg-gray-800 rounded-lg p-4">
          <table class="w-full">
            <thead>
              <tr class="border-b border-gray-700">
                <th class="text-left py-2">Rules</th>
                <th class="text-center py-2">Active</th>
                <th class="text-center py-2">Inactive</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(rule, key) in bookingRules" :key="key" class="border-b border-gray-700">
                <td class="py-2">{{ formatRuleLabel(key) }}</td>
                <td class="text-center py-2">
                  <div class="custom-checkbox" @click="toggleRuleState(rule)">
                    <div class="w-5 h-5 border border-gray-500 rounded flex items-center justify-center cursor-pointer"
                         :class="{ 'bg-purple-600': rule.active === true }">
                      <svg v-if="rule.active === true" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                  </div>
                </td>
                <td class="text-center py-2">
                  <div class="custom-checkbox" @click="toggleRuleState(rule)">
                    <div class="w-5 h-5 border border-gray-500 rounded flex items-center justify-center cursor-pointer"
                         :class="{ 'bg-purple-600': rule.active === false }">
                      <svg v-if="rule.active === false" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-if="activeTab === 'ports'">
        <h2 class="text-lg font-semibold mb-4 text-white">Ports</h2>
        <div class="bg-gray-800 rounded-lg p-4">
          <table class="w-full">
            <thead>
              <tr class="border-b border-gray-700">
                <th class="text-left py-2 text-sm font-medium text-gray-300">Select</th>
                <th class="text-left py-2 text-sm font-medium text-gray-300">Port ID</th>
                <th class="text-left py-2 text-sm font-medium text-gray-300">Port Name</th>
                <th class="text-left py-2 text-sm font-medium text-gray-300">Country</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="port in ports" :key="port.id" class="border-b border-gray-700">
                <td class="py-2">
                  <ElCheckbox v-model="port.selected" />
                </td>
                <td class="py-2 text-sm text-gray-300">{{ port.id }}</td>
                <td class="py-2 text-sm text-gray-300">{{ port.name }}</td>
                <td class="py-2 text-sm text-gray-300">{{ port.country }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-if="activeTab === 'branches'">
        <div class="bg-white rounded-lg p-4 shadow">
          <h2 class="text-lg font-semibold mb-4">Branches</h2>
          <BranchesTable :branches="branches" />
        </div>
      </div>

      <div class="flex justify-end space-x-4 mt-6">
        <ElButton type="default" class="border border-white text-white bg-transparent hover:bg-white hover:bg-opacity-10">
          <span class="text-white">Cancel</span>
        </ElButton>
        <ElButton type="primary" @click="handleSave" class="bg-purple-600 text-white hover:bg-purple-500">Save</ElButton>
      </div>
    </main>
  </div>
</template>

<style scoped>
.el-tabs__item {
  color: #a0aec0;
}
.el-tabs__item.is-active {
  color: #ffffff;
}
.el-tabs__active-bar {
  background-color: #4299e1;
}
.custom-checkbox :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
  background-color: #9F7AEA;
  border-color: #9F7AEA;
}
.custom-checkbox :deep(.el-checkbox__inner) {
  background-color: #2d3748;
  border-color: #4a5568;
}
.custom-checkbox :deep(.el-checkbox__inner:hover) {
  border-color: #9F7AEA;
}
.custom-checkbox :deep(.el-checkbox__label) {
  color: #a0aec0;
}
.custom-checkbox {
  display: inline-block;
  cursor: pointer;
}
.el-input {
  --el-input-bg-color: var(--el-fill-color-blank);
  --el-input-text-color: var(--el-text-color-regular);
  --el-input-border-color: var(--el-border-color);
  --el-input-hover-border-color: var(--el-border-color-hover);
  --el-input-focus-border-color: var(--el-color-primary);
}

.el-checkbox {
  --el-checkbox-checked-text-color: #ffffff;
  --el-checkbox-checked-icon-color: #ffffff;
  --el-checkbox-checked-bg-color: #9F7AEA;
  --el-checkbox-checked-input-border-color: #9F7AEA;
  --el-checkbox-text-color: #ffffff;
  --el-checkbox-input-border-color: #4a5568;
  --el-checkbox-bg-color: transparent;
}

.el-checkbox__input.is-checked .el-checkbox__inner {
  background-color: #9F7AEA;
  border-color: #9F7AEA;
}

.el-checkbox__input.is-checked + .el-checkbox__label {
  color: #ffffff;
}

.el-checkbox__inner {
  background-color: transparent;
  border-color: #4a5568;
}

.el-checkbox__inner:hover {
  border-color: #9F7AEA;
}

/* Add or update these styles */
.el-button--primary {
  --el-button-bg-color: #9F7AEA;
  --el-button-border-color: #9F7AEA;
  --el-button-hover-bg-color: #805AD5;
  --el-button-hover-border-color: #805AD5;
}

.el-button--default {
  --el-button-bg-color: transparent;
  --el-button-border-color: #ffffff;
  --el-button-text-color: #ffffff;
  --el-button-hover-bg-color: rgba(255, 255, 255, 0.1);
  --el-button-hover-border-color: #ffffff;
  --el-button-hover-text-color: #ffffff;
  --el-button-active-bg-color: rgba(255, 255, 255, 0.2);
  --el-button-active-border-color: #ffffff;
  --el-button-active-text-color: #ffffff;
}

.el-button--default:hover {
  color: #ffffff;
}

/* Add this new style for the buttons */
.el-button {
  --el-button-text-color: #ffffff;
}

/* Add these new styles for radio buttons */
.el-radio {
  --el-radio-text-color: #a0aec0;
  --el-radio-input-border-color: #4a5568;
  --el-radio-checked-text-color: #ffffff;
  --el-radio-checked-icon-color: #ffffff;
  --el-radio-checked-input-border-color: #9F7AEA;
}

.el-radio__inner {
  background-color: transparent;
}

.el-radio__input.is-checked .el-radio__inner {
  background-color: #9F7AEA;
  border-color: #9F7AEA;
}

.el-radio__input.is-checked + .el-radio__label {
  color: #ffffff;
}
</style>

<script lang="ts">
function formatRuleLabel(key: string): string {
  return key
    .split(/(?=[A-Z])/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
</script>

