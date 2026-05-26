<template>
  <div>
    <h1 class="text-3xl font-bold mb-6 text-blue-600">Данные из API</h1>
    
    <div v-if="loading" class="text-center py-8">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600"></div>
      <p class="mt-2">Загрузка данных...</p>
    </div>

    <div v-else-if="apiData" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div 
        v-for="user in apiData" 
        :key="user.id"
        class="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow"
      >
        <h3 class="font-bold text-lg mb-2">{{ user.name }}</h3>
        <p class="text-gray-600 mb-1">{{ user.email }}</p>
        <p class="text-gray-500 text-sm">{{ user.phone }}</p>
        <p class="text-gray-500 text-sm mt-2">
          {{ user.address.city }}, {{ user.address.street }}
        </p>
      </div>
    </div>

    <div v-else class="bg-red-100 border-l-4 border-red-500 text-red-700 p-4">
      <p>Не удалось загрузить данные. Пожалуйста, попробуйте позже.</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useMainStore } from '@/stores/mainStore'

const store = useMainStore()
const { apiData, loading, fetchApiData } = store

onMounted(() => {
  if (!apiData) {
    fetchApiData()
  }
})
</script>