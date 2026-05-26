<template>
  <div class="min-h-screen bg-gray-50">
    <NavBar />
    <main class="container mx-auto p-4">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import NavBar from '@/components/NavBar.vue'
</script>