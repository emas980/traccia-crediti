<template>
  <div class="mb-5">
    <div class="row g-3">
      <div class="col-6">
        <button type="button" class="btn btn-danger-enhanced btn-enhanced w-100" data-bs-toggle="modal" data-bs-target="#spesaModal">
          <i class="bi bi-dash-circle"></i>
          <span class="d-none d-sm-inline ms-2">Aggiungi </span>Spesa
        </button>
      </div>
      <div class="col-6">
        <button type="button" class="btn btn-success-enhanced btn-enhanced w-100" data-bs-toggle="modal" data-bs-target="#accreditoModal">
          <i class="bi bi-plus-circle"></i>
          <span class="d-none d-sm-inline ms-2">Aggiungi </span>Accredito
        </button>
      </div>
    </div>
  </div>
  
  <div v-if="isLoading">
    <p class="text-center text-muted">Caricamento dati in corso...</p>
  </div>
  
  <div v-else-if="!saldiPersone.length" class="text-center py-5">
    <div class="mb-4">
      <i class="bi bi-inbox" style="font-size: 3rem; color: var(--color-gray-400);"></i>
    </div>
    <h3 class="text-muted mb-3">Nessuna transazione</h3>
    <p class="text-muted">Inizia aggiungendo la tua prima spesa o accredito!</p>
  </div>

  <div v-else>
    <div class="card-enhanced mb-5">
      <div class="card-body text-center">
        <h3 class="mb-3 text-muted font-medium">
          <i class="bi bi-calculator me-2"></i>
          Saldo Complessivo
        </h3>
        <h1 class="display-3 mb-3" :class="{
          'saldo-positive': saldoTotale > 0,
          'saldo-negative': saldoTotale < 0,
          'saldo-zero': saldoTotale === 0
        }">
          {{ saldoTotale > 0 ? '+' : '' }}{{ saldoTotale.toFixed(2) }} €
        </h1>
        <p class="text-muted mb-0">
          <i class="bi bi-info-circle me-1"></i>
          Totale di tutti i crediti meno tutti i debiti
        </p>
      </div>
    </div>
    <hr class="my-4">
    <div class="row justify-content-center mb-5">
      <div class="col-lg-8">
        <div class="position-relative">
          <i class="bi bi-search position-absolute" style="left: 1rem; top: 50%; transform: translateY(-50%); color: var(--color-gray-400);"></i>
          <input 
            type="text" 
            v-model="searchTerm" 
            class="form-control form-control-enhanced form-control-lg ps-5" 
            placeholder="Cerca per nome persona..."
            style="padding-left: 3rem;"
          >
        </div>
      </div>
    </div>
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <div v-if="!personeFiltrate.length" class="text-center py-4">
          <i class="bi bi-search" style="font-size: 2rem; color: var(--color-gray-400);"></i>
          <p class="text-muted mt-3 mb-0">Nessun risultato per <strong>"{{ searchTerm }}"</strong></p>
        </div>
        <div v-for="persona in personeFiltrate" :key="persona.id">
          <CardPersona :persona="persona" />
        </div>
      </div>
    </div>
  </div>

  <div class="modal fade" id="spesaModal" tabindex="-1" aria-hidden="true" ref="spesaModalRef">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Aggiungi Spesa</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <FormSpesa @transazione-salvata="onTransazioneSalvata" />
        </div>
      </div>
    </div>
  </div>

  <div class="modal fade" id="accreditoModal" tabindex="-1" aria-hidden="true" ref="accreditoModalRef">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Aggiungi Accredito</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <FormAccredito @transazione-salvata="onTransazioneSalvata" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { Modal } from 'bootstrap';
import { getDashboardData } from '../lib/supabase';
import CardPersona from './CardPersona.vue';
import FormSpesa from './FormSpesa.vue';
import FormAccredito from './FormAccredito.vue';

const transazioni = ref([]);
const isLoading = ref(true);
const searchTerm = ref('');

const spesaModalRef = ref(null);
const accreditoModalRef = ref(null);
let spesaModal = null;
let accreditoModal = null;

onMounted(() => {
  loadData();
  if (spesaModalRef.value) {
    spesaModal = new Modal(spesaModalRef.value);
  }
  if (accreditoModalRef.value) {
    accreditoModal = new Modal(accreditoModalRef.value);
  }
});

async function loadData() {
  isLoading.value = true;
  const data = await getDashboardData();
  transazioni.value = data || [];
  isLoading.value = false;
}

function onTransazioneSalvata(nuovaTransazione) {
  // 1. Aggiungiamo la nuova transazione alla lista locale
  transazioni.value.push(nuovaTransazione);

  // 2. Trova e chiudi la modale attiva simulando il click sul pulsante close
  const activeModal = document.querySelector('.modal.show');
  if (activeModal) {
    const closeButton = activeModal.querySelector('.btn-close, [data-bs-dismiss="modal"]');
    if (closeButton) {
      closeButton.click();
    }
  }
  
  // 3. Pulizia di backup solo se necessario
  setTimeout(() => {
    // Solo rimuovi elementi rimasti bloccati
    if (document.body.classList.contains('modal-open') && !document.querySelector('.modal.show')) {
      document.querySelectorAll('.modal-backdrop').forEach(backdrop => backdrop.remove());
      document.body.classList.remove('modal-open');
      document.body.style.paddingRight = '';
      document.body.style.overflow = '';
    }
  }, 300);
}

const saldiPersone = computed(() => {
  if (!transazioni.value || !transazioni.value.length) return [];
  const saldi = transazioni.value.reduce((acc, t) => {
    if (!t.persone || !t.persona_id) return acc;
    if (!acc[t.persona_id]) {
      acc[t.persona_id] = { id: t.persona_id, nome: t.persone.nome, saldo: 0 };
    }
    acc[t.persona_id].saldo += (t.tipo === 'Credito' ? t.importo : -t.importo);
    return acc;
  }, {});
  return Object.values(saldi).sort((a, b) => b.saldo - a.saldo);
});

const personeFiltrate = computed(() => {
  if (!searchTerm.value) {
    return saldiPersone.value;
  }
  return saldiPersone.value.filter(persona =>
    persona.nome.toLowerCase().includes(searchTerm.value.toLowerCase())
  );
});

const saldoTotale = computed(() => {
  return saldiPersone.value.reduce((totale, persona) => totale + persona.saldo, 0);
});
</script>