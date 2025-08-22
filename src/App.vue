<script setup>
import ToastNotification from './components/ToastNotification.vue'
import AdminPanel from './components/AdminPanel.vue'
</script>

<template>
  <div class="app-header py-4">
    <div class="container">
      <div class="d-flex justify-content-between align-items-center">
        <h1 class="app-title mb-0">
          <img src="/icon.svg" alt="Traccia Crediti" class="app-icon me-3">
          Traccia Crediti
        </h1>
        <!-- Icona Admin -->
        <button 
          type="button" 
          class="btn btn-outline-enhanced btn-enhanced d-flex align-items-center"
          data-bs-toggle="modal" 
          data-bs-target="#adminModal"
          title="Pannello Amministrazione"
        >
          <i class="bi bi-gear-fill"></i>
        </button>
      </div>
    </div>
  </div>
  <div class="container">
    <router-view />
  </div>
  
  <!-- Sistema Toast -->
  <ToastNotification />
  
  <!-- Pannello Admin -->
  <AdminPanel />
</template>