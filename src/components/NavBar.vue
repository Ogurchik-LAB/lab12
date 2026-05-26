<template>
  <nav class="bg-blue-600 text-white p-4 shadow-md">
    <div class="container mx-auto flex justify-between items-center">
      <h1 class="text-xl font-bold">Vue Lab 12</h1>
      <div class="space-x-4">
        <RouterLink 
          to="/" 
          class="hover:underline"
          active-class="font-bold border-b-2 border-white"
        >
          О проекте
        </RouterLink>
        <RouterLink 
          to="/api" 
          class="hover:underline"
          active-class="font-bold border-b-2 border-white"
        >
          API данные
        </RouterLink>
        <RouterLink 
          to="/contact" 
          class="hover:underline"
          active-class="font-bold border-b-2 border-white"
        >
          Контакты
        </RouterLink>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>