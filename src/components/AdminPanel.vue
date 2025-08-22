<template>
  <!-- Modal Admin -->
  <div class="modal fade" id="adminModal" tabindex="-1" aria-hidden="true" ref="adminModalRef">
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title text-danger">
            <i class="bi bi-gear-fill me-2"></i>
            Pannello Amministrazione
          </h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <p class="text-muted mb-4">
            Strumenti per la gestione del database. <strong>Usare con cautela!</strong>
          </p>
      
          <!-- Statistiche Database -->
          <div class="mb-4">
            <h6>📊 Statistiche Database</h6>
            <div v-if="loading" class="text-muted">
              <div class="loading-spinner me-2"></div>
              Caricamento statistiche...
            </div>
            <div v-else-if="stats" class="row">
              <div class="col-6">
                <div class="text-center p-3 bg-light rounded">
                  <div class="h4 text-primary mb-1">{{ stats.persone }}</div>
                  <small class="text-muted">Persone</small>
                </div>
              </div>
              <div class="col-6">
                <div class="text-center p-3 bg-light rounded">
                  <div class="h4 text-primary mb-1">{{ stats.transazioni }}</div>
                  <small class="text-muted">Transazioni</small>
                </div>
              </div>
            </div>
            <button @click="loadStats" class="btn btn-outline-enhanced btn-enhanced btn-sm mt-2">
              <i class="bi bi-arrow-clockwise me-1"></i>
              Aggiorna
            </button>
          </div>
      
          <!-- Pulizia Database -->
          <div class="border-top pt-4">
            <h6 class="text-danger">🧹 Pulizia Database</h6>
            <p class="text-sm text-muted mb-3">
              Questa operazione eliminerà <strong>TUTTI</strong> i dati di test dal database.
              L'operazione è irreversibile!
            </p>
        
            <div v-if="!showConfirm" class="d-grid gap-2">
              <button 
                @click="showConfirm = true" 
                class="btn btn-outline-danger btn-enhanced"
                :disabled="cleaning"
              >
                <i class="bi bi-trash me-2"></i>
                Pulisci Database
              </button>
            </div>
        
            <div v-else class="border rounded p-3 bg-light">
              <p class="text-danger mb-3">
                <i class="bi bi-exclamation-triangle-fill me-2"></i>
                <strong>Sei sicuro?</strong> Questa operazione eliminerà tutti i dati!
              </p>
              <div class="d-flex gap-2">
                <button 
                  @click="confirmClean" 
                  class="btn btn-danger btn-enhanced"
                  :disabled="cleaning"
                >
                  <div v-if="cleaning" class="loading-spinner me-2"></div>
                  <i v-else class="bi bi-check me-2"></i>
                  {{ cleaning ? 'Pulizia in corso...' : 'Sì, elimina tutto' }}
                </button>
                <button 
                  @click="showConfirm = false" 
                  class="btn btn-outline-enhanced btn-enhanced"
                  :disabled="cleaning"
                >
                  Annulla
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { cleanDatabase, checkDatabaseStats } from '../utils/cleanDatabase'
import { useToast } from '../composables/useToast'

const { showSuccess, showError } = useToast()

const loading = ref(false)
const cleaning = ref(false)
const showConfirm = ref(false)
const stats = ref(null)

async function loadStats() {
  loading.value = true
  try {
    stats.value = await checkDatabaseStats()
    if (!stats.value) {
      showError('Errore nel caricamento delle statistiche')
    }
  } catch (error) {
    console.error('Errore:', error)
    showError('Errore nel caricamento delle statistiche')
  } finally {
    loading.value = false
  }
}

async function confirmClean() {
  cleaning.value = true
  try {
    const result = await cleanDatabase()
    if (result.success) {
      showSuccess('Database pulito con successo!')
      showConfirm.value = false
      // Ricarica le statistiche per mostrare 0
      await loadStats()
    } else {
      showError(`Errore nella pulizia: ${result.error.message}`)
    }
  } catch (error) {
    console.error('Errore nella pulizia:', error)
    showError('Errore durante la pulizia del database')
  } finally {
    cleaning.value = false
  }
}

onMounted(() => {
  loadStats()
})
</script>

<style scoped>
.bg-light {
  background-color: var(--color-gray-50) !important;
}
</style>