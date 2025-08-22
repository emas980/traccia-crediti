<template>
  <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 1100;">
    <div 
      v-for="toast in toasts" 
      :key="toast.id"
      class="toast align-items-center border-0 show"
      :class="[`text-bg-${getBootstrapType(toast.type)}`]"
      role="alert"
    >
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center">
          <i :class="getIconClass(toast.type)" class="me-3" style="font-size: 1.2rem;"></i>
          <div>
            <strong class="d-block">{{ getTitle(toast.type) }}</strong>
            <span>{{ toast.message }}</span>
          </div>
        </div>
        <button 
          type="button" 
          class="btn-close btn-close-white me-2 m-auto" 
          @click="removeToast(toast.id)"
          aria-label="Close"
        ></button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const toasts = ref([])
let toastIdCounter = 0

function addToast(message, type = 'info', duration = 4000) {
  const id = ++toastIdCounter
  const toast = { id, message, type }
  toasts.value.push(toast)
  
  // Auto rimozione dopo la durata specificata
  setTimeout(() => {
    removeToast(id)
  }, duration)
  
  return id
}

function removeToast(id) {
  const index = toasts.value.findIndex(t => t.id === id)
  if (index > -1) {
    toasts.value.splice(index, 1)
  }
}

function getIconClass(type) {
  const icons = {
    success: 'bi bi-check-circle-fill',
    error: 'bi bi-exclamation-triangle-fill',
    warning: 'bi bi-exclamation-triangle-fill',
    info: 'bi bi-info-circle-fill'
  }
  return icons[type] || icons.info
}

function getBootstrapType(type) {
  const types = {
    success: 'success',
    error: 'danger',
    warning: 'warning',
    info: 'primary'
  }
  return types[type] || types.info
}

function getTitle(type) {
  const titles = {
    success: 'Successo',
    error: 'Errore',
    warning: 'Attenzione',
    info: 'Informazione'
  }
  return titles[type] || titles.info
}

// Event listener per i toast globali
function handleToastEvent(event) {
  const { message, type, duration } = event.detail
  addToast(message, type, duration)
}

onMounted(() => {
  window.addEventListener('show-toast', handleToastEvent)
})

onUnmounted(() => {
  window.removeEventListener('show-toast', handleToastEvent)
})

// Esponi la funzione per uso diretto
defineExpose({
  addToast,
  removeToast
})
</script>

<style scoped>
.toast {
  box-shadow: var(--shadow-lg);
  border-radius: var(--radius-lg);
  min-width: 300px;
  font-family: var(--font-family);
}

.toast-body {
  font-size: var(--font-size-sm);
}

.toast strong {
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-sm);
}

/* Override per animazioni più fluide */
.toast.show {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Mobile responsive */
@media (max-width: 768px) {
  .toast {
    min-width: calc(100vw - 2rem);
    max-width: calc(100vw - 2rem);
  }
}
</style>