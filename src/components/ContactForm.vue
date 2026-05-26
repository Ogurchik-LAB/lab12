<template>
  <div class="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
    <h1 class="text-3xl font-bold mb-6 text-blue-600">Форма обратной связи</h1>
    
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label for="firstName" class="block text-sm font-medium text-gray-700 mb-1">
          Имя
        </label>
        <input
          id="firstName"
          v-model="formData.firstName"
          type="text"
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
      </div>

      <div>
        <label for="lastName" class="block text-sm font-medium text-gray-700 mb-1">
          Фамилия
        </label>
        <input
          id="lastName"
          v-model="formData.lastName"
          type="text"
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
      </div>

      <div>
        <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          id="email"
          v-model="formData.email"
          type="email"
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
      </div>

      <button
        type="submit"
        class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        :disabled="submitting"
      >
        <span v-if="!submitting">Отправить</span>
        <span v-else class="inline-flex items-center">
          <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Отправка...
        </span>
      </button>
    </form>

    <div v-if="submissionResult" class="mt-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
      <h3 class="font-bold mb-2">Форма успешно отправлена!</h3>
      <pre class="text-sm whitespace-pre-wrap">{{ JSON.stringify(submissionResult, null, 2) }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMainStore } from '@/stores/mainStore'

const store = useMainStore()
const { formData, submissionResult, submitForm } = store
const submitting = ref(false)

const handleSubmit = async () => {
  submitting.value = true
  try {
    await submitForm()
  } finally {
    submitting.value = false
  }
}
</script>