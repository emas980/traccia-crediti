<template>
  <div v-if="isLoading">
    <p class="text-center">Caricamento...</p>
  </div>
  <div v-else-if="errorMsg">
    <p class="text-center text-danger">{{ errorMsg }}</p>
  </div>
  <div v-else>
    <!-- Pulsante per tornare alla Dashboard -->
    <div class="mb-4">
      <router-link to="/" class="btn btn-outline-enhanced btn-enhanced">
        <i class="bi bi-arrow-left me-2"></i>
        Torna alla Dashboard
      </router-link>
    </div>
    
    <div class="card-enhanced mb-5">
      <div class="card-body text-center">
        <div class="mb-3">
          <i class="bi bi-person-circle" style="font-size: 4rem; color: var(--color-primary);"></i>
        </div>
        <h2 class="mb-2 font-semibold">{{ nomePersona }}</h2>
        <p class="text-muted mb-0">
          <i class="bi bi-list-ul me-2"></i>
          Storico Transazioni
        </p>
      </div>
    </div>

    <!-- Mobile Layout -->
    <div class="d-block d-md-none">
      <div v-if="!transazioni.length" class="text-center text-muted py-4">
        <i class="bi bi-inbox" style="font-size: 2rem; color: var(--color-gray-400);"></i>
        <p class="mt-3 mb-0">Nessuna transazione trovata per questa persona.</p>
      </div>
      <div v-for="t in transazioni" :key="t.id" class="card-enhanced mb-3">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <div>
              <h6 class="mb-1 font-semibold">{{ t.descrizione }}</h6>
              <p class="text-sm text-muted mb-0">
                <i class="bi bi-calendar-event me-1"></i>
                {{ new Date(t.data).toLocaleDateString() }}
              </p>
            </div>
            <div class="text-end">
              <div class="mb-1">
                <span class="badge-enhanced" :class="{ 'badge-success': t.tipo === 'Credito', 'badge-danger': t.tipo === 'Debito' }">
                  <i :class="{ 'bi bi-plus-circle': t.tipo === 'Credito', 'bi bi-dash-circle': t.tipo === 'Debito' }"></i>
                  {{ t.tipo }}
                </span>
              </div>
              <div class="font-semibold text-lg" :class="{ 'saldo-positive': t.tipo === 'Credito', 'saldo-negative': t.tipo === 'Debito' }">
                {{ t.tipo === 'Credito' ? '+' : '-' }}{{ t.importo.toFixed(2) }} €
              </div>
            </div>
          </div>
          <div v-if="t.sito_negozio" class="mt-2">
            <span class="text-sm text-muted">
              <i class="bi bi-shop me-1"></i>
              {{ t.sito_negozio }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Desktop Layout -->
    <div class="d-none d-md-block">
      <div class="table-responsive">
        <table class="table table-enhanced table-striped table-hover">
          <thead>
          <tr>
            <th>Data</th>
            <th>Descrizione</th>
            <th>Sito/Negozio</th>
            <th class="text-end">Importo</th>
          </tr>
          </thead>
          <tbody>
          <tr v-if="!transazioni.length">
            <td colspan="4" class="text-center text-muted">Nessuna transazione trovata per questa persona.</td>
          </tr>
          <tr v-for="t in transazioni" :key="t.id">
            <td>{{ new Date(t.data).toLocaleDateString() }}</td>
            <td>{{ t.descrizione }}</td>
            <td>{{ t.sito_negozio || '-' }}</td>
            <td class="text-end">
              <div class="d-flex align-items-center justify-content-end gap-2">
                <span class="badge-enhanced" :class="{ 'badge-success': t.tipo === 'Credito', 'badge-danger': t.tipo === 'Debito' }">
                  <i :class="{ 'bi bi-plus-circle': t.tipo === 'Credito', 'bi bi-dash-circle': t.tipo === 'Debito' }"></i>
                  {{ t.tipo }}
                </span>
                <span class="font-semibold" :class="{ 'saldo-positive': t.tipo === 'Credito', 'saldo-negative': t.tipo === 'Debito' }">
                  {{ t.tipo === 'Credito' ? '+' : '-' }}{{ t.importo.toFixed(2) }} €
                </span>
              </div>
            </td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { getDettaglioPersona } from '../lib/supabase';

const route = useRoute(); // Hook per accedere ai parametri dell'URL
const isLoading = ref(true);
const errorMsg = ref('');
const nomePersona = ref('');
const transazioni = ref([]);

onMounted(async () => {
  const personaId = route.params.id; // Leggiamo l'ID dall'URL
  if (!personaId) {
    errorMsg.value = "ID persona non trovato.";
    isLoading.value = false;
    return;
  }
  
  const data = await getDettaglioPersona(personaId);
  
  if (data) {
    nomePersona.value = data.nome;
    transazioni.value = data.transazioni;
  } else {
    errorMsg.value = "Impossibile caricare i dettagli per questa persona.";
  }
  
  isLoading.value = false;
});
</script>