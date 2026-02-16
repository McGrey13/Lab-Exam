<script setup>
import { ref, onMounted } from 'vue'

const loading = ref(true)

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 2000)
})
</script>

<template>
  <div class="home-page">
    <div v-if="loading" class="loader-wrapper">
      <div class="spinner"></div>
    </div>

    <div v-else>
      <h2>Welcome to Student Info App</h2>
      <p>This is the Home Page.</p>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  padding: 20px;
}

.loader-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60vh;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid #ddd;
  border-top: 5px solid #78788a; 
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
