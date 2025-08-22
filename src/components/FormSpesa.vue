<template>
  <form @submit.prevent="handleSubmit">
    <div class="mb-3">
      <label for="spesa-descrizione" class="form-label font-medium">
        <i class="bi bi-chat-left-text me-2"></i>
        Descrizione
      </label>
      <input type="text" class="form-control form-control-enhanced" id="spesa-descrizione" v-model="form.descrizione" placeholder="Es. Scarpe da corsa Nike" required>
    </div>
    <div class="mb-3">
      <label for="spesa-importo" class="form-label font-medium">
        <i class="bi bi-currency-euro me-2"></i>
        Importo
      </label>
      <input type="number" step="0.01" class="form-control form-control-enhanced" id="spesa-importo" v-model.number="form.importo" placeholder="0.00" required>
    </div>
    <div class="mb-3">
      <label for="spesa-data" class="form-label font-medium">
        <i class="bi bi-calendar-event me-2"></i>
        Data
      </label>
      <input type="date" class="form-control form-control-enhanced" id="spesa-data" v-model="form.data" required>
    </div>
    <div class="mb-3">
      <label class="form-label font-medium">
        <i class="bi bi-person me-2"></i>
        Persona
      </label>
      <CustomSelect
        v-model="form.persona_id"
        :options="selectOptions"
        placeholder="Seleziona una persona"
        @select="handlePersonSelect"
      />
    </div>
    <div class="mb-3">
      <label for="spesa-sito" class="form-label font-medium">
        <i class="bi bi-shop me-2"></i>
        Sito/Negozio <span class="text-muted">(opzionale)</span>
      </label>
      <input type="text" class="form-control form-control-enhanced" id="spesa-sito" v-model="form.sito_negozio" placeholder="Es. Amazon, Zalando...">
    </div>
    <div class="d-grid">
        <button type="submit" class="btn btn-danger-enhanced btn-enhanced" :disabled="isSubmitting">
          <div v-if="isSubmitting" class="loading-spinner me-2"></div>
          <i v-else class="bi bi-check-circle me-2"></i>
          {{ isSubmitting ? 'Salvataggio...' : 'Salva Spesa' }}
        </button>
    </div>
  </form>

  <div class="modal fade" id="newPersonModal" tabindex="-1" aria-labelledby="newPersonModalLabel" aria-hidden="true" ref="newPersonModalRef">
    <div class="modal-dialog modal-sm">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="newPersonModalLabel">Nuova Persona</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="handleNewPersonSubmit">
            <div class="mb-3">
              <label for="new-person-name" class="form-label font-medium">
                <i class="bi bi-person-plus me-2"></i>
                Nome Persona
              </label>
              <input type="text" class="form-control form-control-enhanced" id="new-person-name" v-model="newPersonName" placeholder="Es. Mario Rossi" required>
            </div>
            <div class="d-grid">
              <button type="submit" class="btn btn-primary-enhanced btn-enhanced">
                <i class="bi bi-check-circle me-2"></i>
                Aggiungi Persona
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, defineEmits, computed } from 'vue';
import { Modal } from 'bootstrap';
import { supabase } from '../lib/supabase';
import { getPersone, insertPersona } from '../lib/supabase';
import { useToast } from '../composables/useToast';
import CustomSelect from './CustomSelect.vue';

const emit = defineEmits(['transazioneSalvata']);
const { showSuccess, showError } = useToast();

let newPersonModal = null;
const newPersonModalRef = ref(null);
const newPersonName = ref('');
const persone = ref([]);
const isSubmitting = ref(false);
const formInitialState = {
  descrizione: '',
  importo: null,
  data: new Date().toISOString().slice(0, 10),
  persona_id: '',
  sito_negozio: '',
};
const form = ref({ ...formInitialState });

const selectOptions = computed(() => {
  const options = persone.value.map(persona => ({
    value: persona.id,
    text: persona.nome
  }));
  
  options.push({
    value: '__new__',
    text: 'Aggiungi nuova persona',
    icon: 'bi bi-person-plus'
  });
  
  return options;
});

function handlePersonSelect(option) {
  if (option.value === '__new__') {
    // Reset selection to empty to avoid showing "Aggiungi nuova persona" as selected
    form.value.persona_id = '';
    newPersonModal.show();
  }
}

function resetForm() {
  form.value = { ...formInitialState };
}

async function caricaPersone() {
  const { data, error } = await getPersone();
  if (error) {
    console.error('Errore nel caricamento delle persone:', error);
  } else {
    persone.value = data;
  }
}

async function handleSubmit() {
  isSubmitting.value = true;
  try {
    const transactionData = { ...form.value, tipo: 'Debito' };
    // Chiediamo a Supabase di restituire la riga appena inserita, con il nome della persona
    const { data, error } = await supabase.from('transazioni').insert(transactionData).select('*, persone(nome)').single();

    if (error) {
      console.error("Errore nell'inserimento della transazione:", error);
      showError(`Errore nel salvare la spesa: ${error.message}`);
      return;
    }
    
    // Solo se il salvataggio ha successo:
    resetForm();
    showSuccess(`Spesa di €${data.importo.toFixed(2)} salvata correttamente!`);
    // Emettiamo l'evento passando l'oggetto completo della nuova transazione
    emit('transazioneSalvata', data);
  } finally {
    isSubmitting.value = false;
  }
}

async function handleNewPersonSubmit() {
  if (!newPersonName.value.trim()) {
    showError('Il nome non può essere vuoto.');
    return;
  }
  const { data: nuovaPersona, error } = await insertPersona(newPersonName.value);
  if (error) {
    console.error("Errore nell'inserimento della persona:", error);
    showError(`Errore nel salvare la persona: ${error.message}`);
    return;
  }
  persone.value.push(nuovaPersona);
  form.value.persona_id = nuovaPersona.id;
  showSuccess(`Persona "${nuovaPersona.nome}" aggiunta correttamente!`);
  newPersonName.value = '';
  newPersonModal.hide();
}

onMounted(() => {
  caricaPersone();
  if (newPersonModalRef.value) {
    newPersonModal = new Modal(newPersonModalRef.value);
    newPersonModalRef.value.addEventListener('hidden.bs.modal', () => {
      if (form.value.persona_id === '__new__') {
        form.value.persona_id = '';
      }
    });
  }
});
</script>