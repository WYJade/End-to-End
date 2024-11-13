<template>
  <div v-if="isOpen" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex justify-center items-center">
    <div class="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-2xl">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold text-white">Edit Product General Spec</h2>
        <button @click="close" class="text-gray-400 hover:text-white">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>

      <form @submit.prevent="submitForm">
        <div class="mb-4 flex items-center">
          <label class="flex items-center text-white mr-4">
            Inactive
            <input type="checkbox" v-model="formData.inactive" class="ml-2 form-checkbox h-5 w-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500">
          </label>
        </div>

        <div class="grid grid-cols-2 gap-4 mb-4">
          <template v-for="(_, key) in formData" :key="key">
            <div v-if="key !== 'inactive'">
              <label :for="key.toString()" class="block text-sm font-medium text-gray-300 mb-1">{{ formatLabel(key.toString()) }}</label>
              <input :id="key.toString()" v-model="formData[key]" type="text" class="w-full bg-gray-700 text-white rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="">
            </div>
          </template>
        </div>

        <div class="flex justify-end">
          <button type="submit" class="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 transition-colors duration-200">Submit</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, defineProps, defineEmits } from 'vue';

interface FormData {
  [key: string]: string | boolean;
}

const props = defineProps<{
  isOpen: boolean;
  initialData: FormData;
}>();

const emit = defineEmits(['close', 'submit']);

const formData = ref<FormData>(
  Object.keys(props.initialData).reduce((acc, key) => {
    acc[key] = key === 'inactive' ? props.initialData[key] : '';
    return acc;
  }, {} as FormData)
);

const close = () => {
  emit('close');
};

const submitForm = () => {
  emit('submit', formData.value);
  close();
};

const formatLabel = (key: string) => {
  return key.split(/(?=[A-Z])/).join(' ').replace(/^\w/, c => c.toUpperCase());
};
</script>

<style scoped>
.form-checkbox:checked {
  background-color: #9F7AEA;
  border-color: #9F7AEA;
}

.form-checkbox:checked:focus {
  border-color: #9F7AEA;
}

.form-checkbox:focus {
  box-shadow: 0 0 0 3px rgba(159, 122, 234, 0.5);
}

.form-checkbox:checked::before {
  content: '\2713';
  display: block;
  text-align: center;
  color: white;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}

input[type="text"]:focus {
  border-color: #9F7AEA;
  box-shadow: 0 0 0 3px rgba(159, 122, 234, 0.5);
}
</style>
